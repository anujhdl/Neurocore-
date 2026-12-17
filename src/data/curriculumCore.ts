import type { MemoryDayPlan } from '../types/neurocore';

export const MEMORY_DAYS: MemoryDayPlan[] = [
  {
    day: 1,
    palaceTheme: 'Apne Ghar Ka Main Entrance',
    hinglishTip: 'Har item ko apne ghar ke real darwaze, shoe rack aur switchboard par ajeeb aur bright visual ke saath chipkaao.',
    wordPairs: [
      { cue: 'Compass', target: 'North' },
      { cue: 'Velvet', target: 'Curtain' },
      { cue: 'Amber', target: 'Lantern' },
      { cue: 'Silver', target: 'Key' },
      { cue: 'Ledger', target: 'Ink' },
    ],
    palaceStops: [
      { locus: 'Main Door Handle', item: 'Brass Compass', vividLink: 'Darwaze ke handle par ek bada chamakta brass compass ghoom raha hai.' },
      { locus: 'Shoe Rack', item: 'Red Notebook', vividLink: 'Shoe rack ke upar ek lal notebook khuli padi hai jisme se chingari nikal rahi hai.' },
      { locus: 'Wall Switchboard', item: 'Pocket Watch', vividLink: 'Light switch ke upar ek chandi ki pocket watch tik-tik karke latak rahi hai.' },
      { locus: 'Hall Mirror', item: 'Espresso Cup', vividLink: 'Sheeshe ke beech ek garam espresso cup chipka hai aur bhaap sheeshe ko dhundhla kar rahi hai.' },
    ],
  },
  {
    day: 2,
    palaceTheme: 'Subah Ki Kitchen Table',
    hinglishTip: 'Boring cheezein dimaag bhool jata hai; motion, awaaz aur smell imagine karne se memory 3x strong hoti hai.',
    wordPairs: [
      { cue: 'Anchor', target: 'Harbor' },
      { cue: 'Quartz', target: 'Clock' },
      { cue: 'Cedar', target: 'Chest' },
      { cue: 'Cobalt', target: 'Vial' },
      { cue: 'Prism', target: 'Spectrum' },
    ],
    palaceStops: [
      { locus: 'Fridge Door', item: 'Heavy Iron Anchor', vividLink: 'Fridge ke door par ek bhaari loha ka anchor latka hai.' },
      { locus: 'Gas Stove', item: 'Glass Prism', vividLink: 'Gas burner par ek crystal prism rakha hai jo rainbow rays phela raha hai.' },
      { locus: 'Kitchen Sink', item: 'Cobalt Blue Bottle', vividLink: 'Sink ke nal se neela cobalt paani botal mein gir raha hai.' },
      { locus: 'Dining Chair', item: 'Cedar Wood Box', vividLink: 'Kursi par ek khushboodar cedar lakdi ka box rakha hai.' },
    ],
  },
  {
    day: 3,
    palaceTheme: 'Study Room Desk',
    hinglishTip: 'Loci method mein sequence fix rakho: left se right chalna hamesha recall ko easy banata hai.',
    wordPairs: [
      { cue: 'Falcon', target: 'Feather' },
      { cue: 'Marble', target: 'Pillar' },
      { cue: 'Copper', target: 'Coin' },
      { cue: 'Saffron', target: 'Silk' },
      { cue: 'Canyon', target: 'Echo' },
    ],
    palaceStops: [
      { locus: 'Desk Lamp', item: 'White Falcon Feather', vividLink: 'Lamp ki roshni mein ek bada baaz ka pankh tair raha hai.' },
      { locus: 'Keyboard', item: 'Copper Coin', vividLink: 'Har key ke neeche ek purana tambe ka sikka daba hai.' },
      { locus: 'Bookshelf Top', item: 'Marble Pillar', vividLink: 'Bookshelf par ek chhota safed sangmarmar ka pillar khada hai.' },
      { locus: 'Window Sill', item: 'Saffron Scarf', vividLink: 'Khidki par kesariya silk ka kapda hawa mein lehra raha hai.' },
    ],
  },
  {
    day: 4,
    palaceTheme: 'Metro / Bus Stop Route',
    hinglishTip: 'Roz ke commute spots ko permanent memory pegs bana lo.',
    wordPairs: [
      { cue: 'Telescope', target: 'Crater' },
      { cue: 'Bonsai', target: 'Terracotta' },
      { cue: 'Cipher', target: 'Vault' },
      { cue: 'Ivory', target: 'Chess' },
      { cue: 'Glacier', target: 'Drift' },
    ],
    palaceStops: [
      { locus: 'Ticket Gate', item: 'Brass Telescope', vividLink: 'Ticket gate par ek lamba telescope laga hai jo taaron ki taraf dekh raha hai.' },
      { locus: 'Platform Bench', item: 'Bonsai Tree', vividLink: 'Bench ke beech ek mitti ke gamla mein chhota bonsai ped uga hai.' },
      { locus: 'Digital Display', item: 'Ivory Chess Knight', vividLink: 'Display screen par ek safed shatranj ka ghoda chal raha hai.' },
      { locus: 'Exit Stairs', item: 'Ice Glacier Block', vividLink: 'Seedhiyon par ek thandi barf ki chattan fisal rahi hai.' },
    ],
  },
  {
    day: 5,
    palaceTheme: 'Bedroom Wardrobe & Bed',
    hinglishTip: 'Ek hi jagah par ek hi picture rakho — overlap mat hone do.',
    wordPairs: [
      { cue: 'Violin', target: 'Resin' },
      { cue: 'Pendulum', target: 'Rhythm' },
      { cue: 'Origami', target: 'Crane' },
      { cue: 'Basalt', target: 'Cliff' },
      { cue: 'Meridian', target: 'Horizon' },
    ],
    palaceStops: [
      { locus: 'Pillow Center', item: 'Wooden Violin', vividLink: 'Takiye par rakha violin bina haath lagaye baj raha hai.' },
      { locus: 'Almirah Handle', item: 'Paper Origami Crane', vividLink: 'Almirah ke handle par ek kagaz ka bagula pankh phadphada raha hai.' },
      { locus: 'Ceiling Fan', item: 'Brass Pendulum', vividLink: 'Pankhe ke beech ek bada pendulum jhoom raha hai.' },
      { locus: 'Bedside Table', item: 'Black Basalt Stone', vividLink: 'Side table par ek chamakta kaala patthar rakha hai.' },
    ],
  },
];

