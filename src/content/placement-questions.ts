import type { PlacementQuestion } from '../lib/placement';

// Placement question bank: 8 questions per CEFR level (A1-C2), mixing
// grammar, vocabulary, reading and listening. The FIRST option is always the
// correct answer; the UI shuffles options before showing them.
export const PLACEMENT_QUESTIONS: PlacementQuestion[] = [
  // ---------------- A1 ----------------
  { id: 'a1-g1', level: 'A1', skill: 'grammar', prompt: 'She ___ a teacher.', options: ['is', 'are', 'am', 'be'] },
  { id: 'a1-v1', level: 'A1', skill: 'vocabulary', prompt: "The opposite of 'big' is ___.", options: ['small', 'tall', 'long', 'fast'] },
  { id: 'a1-g2', level: 'A1', skill: 'grammar', prompt: 'I ___ coffee every morning.', options: ['drink', 'drinks', 'drinking', 'am drink'] },
  { id: 'a1-v2', level: 'A1', skill: 'vocabulary', prompt: 'You write with a ___.', options: ['pen', 'cup', 'bed', 'shoe'] },
  {
    id: 'a1-r1', level: 'A1', skill: 'reading',
    passage: 'My name is Sara. I live in Jeddah with my parents and my two brothers. I go to school by bus.',
    prompt: 'How does Sara go to school?',
    options: ['By bus', 'By car', 'On foot', 'By train'],
  },
  {
    id: 'a1-l1', level: 'A1', skill: 'listening',
    audio: 'The shop opens at nine o\'clock.',
    prompt: 'When does the shop open?',
    options: ['At 9:00', 'At 5:00', 'At 7:00', 'At 10:00'],
  },
  { id: 'a1-g3', level: 'A1', skill: 'grammar', prompt: 'There ___ two apples on the table.', options: ['are', 'is', 'am', 'be'] },
  { id: 'a1-v3', level: 'A1', skill: 'vocabulary', prompt: 'Monday, Tuesday, ___ ...', options: ['Wednesday', 'Friday', 'Sunday', 'Thursday'] },

  // ---------------- A2 ----------------
  { id: 'a2-g1', level: 'A2', skill: 'grammar', prompt: 'Yesterday we ___ to the beach.', options: ['went', 'go', 'goes', 'going'] },
  { id: 'a2-g2', level: 'A2', skill: 'grammar', prompt: 'This book is ___ than that one.', options: ['more interesting', 'interestinger', 'most interesting', 'interesting'] },
  { id: 'a2-v1', level: 'A2', skill: 'vocabulary', prompt: "I'm ___ because I didn't eat lunch.", options: ['hungry', 'angry', 'thirsty', 'tired'] },
  { id: 'a2-g3', level: 'A2', skill: 'grammar', prompt: 'Have you ever ___ to London?', options: ['been', 'go', 'went', 'going'] },
  {
    id: 'a2-r1', level: 'A2', skill: 'reading',
    passage: "Dear Ali, I'm sorry I can't come to your party on Friday. My sister is getting married that day. Let's meet next week instead. - Omar",
    prompt: "Why can't Omar go to the party?",
    options: ['He has a family event', 'He is sick', 'He is travelling for work', "He doesn't like parties"],
  },
  {
    id: 'a2-l1', level: 'A2', skill: 'listening',
    audio: 'Excuse me, is there a pharmacy near here? Yes. Go straight and turn left at the bank.',
    prompt: 'Where should he turn left?',
    options: ['At the bank', 'At the pharmacy', 'At the school', 'At the hotel'],
  },
  { id: 'a2-g4', level: 'A2', skill: 'grammar', prompt: 'I ___ TV when my phone rang.', options: ['was watching', 'watched', 'am watching', 'watch'] },
  { id: 'a2-v2', level: 'A2', skill: 'vocabulary', prompt: "Can you ___ me your pen? I'll give it back.", options: ['lend', 'borrow', 'take', 'keep'] },

  // ---------------- B1 ----------------
  { id: 'b1-g1', level: 'B1', skill: 'grammar', prompt: 'If it rains tomorrow, we ___ at home.', options: ['will stay', 'would stay', 'stayed', 'stay'] },
  { id: 'b1-g2', level: 'B1', skill: 'grammar', prompt: "I've lived here ___ 2019.", options: ['since', 'for', 'from', 'during'] },
  { id: 'b1-v1', level: 'B1', skill: 'vocabulary', prompt: 'Please ___ this form before Friday.', options: ['fill in', 'fill up', 'fill of', 'fill at'] },
  { id: 'b1-g3', level: 'B1', skill: 'grammar', prompt: 'She asked me where ___.', options: ['I lived', 'did I live', 'do I live', 'lived I'] },
  {
    id: 'b1-r1', level: 'B1', skill: 'reading',
    passage: 'Many people think working from home is easier, but it has challenges. Without colleagues around, some workers feel lonely, and it can be hard to separate work time from family time.',
    prompt: 'What is the main idea?',
    options: ['Working from home has some difficulties', 'Working from home is always easier', 'Workers prefer offices', 'Families dislike remote work'],
  },
  {
    id: 'b1-l1', level: 'B1', skill: 'listening',
    audio: 'I was going to take the train, but there was a strike, so I ended up renting a car.',
    prompt: 'How did the speaker travel in the end?',
    options: ['By rented car', 'By train', 'By bus', 'By plane'],
  },
  { id: 'b1-v2', level: 'B1', skill: 'vocabulary', prompt: "He's very ___; he always tells the truth.", options: ['honest', 'generous', 'curious', 'patient'] },
  { id: 'b1-g4', level: 'B1', skill: 'grammar', prompt: 'The bridge ___ in 1990.', options: ['was built', 'built', 'has built', 'is building'] },

  // ---------------- B2 ----------------
  { id: 'b2-g1', level: 'B2', skill: 'grammar', prompt: 'I wish I ___ more time to study last year.', options: ['had had', 'have', 'would have', 'had'] },
  { id: 'b2-g2', level: 'B2', skill: 'grammar', prompt: 'By the time we arrived, the film ___.', options: ['had already started', 'already starts', 'has already started', 'was already start'] },
  { id: 'b2-v1', level: 'B2', skill: 'vocabulary', prompt: 'The company decided to ___ the project because of a lack of funding.', options: ['abandon', 'abolish', 'absorb', 'abuse'] },
  { id: 'b2-g3', level: 'B2', skill: 'grammar', prompt: 'Not only ___ late, but he also forgot the documents.', options: ['was he', 'he was', 'he is', 'did he'] },
  {
    id: 'b2-r1', level: 'B2', skill: 'reading',
    passage: 'Although renewable energy has become cheaper, critics argue that its intermittent nature means traditional power plants are still needed as a backup.',
    prompt: 'What concern do critics raise?',
    options: ['Renewable energy is not always available', 'Renewable energy is too expensive', 'Power plants are being closed', 'Renewable energy is dangerous'],
  },
  {
    id: 'b2-l1', level: 'B2', skill: 'listening',
    audio: "Frankly, I'd have turned the offer down if the salary hadn't been so tempting.",
    prompt: 'What does the speaker mean?',
    options: ['The salary made them accept the offer', 'They refused the offer', 'The salary was too low', "They didn't receive an offer"],
  },
  { id: 'b2-v2', level: 'B2', skill: 'vocabulary', prompt: 'Her argument was so ___ that everyone agreed with her.', options: ['compelling', 'compulsive', 'complacent', 'complicit'] },
  { id: 'b2-g4', level: 'B2', skill: 'grammar', prompt: "It's high time we ___ a decision.", options: ['made', 'make', 'will make', 'have made'] },

  // ---------------- C1 ----------------
  { id: 'c1-g1', level: 'C1', skill: 'grammar', prompt: '___ the bad weather, the event went ahead as planned.', options: ['Notwithstanding', 'Although', 'Despite of', 'However'] },
  { id: 'c1-v1', level: 'C1', skill: 'vocabulary', prompt: "The minister's comments sparked a ___ of criticism.", options: ['barrage', 'bundle', 'brink', 'breach'] },
  { id: 'c1-g2', level: 'C1', skill: 'grammar', prompt: 'Had I known about the traffic, I ___ earlier.', options: ['would have left', 'would leave', 'had left', 'will have left'] },
  { id: 'c1-v2', level: 'C1', skill: 'vocabulary', prompt: 'His explanation was rather ___; nobody could follow what he meant.', options: ['convoluted', 'concise', 'candid', 'coherent'] },
  {
    id: 'c1-r1', level: 'C1', skill: 'reading',
    passage: "The author contends that the so-called 'productivity paradox' - the failure of new technology to boost output - stems less from the technology itself than from organisations' reluctance to restructure around it.",
    prompt: 'According to the author, why does productivity not rise?',
    options: ["Organisations don't adapt their structures", 'The technology is poorly designed', 'Workers lack training', 'Output is measured incorrectly'],
  },
  {
    id: 'c1-l1', level: 'C1', skill: 'listening',
    audio: "I wouldn't go so far as to say the plan is doomed, but it's certainly not without its pitfalls.",
    prompt: "What is the speaker's view of the plan?",
    options: ['It has risks but may still work', 'It will definitely fail', 'It is perfect', 'The speaker has no opinion'],
  },
  { id: 'c1-g3', level: 'C1', skill: 'grammar', prompt: 'Rarely ___ such a talented young musician.', options: ['have I seen', 'I have seen', 'I saw', 'did I saw'] },
  { id: 'c1-v3', level: 'C1', skill: 'vocabulary', prompt: 'We need to ___ the risks before making a final decision.', options: ['weigh up', 'weigh in', 'weigh down', 'weigh on'] },

  // ---------------- C2 ----------------
  { id: 'c2-v1', level: 'C2', skill: 'vocabulary', prompt: 'The report was criticised for glossing ___ the key issues.', options: ['over', 'up', 'out', 'through'] },
  { id: 'c2-v2', level: 'C2', skill: 'vocabulary', prompt: 'Her ___ remarks offended several guests.', options: ['disparaging', 'disparate', 'dispassionate', 'dispensable'] },
  { id: 'c2-g1', level: 'C2', skill: 'grammar', prompt: 'Little ___ that the decision would change everything.', options: ['did they realise', 'they realised', 'they did realise', 'had realised they'] },
  { id: 'c2-v3', level: 'C2', skill: 'vocabulary', prompt: "The politician's speech was full of ___, avoiding any clear commitment.", options: ['equivocation', 'eloquence', 'enunciation', 'elucidation'] },
  {
    id: 'c2-r1', level: 'C2', skill: 'reading',
    passage: "Far from being a mere aesthetic preference, the architect's insistence on natural light was rooted in a conviction that the built environment exerts a subtle yet pervasive influence on human wellbeing.",
    prompt: 'Why did the architect insist on natural light?',
    options: ['A belief that buildings affect wellbeing', 'Personal taste only', 'To reduce costs', 'Because clients asked for it'],
  },
  {
    id: 'c2-l1', level: 'C2', skill: 'listening',
    audio: "Suffice it to say, the negotiations didn't exactly go swimmingly.",
    prompt: 'What does the speaker mean?',
    options: ['The negotiations went badly', 'The negotiations went very well', 'The negotiations were about swimming', "The negotiations haven't started"],
  },
  { id: 'c2-g2', level: 'C2', skill: 'grammar', prompt: 'Were the proposal ___, the consequences would be far-reaching.', options: ['to be adopted', 'adopted being', 'be adopted', 'adopting'] },
  { id: 'c2-v4', level: 'C2', skill: 'vocabulary', prompt: "The novel's plot is so ___ that readers often lose track of the characters.", options: ['labyrinthine', 'lucid', 'laconic', 'languid'] },
];
