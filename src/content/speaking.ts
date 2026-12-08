import { Palette } from '../constants/theme';

export interface SpeakingScenario {
  id: string;
  titleAr: string;
  subAr: string;
  icon: string;
  color: string;
  fg: string;
  /** Instructions for the AI partner (English). */
  scenario: string;
}

export const SCENARIOS: SpeakingScenario[] = [
  {
    id: 'free',
    titleAr: 'سوالف حرة',
    subAr: 'تكلم عن أي شي: يومك، هواياتك، شغلك',
    icon: '💬',
    color: Palette.purple,
    fg: Palette.white,
    scenario:
      "A relaxed chat between friends. Ask about the learner's day, hobbies, work or studies, and share a little about yourself.",
  },
  {
    id: 'intro',
    titleAr: 'عرّف بنفسك',
    subAr: 'أول لقاء مع شخص جديد',
    icon: '👋',
    color: Palette.lime,
    fg: Palette.ink,
    scenario:
      "You meet the learner for the first time at a friend's event. Ask their name, where they are from, what they do and what they like.",
  },
  {
    id: 'cafe',
    titleAr: 'اطلب من كوفي',
    subAr: 'أنت الزبون وClaude الباريستا',
    icon: '☕',
    color: Palette.yellow,
    fg: Palette.ink,
    scenario:
      'You are a barista in a coffee shop in London. The learner is the customer. Take the order, ask about size, milk, sugar, eat in or take away, and the payment.',
  },
  {
    id: 'airport',
    titleAr: 'في المطار',
    subAr: 'تسجيل الوصول والجوازات',
    icon: '✈️',
    color: Palette.orange,
    fg: Palette.ink,
    scenario:
      'You are a check-in agent and then a passport officer at an airport. Ask for the passport, bags, seat preference, purpose of the trip and how long the learner will stay.',
  },
  {
    id: 'hotel',
    titleAr: 'حجز فندق',
    subAr: 'استقبال الفندق ومشكلة في الغرفة',
    icon: '🏨',
    color: Palette.coral,
    fg: Palette.ink,
    scenario:
      'You are a hotel receptionist. Check the learner in, then later they call to report a problem with the room (for example the air conditioner). Help them politely.',
  },
  {
    id: 'doctor',
    titleAr: 'عند الدكتور',
    subAr: 'اشرح وش يوجعك',
    icon: '🩺',
    color: Palette.white,
    fg: Palette.ink,
    scenario:
      'You are a friendly doctor at a clinic. Ask the learner what the problem is, how long they have had it, and give simple advice.',
  },
  {
    id: 'interview',
    titleAr: 'مقابلة شغل',
    subAr: 'أسئلة المقابلات المشهورة',
    icon: '💼',
    color: Palette.purple,
    fg: Palette.white,
    scenario:
      'You are an interviewer for a job the learner wants (ask which job first). Ask common interview questions one at a time: tell me about yourself, strengths, weaknesses, why this job.',
  },
  {
    id: 'opinion',
    titleAr: 'نقاش ورأي',
    subAr: 'B1 وفوق: دافع عن رأيك',
    icon: '🗣️',
    color: Palette.lime,
    fg: Palette.ink,
    scenario:
      "Start a friendly debate on an everyday topic (for example: is social media good for young people? should students wear uniforms?). Ask for the learner's opinion and reasons, and politely give the other side.",
  },
];