const EXTRA_PALACE_THEMES = [
  'Neighborhood Park Gate',
  'Local Tea Stall Counter',
  'Office Reception Desk',
  'College Library Corridor',
  'Rooftop Terrace',
  'Train Window Seat',
  'Bank Counter Queue',
  'Bookstore Aisle',
  'Gym Locker Area',
  'Coffee Shop Corner',
  'Hospital Waiting Lounge',
  'Museum Main Hall',
  'Grocery Store Checkout',
  'Cinema Hall Entrance',
  'Parking Garage Pillar',
  'Post Office Window',
  'Courtyard Garden',
  'Bakery Display Glass',
  'Balcony Railing',
  'Elevator Cabin',
  'Music Studio Booth',
  'Science Lab Bench',
  'Airport Security Tray',
  'Hotel Corridor Door',
  'Art Gallery Wall',
];

const EXTRA_PAIR_BANKS: Array<Array<{ cue: string; target: string }>> = [
  [
    { cue: 'Lantern', target: 'Harbor' },
    { cue: 'Velvet', target: 'Curtain' },
    { cue: 'Saffron', target: 'Spice' },
    { cue: 'Granite', target: 'Arch' },
    { cue: 'Mercury', target: 'Gauge' },
  ],
  [
    { cue: 'Kestrel', target: 'Ridge' },
    { cue: 'Parchment', target: 'Seal' },
    { cue: 'Nickel', target: 'Token' },
    { cue: 'Orchid', target: 'Glass' },
    { cue: 'Vector', target: 'Beacon' },
  ],
  [
    { cue: 'Bronze', target: 'Bell' },
    { cue: 'Lotus', target: 'Pond' },
    { cue: 'Opal', target: 'Ring' },
    { cue: 'Timber', target: 'Bridge' },
    { cue: 'Sonnet', target: 'Quill' },
  ],
  [
    { cue: 'Garnet', target: 'Brooch' },
    { cue: 'Flannel', target: 'Coat' },
    { cue: 'Rudder', target: 'Boat' },
    { cue: 'Cinnamon', target: 'Bark' },
    { cue: 'Zenith', target: 'Peak' },
  ],
  [
    { cue: 'Astrolabe', target: 'Star' },
    { cue: 'Porcelain', target: 'Teapot' },
    { cue: 'Graphite', target: 'Sketch' },
    { cue: 'Tundra', target: 'Wind' },
    { cue: 'Labyrinth', target: 'Thread' },
  ],
];

