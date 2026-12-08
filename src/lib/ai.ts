// Claude-powered feedback (writing review, checking a sentence the learner wrote).
//
// Personal app: the learner pastes their own Claude API key in Settings. It is stored
// only on this device and sent straight to Anthropic. (Before sharing the app with
// other people, move these calls behind a small server so no key lives in the app.)
import Anthropic from '@anthropic-ai/sdk';

import { getState } from './store';

const MODEL = 'claude-opus-5-5';

export class AIError extends Error {}

export function hasApiKey() {
  return !!getState().apiKey;
}

function client() {
  const apiKey = getState().apiKey;
  if (!apiKey) throw new AIError('أضف مفتاح Claude من الإعدادات عشان يشتغل التصحيح.');
  return new Anthropic({ apiKey, dangerouslyAllowBrowser: true });
}

const SYSTEM = `You are a friendly, precise English teacher for an Arabic speaker from Saudi Arabia.
Explain every point in simple Arabic (Saudi-friendly Modern Standard Arabic, short sentences).
Quote English words and corrections in English. Be encouraging but honest.
Focus on the mistakes Arabic speakers typically make (articles, verb tenses, prepositions, word order, spelling).`;

async function askJSON<T>(prompt: string, schema: Record<string, unknown>, maxTokens = 4000): Promise<T> {
  let response;
  try {
    response = await client().beta.messages.create({
      model: MODEL,
      max_tokens: maxTokens,
      betas: ['server-side-fallback-2026-07-01'],
      fallbacks: 'default',
      system: SYSTEM,
      output_config: { effort: 'low', format: { type: 'json_schema', schema } },
      messages: [{ role: 'user', content: prompt }],
    });
  } catch (e) {
    if (e instanceof Anthropic.AuthenticationError) throw new AIError('مفتاح Claude غير صحيح. راجعه في الإعدادات.');
    if (e instanceof Anthropic.RateLimitError) throw new AIError('طلبات كثيرة. جرّب بعد دقيقة.');
    if (e instanceof Anthropic.APIConnectionError) throw new AIError('ما قدرنا نتصل بـ Claude. تأكد من الإنترنت.');
    if (e instanceof Anthropic.APIError) throw new AIError(`خطأ من Claude (${e.status}).`);
    throw e;
  }
  if (response.stop_reason === 'refusal') throw new AIError('ما قدر Claude يراجع هذا النص.');
  if (response.stop_reason === 'max_tokens') throw new AIError('النص طويل مرة. جرّب جزء أقصر.');
  const text = response.content.find((b) => b.type === 'text');
  if (!text || text.type !== 'text') throw new AIError('ما وصل رد من Claude.');
  return JSON.parse(text.text) as T;
}

export type IssueType = 'spelling' | 'grammar' | 'word_choice' | 'structure' | 'punctuation';

export interface WritingReview {
  score: number;
  level_estimate: string;
  overall_ar: string;
  issues: { original: string; correction: string; type: IssueType; explanation_ar: string }[];
  missing_ar: string[];
  better_version: string;
  tips_ar: string[];
}

const reviewSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['score', 'level_estimate', 'overall_ar', 'issues', 'missing_ar', 'better_version', 'tips_ar'],
  properties: {
    score: { type: 'integer', description: '0-100 overall quality for the learner level' },
    level_estimate: { type: 'string', description: 'CEFR level the writing shows, e.g. B1' },
    overall_ar: { type: 'string', description: 'Two or three sentences of overall feedback in Arabic' },
    issues: {
      type: 'array',
      items: {
        type: 'object',
        additionalProperties: false,
        required: ['original', 'correction', 'type', 'explanation_ar'],
        properties: {
          original: { type: 'string', description: 'Exact text copied from the learner writing' },
          correction: { type: 'string' },
          type: { type: 'string', enum: ['spelling', 'grammar', 'word_choice', 'structure', 'punctuation'] },
          explanation_ar: { type: 'string' },
        },
      },
    },
    missing_ar: {
      type: 'array',
      items: { type: 'string' },
      description: 'Things the learner forgot or did not do (in Arabic), e.g. no conclusion, no linking words',
    },
    better_version: { type: 'string', description: 'An improved version of the whole text, same ideas, at a slightly higher level' },
    tips_ar: { type: 'array', items: { type: 'string' }, description: '2-3 short tips in Arabic' },
  },
};

export function reviewWriting(text: string, topic: string, level: string): Promise<WritingReview> {
  return askJSON<WritingReview>(
    `The learner's level is ${level}. The topic was: "${topic}".
Review the learner's writing below. List every real mistake as an issue, copying "original" exactly from the text so it can be highlighted.
Cover spelling, grammar, sentence structure, paragraph organisation, word choice and punctuation.
In "missing_ar" say what they forgot or did not do. In "better_version" rewrite the text the way a strong writer at one level above would.

<writing>
${text}
</writing>`,
    reviewSchema,
  );
}

export interface SentenceCheck {
  correct: boolean;
  uses_word_correctly: boolean;
  corrected: string;
  explanation_ar: string;
}

export function checkSentence(word: string, meaning: string, sentence: string): Promise<SentenceCheck> {
  return askJSON<SentenceCheck>(
    `The learner wrote a sentence to practise the word "${word}" (meaning: ${meaning}).
Say if the sentence is correct English and if the word is used with the right meaning. Give a corrected version (same as the original if already correct) and a one or two sentence explanation in Arabic.

<sentence>
${sentence}
</sentence>`,
    {
      type: 'object',
      additionalProperties: false,
      required: ['correct', 'uses_word_correctly', 'corrected', 'explanation_ar'],
      properties: {
        correct: { type: 'boolean' },
        uses_word_correctly: { type: 'boolean' },
        corrected: { type: 'string' },
        explanation_ar: { type: 'string' },
      },
    },
    1500,
  );
}
