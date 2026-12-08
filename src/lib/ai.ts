// Claude-powered feedback (writing review, checking a sentence the learner wrote).
//
// Personal app: the learner pastes their own Claude API key in Settings. It is stored
// only on this device and sent straight to Anthropic. (Before sharing the app with
// other people, move these calls behind a small server so no key lives in the app.)
import Anthropic from '@anthropic-ai/sdk';

import { getState } from './store';

const MODEL = 'claude-opus-5-5';
/** Fast, low-cost model for live conversation turns. */
const FAST_MODEL = 'claude-haiku-5-5';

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

function toAIError(e: unknown): unknown {
  if (e instanceof Anthropic.AuthenticationError) return new AIError('مفتاح Claude غير صحيح. راجعه في الإعدادات.');
  if (e instanceof Anthropic.PermissionDeniedError) return new AIError('المفتاح ما عنده صلاحية. تأكد إن عندك رصيد في Console.');
  if (e instanceof Anthropic.RateLimitError) return new AIError('طلبات كثيرة. جرّب بعد دقيقة.');
  if (e instanceof Anthropic.APIConnectionError) return new AIError('ما قدرنا نتصل بـ Claude. تأكد من الإنترنت.');
  if (e instanceof Anthropic.APIError) return new AIError(`خطأ من Claude (${e.status}).`);
  return e;
}

function readJSON<T>(response: { stop_reason: string | null; content: { type: string }[] }, what: string): T {
  if (response.stop_reason === 'refusal') throw new AIError(`ما قدر Claude ${what}.`);
  if (response.stop_reason === 'max_tokens') throw new AIError('الرد طويل مرة. جرّب جزء أقصر.');
  const text = response.content.find((b) => b.type === 'text') as { type: 'text'; text: string } | undefined;
  if (!text) throw new AIError('ما وصل رد من Claude.');
  return JSON.parse(text.text) as T;
}

/** Careful work (writing review): Opus, with server-side fallback if it is overloaded. */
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
    throw toAIError(e);
  }
  return readJSON<T>(response, 'يراجع هذا النص');
}

/** Fast, cheap turns (live conversation): Haiku, thinking off for low latency. */
async function chatJSON<T>(
  system: string,
  messages: { role: 'user' | 'assistant'; content: string }[],
  schema: Record<string, unknown>,
  maxTokens = 1200,
): Promise<T> {
  let response;
  try {
    response = await client().messages.create({
      model: FAST_MODEL,
      max_tokens: maxTokens,
      thinking: { type: 'disabled' },
      system,
      output_config: { effort: 'low', format: { type: 'json_schema', schema } },
      messages,
    });
  } catch (e) {
    throw toAIError(e);
  }
  return readJSON<T>(response, 'يرد على هذا');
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

// ---------------- Speaking practice ----------------

export interface ChatTurn {
  role: 'user' | 'assistant';
  text: string;
}

export interface ConversationReply {
  reply: string;
  correction: { needed: boolean; corrected: string; explanation_ar: string };
  suggestions: string[];
  reply_ar: string;
}

const conversationSchema = {
  type: 'object',
  additionalProperties: false,
  required: ['reply', 'reply_ar', 'correction', 'suggestions'],
  properties: {
    reply: { type: 'string', description: 'Your spoken reply in English: 1-3 short sentences, ending with a question that keeps the conversation going' },
    reply_ar: { type: 'string', description: 'Arabic translation of reply' },
    correction: {
      type: 'object',
      additionalProperties: false,
      required: ['needed', 'corrected', 'explanation_ar'],
      properties: {
        needed: { type: 'boolean', description: "true only if the learner's last message had a real mistake" },
        corrected: { type: 'string', description: "The learner's last message, corrected (natural English). Empty if not needed" },
        explanation_ar: { type: 'string', description: 'One short sentence in Arabic. Empty if not needed' },
      },
    },
    suggestions: {
      type: 'array',
      items: { type: 'string' },
      description: '2 short example answers the learner could say next, at their level',
    },
  },
};

export function conversationTurn(scenario: string, level: string, history: ChatTurn[]): Promise<ConversationReply> {
  const system = `You are a friendly English conversation partner for an Arabic speaker from Saudi Arabia at CEFR level ${level}.
Scenario: ${scenario}
Stay in the scenario and play your role naturally. Speak at the learner's level: short sentences, common words${
    /^A/.test(level) ? ', very simple grammar' : ''
  }. Your reply is read aloud, so no lists, emojis or markdown.
The learner's messages come from speech recognition, so ignore missing punctuation and capital letters; only correct real grammar or word-choice mistakes.`;
  const messages =
    history.length === 0
      ? [{ role: 'user' as const, content: '(The learner is ready. Start the conversation with a short greeting and an easy question. correction.needed = false.)' }]
      : history.map((t) => ({ role: t.role, content: t.text }));
  if (messages[0].role === 'assistant') messages.unshift({ role: 'user', content: '(Start.)' });
  return chatJSON<ConversationReply>(system, messages, conversationSchema);
}