const EXTRA_STOPS = [
  [
    { locus: 'Entry Arch', item: 'Golden Bell', vividLink: 'Gate ke upar ek sunahri ghanti tez baj rahi hai.' },
    { locus: 'Left Counter', item: 'Green Ledger', vividLink: 'Counter par hara register khud pannon ko palat raha hai.' },
    { locus: 'Center Lamp', item: 'Crystal Globe', vividLink: 'Lamp ke neeche chhota sheeshe ka globe ghoom raha hai.' },
    { locus: 'Corner Plant', item: 'Brass Keychain', vividLink: 'Gamle ki pattiyon par 4 brass chaabiyan latak rahi hain.' },
  ],
  [
    { locus: 'Main Desk', item: 'Sand Hourglass', vividLink: 'Desk par neeli ret wala hourglass ulta rakha hai.' },
    { locus: 'Side Shelf', item: 'Red Umbrella', vividLink: 'Shelf se ek lal chhata khul kar bahar aa raha hai.' },
    { locus: 'Wall Clock', item: 'Silver Whistle', vividLink: 'Ghadi ki sui par ek chandi ki seeti bandhi hai.' },
    { locus: 'Floor Mat', item: 'Leather Satchel', vividLink: 'Mat par purana brown bag aadha khula pada hai.' },
  ],
];

export function getMemoryPlanForDay(day: number): MemoryDayPlan {
  const safeDay = ((day - 1) % 30) + 1;
  if (safeDay <= MEMORY_DAYS.length) {
    return MEMORY_DAYS[safeDay - 1];
  }
  const idx = safeDay - MEMORY_DAYS.length - 1;
  const theme = EXTRA_PALACE_THEMES[idx % EXTRA_PALACE_THEMES.length];
  const pairs = EXTRA_PAIR_BANKS[idx % EXTRA_PAIR_BANKS.length];
  const stops = EXTRA_STOPS[idx % EXTRA_STOPS.length];
  return {
    day: safeDay,
    palaceTheme: theme,
    hinglishTip: `Aaj "${theme}" ke 4 corners ko bright mental movie ki tarah connect karo — color aur sound add karo.`,
    wordPairs: pairs,
    palaceStops: stops,
  };
}

export const REAL_LIFE_MISSIONS: Array<{ title: string; instruction: string; eveningCheckPrompt: string }> = [
  {
    title: '5-Detail Room Scan',
    instruction: 'Aaj kisi bhi room mein enter karne ke baad pehle 10 seconds mein 5 chhoti details notice karo (jaise wall clock ka time, koi chhuta hua item, lights ki count) aur bina phone me likhe yaad rakho.',
    eveningCheckPrompt: 'Wo 5 details jo tumne notice ki thin, bina dobara dekhe neeche likho:',
  },
  {
    title: 'Voice & Baseline Check',
    instruction: 'Aaj kisi ek dost ya colleague ki normal baat karne ki speed aur hand gestures observe karo jab wo relaxed ho — isse uska baseline samajh aayega.',
    eveningCheckPrompt: 'Unka normal relaxed baseline kaisa tha aur kya koi sudden change dikha?',
  },
  {
    title: 'Stranger Accessory Recall',
    instruction: 'Bahar ya cafe mein kisi ek person ko 3 second ke liye dekho, phir nazar hata kar recall karo: unke shoes ka color, watch kis haath mein thi, aur bag/phone kahan tha.',
    eveningCheckPrompt: 'Kitni details bina dubara dekhe sahi yaad aayin?',
  },
  {
    title: 'Left-Pocket / Table Audit',
    instruction: 'Apni dining ya work table ko 5 second dekh kar aankhein band karo aur har cheez ki exact position (left/center/right) recall karo.',
    eveningCheckPrompt: 'Kaunsi cheez miss hui ya position galat yaad aayi?',
  },
  {
    title: 'Active Listening Pause',
    instruction: 'Aaj ek conversation mein agle insaan ki baat poori hone ke baad 2 second ruk kar unka aakhri point apne words mein summarize karo.',
    eveningCheckPrompt: 'Samne wale ka reaction kya tha jab unhe laga aap sach mein sun rahe ho?',
  },
  {
    title: 'Exit & Entry Awareness',
    instruction: 'Aaj jis building, shop ya office mein jao, bahar nikalte waqt bina mude batao ki entry gate kis direction mein khulta tha aur kitne steps the.',
    eveningCheckPrompt: 'Kya tumne gate direction aur steps sahi guess kiye?',
  },
  {
    title: 'Number Plate Chunking',
    instruction: 'Raste mein 3 gaadiyon ke number plates dekh kar unhe 2-2 ke chunks mein Memory Palace mein 10 minute ke liye store karo.',
    eveningCheckPrompt: 'Wo teeno numbers ya unke patterns kya the?',
  },
  {
    title: 'Emotional Shift Spotter',
    instruction: 'Aaj kisi meeting ya family talk mein notice karo ki kis topic par kisi ka tone thoda tez ya dheema hua (clue, proof nahi!).',
    eveningCheckPrompt: 'Kis topic par energy shift hui aur aapne kya clues notice kiye?',
  },
  {
    title: 'Color Hunt Focus',
    instruction: 'Aaj 15 minute ke liye apna focus sirf ek color (jaise Red ya Cobalt Blue) par rakho aur dekho kitni objects us color ki dikhti hain.',
    eveningCheckPrompt: 'Kitni objects dikhin jo pehle kabhi notice nahi ki thin?',
  },
  {
    title: 'Reverse Order Recall',
    instruction: 'Dopahar ko recall karo ki subah se ab tak aapne kaunse 5 logon se baat ki — bilkul ulte order (latest se oldest) mein.',
    eveningCheckPrompt: 'Ulte order mein recall karte waqt kahan atke?',
  },
];

export function getMissionForDay(day: number) {
  const safeDay = ((day - 1) % 30) + 1;
  return REAL_LIFE_MISSIONS[(safeDay - 1) % REAL_LIFE_MISSIONS.length];
}

export const NIGHT_JOURNAL_PROMPTS: string[] = [
  'Subah uthne se lekar ab tak ke 5 main events bina phone gallery/chats dekhe sequence mein likho.',
  'Aaj aapne sabse pehla aur sabse aakhri kaam kya kiya? Beech ke 3 moments aur unke exact times recall karo.',
  'Aaj aapne jo khana khaya, jin 3 logon se mile, aur ek chhoti detail jo kisi ke kapdon ya desk par dekhi — sab yaad karo.',
  'Aaj kaunsa decision aapne jaldi mein liya aur kaunsa soch samajh kar? Dono ka context recall karo.',
  'Aaj ke din ka sabse interesting human behavior moment ya conversation detail memory se likho.',
  'Subah, dopahar aur shaam ke 1-1 sound ya smell aur 1-1 visual scene recall karke likho.',
  'Aaj aapne kaunsi galti ya blind spot notice kiya aur kal usse kaise sharp karoge?',
];

export function getNightJournalPromptForDay(day: number): string {
  const safeDay = ((day - 1) % 30) + 1;
  return NIGHT_JOURNAL_PROMPTS[(safeDay - 1) % NIGHT_JOURNAL_PROMPTS.length];
}

export interface SpeedMathQuestion {
  id: string;
  expression: string;
  options: number[];
  correctAnswer: number;
}

export interface PatternQuestion {
  id: string;
  sequence: string[];
  prompt: string;
  options: string[];
  correctIndex: number;
}

export function generateSpeedMathBatch(difficulty: number, count = 6): SpeedMathQuestion[] {
  const items: SpeedMathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    let a = 12;
    let b = 7;
    let op: '+' | '-' | '×' = '+';
    let ans = 19;

    if (difficulty <= 1) {
      a = Math.floor(Math.random() * 25) + 10;
      b = Math.floor(Math.random() * 19) + 5;
      op = i % 2 === 0 ? '+' : '-';
      if (op === '-' && b > a) [a, b] = [b, a];
      ans = op === '+' ? a + b : a - b;
    } else if (difficulty === 2) {
      op = i % 3 === 0 ? '×' : i % 3 === 1 ? '+' : '-';
      if (op === '×') {
        a = Math.floor(Math.random() * 11) + 4;
        b = Math.floor(Math.random() * 9) + 3;
        ans = a * b;
      } else {
        a = Math.floor(Math.random() * 65) + 25;
        b = Math.floor(Math.random() * 45) + 12;
        if (op === '-' && b > a) [a, b] = [b, a];
        ans = op === '+' ? a + b : a - b;
      }
    } else if (difficulty === 3) {
      op = i % 2 === 0 ? '×' : '-';
      if (op === '×') {
        a = Math.floor(Math.random() * 16) + 11;
        b = Math.floor(Math.random() * 8) + 4;
        ans = a * b;
      } else {
        a = Math.floor(Math.random() * 180) + 70;
        b = Math.floor(Math.random() * 85) + 24;
        ans = a - b;
      }
    } else {
      op = i % 3 === 0 ? '×' : i % 3 === 1 ? '+' : '-';
      if (op === '×') {
        a = Math.floor(Math.random() * 22) + 12;
        b = Math.floor(Math.random() * 12) + 6;
        ans = a * b;
      } else {
        a = Math.floor(Math.random() * 450) + 140;
        b = Math.floor(Math.random() * 260) + 65;
        if (op === '-' && b > a) [a, b] = [b, a];
        ans = op === '+' ? a + b : a - b;
      }
    }

    const distractors = new Set<number>([ans]);
    while (distractors.size < 4) {
      const offset = (Math.floor(Math.random() * 7) + 1) * (Math.random() > 0.5 ? 1 : -1) * (op === '×' ? 2 : 1);
      const candidate = ans + offset;
      if (candidate >= 0 && candidate !== ans) distractors.add(candidate);
    }

    const options = Array.from(distractors).sort(() => Math.random() - 0.5);
    items.push({
      id: `math_${difficulty}_${i}_${Date.now()}`,
      expression: `${a} ${op} ${b}`,
      options,
      correctAnswer: ans,
    });
  }
  return items;
}

export function generatePatternBatch(difficulty: number, count = 4): PatternQuestion[] {
  const bank: PatternQuestion[] = [
    {
      id: 'pat_1',
      sequence: ['4', '9', '16', '25', '?'],
      prompt: 'Agla number kya hoga?',
      options: ['34', '36', '38', '42'],
      correctIndex: 1,
    },
    {
      id: 'pat_2',
      sequence: ['3', '6', '12', '24', '?'],
      prompt: 'Pattern complete karo:',
      options: ['36', '42', '48', '54'],
      correctIndex: 2,
    },
    {
      id: 'pat_3',
      sequence: ['A1', 'C3', 'E5', 'G7', '?'],
      prompt: 'Next code identify karo:',
      options: ['H8', 'I9', 'J10', 'I8'],
      correctIndex: 1,
    },
    {
      id: 'pat_4',
      sequence: ['2', '5', '11', '23', '?'],
      prompt: 'Double + 1 rule se agla term:',
      options: ['45', '47', '49', '46'],
      correctIndex: 1,
    },
    {
      id: 'pat_5',
      sequence: ['100', '93', '85', '76', '?'],
      prompt: 'Difference pattern check karo:',
      options: ['68', '66', '65', '64'],
      correctIndex: 1,
    },
    {
      id: 'pat_6',
      sequence: ['1', '1', '2', '3', '5', '8', '?'],
      prompt: 'Classic sequence next step:',
      options: ['11', '12', '13', '15'],
      correctIndex: 2,
    },
    {
      id: 'pat_7',
      sequence: ['Z26', 'X24', 'V22', 'T20', '?'],
      prompt: 'Reverse jump pattern:',
      options: ['R18', 'S19', 'Q17', 'R19'],
      correctIndex: 0,
    },
    {
      id: 'pat_8',
      sequence: ['7', '14', '11', '22', '19', '?'],
      prompt: 'Alternating ×2 aur -3:',
      options: ['38', '35', '16', '36'],
      correctIndex: 0,
    },
  ];
  const offset = (difficulty - 1) % bank.length;
  const rotated = [...bank.slice(offset), ...bank.slice(0, offset)];
  return rotated.slice(0, count);
}
