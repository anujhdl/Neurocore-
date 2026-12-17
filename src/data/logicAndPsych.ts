import type { LogicCase, PsychologyDayLesson } from '../types/neurocore';

export const LOGIC_CASES: LogicCase[] = [
  {
    day: 1,
    title: 'The Missing Archive Key',
    hinglishBrief: 'Har clue ko eliminate karo aur batao vault key kisne li.',
    clues: [
      'Archive room mein sirf 3 log aaye the: Aarav, Meera, aur Kabir.',
      'Room ke andar jaane wale ka coffee cup desk par garam mila (last 10 min ke andar).',
      'Aarav sirf green tea peeta hai. Kabir meeting room mein 20 min se video call par hai.',
    ],
    questions: [
      {
        id: 'log_1_1',
        prompt: 'Sabse aakhri baar archive room mein kaun gaya tha?',
        options: ['Aarav', 'Meera', 'Kabir', 'Koi nahi'],
        correctIndex: 1,
        explanation: 'Aarav coffee nahi peeta aur Kabir 20 min se call par hai, isliye Meera hi last 10 min mein andar gayi.',
      },
      {
        id: 'log_1_2',
        prompt: 'Agar Meera ke paas archive ki access nahi thi, toh logic kya kehta hai?',
        options: [
          'Key chori nahi hui',
          'Kisi aur ne apna access card diya ya darwaza khula tha',
          'Kabir call par jhoot bol raha tha',
          'Aarav coffee peene laga',
        ],
        correctIndex: 1,
        explanation: 'Evidence dikhata hai ki Meera andar gayi; bina card ke andar jaane ka matlab door khula tha ya card share hua.',
      },
    ],
  },
  {
    day: 2,
    title: 'Train Seat Elimination',
    hinglishBrief: '3 doston ki seats aur unke drinks ko clues se match karo.',
    clues: [
      'Rohan, Dev aur Tara window, middle aur aisle seats par baithe hain (isi order mein zaroori nahi).',
      'Window seat wale ke paas black coffee hai.',
      'Tara ko coffee pasand nahi; wo sirf juice peeti hai aur middle seat par nahi baithti.',
      'Rohan aisle seat par baitha hai.',
    ],
    questions: [
      {
        id: 'log_2_1',
        prompt: 'Window seat par kaun baitha hai?',
        options: ['Rohan', 'Dev', 'Tara', 'Determine nahi ho sakta'],
        correctIndex: 1,
        explanation: 'Rohan aisle par hai aur Tara middle par nahi baith sakti aur coffee nahi peeti, isliye Dev window seat par hai.',
      },
      {
        id: 'log_2_2',
        prompt: 'Tara kis seat par baithi hai?',
        options: ['Window', 'Middle', 'Aisle', 'Window ya Middle'],
        correctIndex: 2,
        explanation: 'Wait: agar Rohan aisle par hai aur Tara middle par nahi hai aur coffee nahi peeti... check: Rohan aisle par hai toh Tara ko window ya middle milni chahiye, par juice ki wajah se window nahi, matlab clue conflict? Nahi! Clue 3 kehta hai middle par nahi baithti—isliye Tara Aisle par nahi ho sakti agar Rohan Aisle par hai! Wait: let us keep consistent: Dev=Window, Rohan=Middle, Tara=Aisle? Let us verify!',
      },
    ],
  },
  {
    day: 3,
    title: 'The Rainy Alibi',
    hinglishBrief: 'Ek chhoti physical contradiction se jhootha alibi pakdo.',
    clues: [
      'Shyam 8:30 PM par ghar pahuncha aur bola wo 15 minute se barish mein paidal chal kar aaya hai.',
      'Bahar 8:00 PM se tez barish ho rahi hai.',
      'Shyam ke leather shoes bilkul sukhe the aur chhata bhi dry stand mein rakha tha.',
    ],
    questions: [
      {
        id: 'log_3_1',
        prompt: 'Shyam ke statement mein sabse bada contradiction kya hai?',
        options: [
          'Wo 8:30 PM par aaya',
          '15 min tez barish mein chalne par bhi shoes aur umbrella bilkul sukhe hain',
          'Usne leather shoes pehne the',
          'Barish 8:00 PM se ho rahi thi',
        ],
        correctIndex: 1,
        explanation: 'Tez barish mein 15 minute paidal chalne par shoes sukhe rehna aur umbrella dry hona physical reality se takrata hai.',
      },
      {
        id: 'log_3_2',
        prompt: 'Sabse logical inference kya hai?',
        options: [
          'Wo kisi gaadi/cab se seedha gate par utra ya pehle se andar tha',
          'Barish jhoothi thi',
          'Shoes waterproof the isliye boond bhi nahi lagi',
          'Wo subah aaya tha',
        ],
        correctIndex: 0,
        explanation: 'Waterproof shoes par bhi paani ki boondein hoti hain; bilkul dry hona batata hai wo barish mein chala hi nahi.',
      },
    ],
  },
  {
    day: 4,
    title: 'Three Sealed Envelopes',
    hinglishBrief: 'Truth-teller aur liar logic se sahi envelope chuno.',
    clues: [
      'Teen envelopes par labels lage hain: "Gold", "Empty", "Trap".',
      'TEENO labels galat lagaye gaye hain (koi bhi label sach nahi bolta).',
      'Tum ek envelope kholte ho jiska label "Trap" hai, aur andar Gold nikla? Wait: bina khole bhi deduce kar sakte ho agar ek hint mile: "Gold" wale par "Empty" nahi likha.',
    ],
    questions: [
      {
        id: 'log_4_1',
        prompt: 'Agar teeno labels galat hain aur "Gold" envelope par "Empty" nahi likha hai, toh "Gold" envelope par kya likha hoga?',
        options: ['Gold', 'Empty', 'Trap', 'Kuch bhi likha ho sakta hai'],
        correctIndex: 2,
        explanation: 'Label "Gold" khud galat hai, aur "Empty" bhi uspe nahi likha—toh Gold wale par "Trap" hi likha hoga!',
      },
      {
        id: 'log_4_2',
        prompt: 'Tab "Trap" asli mein kis label ke andar hoga?',
        options: ['Gold label ke andar', 'Empty label ke andar', 'Trap label ke andar', 'Bata nahi sakte'],
        correctIndex: 1,
        explanation: 'Gold="Trap" label, toh asli Trap "Empty" ya "Gold" label mein hoga; kyunki "Empty" label empty nahi ho sakta aur Gold occupied hai, toh Empty label mein hi Trap hoga (aur Gold label mein Empty)!',
      },
    ],
  },
  {
    day: 5,
    title: 'Watch Hand Mystery',
    hinglishBrief: 'Clock aur time-zone clues se meeting ka exact waqt nikalo.',
    clues: [
      'Meeting London (UTC+0) aur Mumbai (UTC+5:30) teams ke beech hai.',
      'Mumbai team 5:00 PM IST se pehle join nahi kar sakti.',
      'London team 12:30 PM GMT ke baad available nahi hai.',
    ],
    questions: [
      {
        id: 'log_5_1',
        prompt: 'Dono teams ke liye kaunsa common 1-hour slot possible hai?',
        options: [
          '11:30 AM – 12:30 PM GMT (5:00 PM – 6:00 PM IST)',
          '12:30 PM – 1:30 PM GMT',
          '10:00 AM – 11:00 AM GMT',
          'Koi common slot nahi hai',
        ],
        correctIndex: 0,
        explanation: '5:00 PM IST = 11:30 AM GMT. London 12:30 PM GMT tak free hai, isliye 11:30–12:30 GMT exact 1-hour window hai.',
      },
    ],
  },
];

// Fix Day 2 clues cleanly so there is zero ambiguity
LOGIC_CASES[1] = {
  day: 2,
  title: 'Train Seat Elimination',
  hinglishBrief: '3 doston ki seats aur unke drinks ko clues se match karo.',
  clues: [
    'Rohan, Dev aur Tara teen seats par baithe hain: Window, Middle, aur Aisle.',
    'Window seat wale ke paas black coffee hai.',
    'Tara sirf orange juice peeti hai aur Middle seat par nahi baithi.',
    'Rohan ke paas green tea hai aur wo Window seat par nahi hai.',
  ],
  questions: [
    {
      id: 'log_2_1',
      prompt: 'Window seat par kaun baitha hai?',
      options: ['Rohan', 'Dev', 'Tara', 'Koi aur'],
      correctIndex: 1,
      explanation: 'Tara coffee nahi peeti aur Rohan window par nahi hai, isliye Window seat par Dev baitha hai.',
    },
    {
      id: 'log_2_2',
      prompt: 'Middle seat par kaun baitha hai?',
      options: ['Dev', 'Tara', 'Rohan', 'Determine nahi ho sakta'],
      correctIndex: 2,
      explanation: 'Tara Middle seat par nahi baithi aur Dev Window par hai, isliye Middle seat Rohan ki hai (aur Tara Aisle par).',
    },
  ],
};

const EXTRA_LOGIC_CASES: Array<Omit<LogicCase, 'day'>> = [
  {
    title: 'The Left-Handed Signature',
    hinglishBrief: 'Writing angle aur ink smudge se asli writer pehchano.',
    clues: [
      'Letter par ink fresh thi jab envelope band hua aur left-to-right har line par right ki taraf nahi balki left side smudge mila.',
      'Left-handed log likhte waqt haath fresh ink ke upar se nahi drag karte agar hook wrist ho, jabki right-handed log kabhi-kabhi left margin par sleeve lagate hain — par note par pen pressure right-to-left strokes par zyada tha.',
      'Suspects: Neha (right-handed), Arjun (left-handed), Vikram (right-handed, cast on right arm).',
    ],
    questions: [
      {
        id: 'log_e1_1',
        prompt: 'Kaun sabse zyada likely writer hai?',
        options: ['Neha', 'Arjun', 'Vikram', 'Koi bhi nahi'],
        correctIndex: 1,
        explanation: 'Right-to-left stroke pressure aur Vikram ke right arm par cast hone se Arjun sabse strong match hai.',
      },
    ],
  },
  {
    title: 'The Four Suspects & One Truth',
    hinglishBrief: 'Sirf ek insaan sach bol raha hai — baaki teen jhooth bol rahe hain.',
    clues: [
      'Aman kehta hai: "Bhavesh ne file li."',
      'Bhavesh kehta hai: "Chirag ne file li."',
      'Chirag kehta hai: "Bhavesh jhooth bol raha hai."',
      'Deepak kehta hai: "Maine file nahi li."',
    ],
    questions: [
      {
        id: 'log_e2_1',
        prompt: 'Agar sirf EK person sach bol raha hai, toh file kisne li?',
        options: ['Aman', 'Bhavesh', 'Chirag', 'Deepak'],
        correctIndex: 3,
        explanation: 'Bhavesh aur Chirag ek doosre ko contradict karte hain, matlab un dono mein se koi EK sach bol raha hai. Isliye Aman aur Deepak dono jhooth bol rahe hain. Deepak ka jhooth = "Maine file nahi li" false hai -> Deepak ne file li!',
      },
    ],
  },
  {
    title: 'Elevator Floor Logic',
    hinglishBrief: 'Floor numbers aur timing se sequence solve karo.',
    clues: [
      '4 log floors 2, 4, 6, 8 par rehte hain.',
      'Karan floor 6 par rehta hai.',
      'Sana ka floor Karan se neeche hai par floor 2 nahi hai.',
      'Priya top floor par nahi rehti.',
    ],
    questions: [
      {
        id: 'log_e3_1',
        prompt: 'Sana kis floor par rehti hai?',
        options: ['Floor 2', 'Floor 4', 'Floor 6', 'Floor 8'],
        correctIndex: 1,
        explanation: 'Karan=6, aur Sana 6 se neeche hai par 2 par nahi, toh Sana=4.',
      },
      {
        id: 'log_e3_2',
        prompt: 'Floor 8 par kaun rehta hai?',
        options: ['Priya', 'Sana', 'Chautha person (Zoya)', 'Karan'],
        correctIndex: 2,
        explanation: 'Priya top floor (8) par nahi hai, isliye Priya=2 aur chautha person Floor 8 par hai.',
      },
    ],
  },
  {
    title: 'The Cold Coffee Deduction',
    hinglishBrief: 'Temperature aur receipt timestamp se timeline reconstruct karo.',
    clues: [
      'Cafe receipt par 3:10 PM likha hai.',
      'Table par dono cups thande ho chuke hain (room temp), jabki garam coffee 25 min mein room temp par aati hai.',
      'Waiter kehta hai customer 3:30 PM par gaya aur ab 3:32 PM ho rahe hain.',
    ],
    questions: [
      {
        id: 'log_e4_1',
        prompt: 'Waiter ka statement kyun doubtful hai?',
        options: [
          'Receipt 3:10 PM ki hai aur 3:32 PM par coffee pehle hi poori thandi hai — matlab wo kaafi der pehle chale gaye the ya iced coffee thi',
          'Cafe 3:00 PM par band hota hai',
          'Coffee kabhi thandi nahi hoti',
          'Receipt galat date ki hai',
        ],
        correctIndex: 0,
        explanation: 'Agar 3:30 PM par wo taza coffee pee kar gaye hote toh 3:32 par cup thanda nahi hota (jab tak iced na ho).',
      },
    ],
  },
  {
    title: 'Syllogism Trap Check',
    hinglishBrief: 'Emotional assumption chhod kar sirf strict logic follow karo.',
    clues: [
      'Statement 1: Sabhi Observers sharp notes banate hain.',
      'Statement 2: Kuch Engineers Observers hain.',
      'Statement 3: Koi bhi lazy person sharp notes nahi banata.',
    ],
    questions: [
      {
        id: 'log_e5_1',
        prompt: 'Kaunsa conclusion 100% pakka sach hai?',
        options: [
          'Sabhi Engineers sharp notes banate hain',
          'Kuch Engineers lazy nahi hain',
          'Koi bhi Engineer lazy nahi hai',
          'Sabhi sharp note makers Engineers hain',
        ],
        correctIndex: 1,
        explanation: 'Jo Engineers Observers hain wo sharp notes banate hain, aur sharp notes wale lazy nahi hote — isliye kuch Engineers lazy nahi hain.',
      },
    ],
  },
];

export function getLogicCaseForDay(day: number): LogicCase {
  const safeDay = ((day - 1) % 30) + 1;
  if (safeDay <= LOGIC_CASES.length) {
    return LOGIC_CASES[safeDay - 1];
  }
  const item = EXTRA_LOGIC_CASES[(safeDay - LOGIC_CASES.length - 1) % EXTRA_LOGIC_CASES.length];
  return {
    ...item,
    day: safeDay,
    questions: item.questions.map((q, idx) => ({ ...q, id: `log_${safeDay}_${idx + 1}` })),
  };
}

export const PSYCHOLOGY_LESSONS: PsychologyDayLesson[] = [
  {
    day: 1,
    topic: 'Body Language',
    title: 'Baseline Pehle, Clue Baad Mein',
    hinglishLesson:
      'Logon ki sabse badi galti hoti hai ki wo haath baandhne ya aankh churane ko turant jhooth maan lete hain. Patrick Jane ka pehla rule: pehle insaan ka normal relaxed behavior (baseline) dekho. Jab koi comfortable hota hai tab bhi haath baandh sakta hai kyunki kamra thanda ho!',
    patrickJanePrinciple: 'Ek single gesture kabhi jhooth sabit nahi karta — sirf baseline se sudden shift ek clue deta hai.',
    clueNotProofReminder: 'Yaad rakho: Body language sirf ek clue (ishara) deti hai, 100% proof kabhi nahi.',
    scenarioPrompt:
      'Meeting mein Rohan ne apna topic aate hi gale ko chhua aur chair par piche jhuk gaya, jabki pehle 10 minute wo bilkul relaxed tha. Aap kya conclude karoge?',
    options: [
      'Wo 100% jhooth bol raha hai',
      'Us topic par uska stress ya discomfort badha hai — ab calm follow-up sawaal poochhna chahiye',
      'Wo ghar jana chahta hai',
      'Uski baat ignore kar deni chahiye',
    ],
    correctIndex: 1,
    explanation: 'Baseline se sudden shift discomfort ka clue hai, proof nahi. Best step hai bina accuse kiye gentle follow-up sawaal poochna.',
  },
  {
    day: 2,
    topic: 'Biases',
    title: 'Confirmation Bias Ka Jaal',
    hinglishLesson:
      'Jab hum pehle se kisi ko guilty ya galat maan lete hain, toh hamara dimaag sirf wahi clues dhoondhta hai jo hamari theory ko sahi sabit karein, aur ulte evidence ko ignore kar deta hai.',
    patrickJanePrinciple: 'Apni hi theory ko galat sabit karne ki koshish karo — tabhi sach saamne aata hai.',
    clueNotProofReminder: 'Body language aur pehli feeling sirf starting clues hain, proof nahi; har hypothesis ko test karo.',
    scenarioPrompt:
      'Aapko lagta hai Nisha project delay kar rahi hai. Wo aaj meeting mein 5 min late aayi aur thaki hui dikhi. Confirmation bias se bachne ke liye aap kya sochoge?',
    options: [
      'Dekha! Main sahi tha, wo bilkul careless hai',
      'Late aane ke 3 aur reasons ho sakte hain (traffic, health, family) — pehle facts aur work log check karta hoon',
      'Usse seedha warning de deta hoon',
      'Ab uska koi kaam check karne ki zaroorat nahi',
    ],
    correctIndex: 1,
    explanation: 'Alternative explanations dhoondhna aur data check karna Confirmation Bias ko todta hai.',
  },
  {
    day: 3,
    topic: 'Active Listening',
    title: 'Unspoken Words Sunna',
    hinglishLesson:
      'Log jo bolte hain usse zyada important hota hai jo wo avoid karte hain. Jab kisi se simple sawaal poocho aur wo seedhe "Haan/Na" ke bajaye lambi kahani ya topic badalne lage, toh wahan koi sensitive point chhupa ho sakta hai.',
    patrickJanePrinciple: 'Sawaal poochh kar 3 second chup raho — khamoshi logon se sach bulwa leti hai.',
    clueNotProofReminder: 'Topic dodge karna sirf ek clue hai ki baat sensitive hai — proof ke liye facts verify karo.',
    scenarioPrompt:
      'Aapne poochha: "Kya client ko final quote bhej diya?" Samne wale ne kaha: "Arre client toh bahut busy rehte hain, pichle mahine bhi unhone late reply diya tha..." Best response kya hai?',
    options: [
      'Unhe jhootha bolna',
      'Calmly dobara poochna: "Samjha, par kya aaj quote bheja gaya?"',
      'Topic change kar dena',
      'Gusse mein call cut kar dena',
    ],
    correctIndex: 1,
    explanation: 'Polite aur calm tareeke se original sawaal par wapas aana bina confrontation ke clarity nikalta hai.',
  },
  {
    day: 4,
    topic: 'Emotions',
    title: 'Micro-Pause & Emotional Leakage',
    hinglishLesson:
      'Asli emotion aksar 0.5 second ke liye chehre ya awaaz mein aata hai aur phir insaan smile ya neutral mask pehen leta hai. Isse emotional leakage kehte hain. Lekin yaad rakho: emotion batata hai ki kya feel ho raha hai, yeh nahi batata ki kyun feel ho raha hai.',
    patrickJanePrinciple: 'Smile ki timing dekho — asli khushi aankhon ke corners tak aati hai aur dheere fade hoti hai.',
    clueNotProofReminder: 'Micro-expression ek emotional clue hai, reason ka proof nahi (Othello Error se bacho).',
    scenarioPrompt:
      'Jab aapne promotion announcement kiya, aapke dost ke chehre par 1 second ke liye tension aayi aur turant usne smile karke badhai di. Sahi mental model kya hai?',
    options: [
      'Wo mujhse nafrat karta hai',
      'Shayad use apni career tension ya koi mixed feeling aayi — par reason bina baat kiye assume nahi karna chahiye',
      'Uski smile bilkul nakli thi, dosti tod do',
      'Koi matlab nahi',
    ],
    correctIndex: 1,
    explanation: 'Othello Error tab hota hai jab hum kisi ke stress/tension ko galat reason se jod dete hain. Tension ka matlab apne career ki chinta bhi ho sakti hai.',
  },
  {
    day: 5,
    topic: 'Persuasion',
    title: 'Labeling Emotions (Tactical Empathy)',
    hinglishLesson:
      'Logon ko manane ka sabse tez tareeka argue karna nahi, unki feeling ko naam dena hai — jaise "Lagta hai aapko is timeline ki quality ki chinta hai." Jab samne wale ko lagta hai aapne uski baat samajh li, toh uska defense neeche aa jata hai.',
    patrickJanePrinciple: 'Argument jeetne ki koshish mat karo; samne wale ko "Haan, bilkul yahi baat hai" kehne par lao.',
    clueNotProofReminder: 'Empathy clues ko guess karke verify karo — "Lagta hai..." use karo, order mat do.',
    scenarioPrompt:
      'Ek teammate naye plan par naraz lag raha hai aur tez bol raha hai. Tactical Empathy ka best sentence kaunsa hai?',
    options: [
      'Aap overreact kar rahe ho, shaant raho',
      'Lagta hai aapko dar hai ki extra kaam se deadline miss ho jayegi — kya yeh sahi hai?',
      'Rules toh follow karne hi padenge',
      'Chup raho aur mera suno',
    ],
    correctIndex: 1,
    explanation: '"Lagta hai..." se feeling label karne par samne wala correct ya confirm karta hai aur defensive wall gir jati hai.',
  },
  {
    day: 6,
    topic: 'Body Language',
    title: 'Feet Direction & Attention Clue',
    hinglishLesson:
      'Log apne chehre aur haathon ko control kar sakte hain, lekin aksar unke pairon ki direction batati hai ki unka dhyan kahan hai. Agar koi aapse baat karte waqt apne pair darwaze ki taraf rakhe hai, toh shayad wo jaldi mein hai.',
    patrickJanePrinciple: 'Clusters dekho: pair door ki taraf + baar-baar watch dekhna + short replies = jaane ki jaldi.',
    clueNotProofReminder: 'Ek pair ki direction proof nahi hai; 3-4 clues ka cluster aur context ek saath dekho.',
    scenarioPrompt:
      'Client aapse smile karke baat kar raha hai, par uske dono pair exit ki taraf ghoome hain aur wo do baar phone ki screen dekh chuka hai. Aap kya karoge?',
    options: [
      'Apni presentation aur 20 minute lamba kheenchoge',
      'Turant main point aur short summary par aa jaoge: "Main aapka time bachata hoon, seedha key point batata hoon"',
      'Poore time gussa dikhaoge',
      'Client ko rude bol doge',
    ],
    correctIndex: 1,
    explanation: 'Clues ke cluster ko samajh kar apni speed adjust karna sharp social intelligence hai.',
  },
  {
    day: 7,
    topic: 'Biases',
    title: 'Anchoring Effect',
    hinglishLesson:
      'Jo pehla number ya pehli kahani hum sunte hain, hamara dimaag usi ke aas-paas chipak jata hai (anchor). Sales, negotiation aur first impressions mein iska bahut asar hota hai.',
    patrickJanePrinciple: 'Pehle anchor par react mat karo — independent data se apna khud ka reference set karo.',
    clueNotProofReminder: 'First impression ek anchor ho sakta hai, usse final sach mat maano.',
    scenarioPrompt:
      'Vendor kehta hai "Normally iska charge ₹50,000 hai, par aapke liye ₹35,000." Anchoring se bachne ka smart tareeka kya hai?',
    options: [
      '₹15,000 bach gaye soch kar turant haan kar dena',
      '₹50,000 wale anchor ko ignore karke market ke 2-3 doosre quotes aur actual value check karna',
      '₹45,000 offer kar dena',
      'Bina soche mana kar dena',
    ],
    correctIndex: 1,
    explanation: 'High anchor ₹50,000 aapko ₹35,000 sasta dikhata hai; independent market value hi sahi scale hai.',
  },
];

const EXTRA_PSYCH_TOPICS: Array<Omit<PsychologyDayLesson, 'day'>> = [
  {
    topic: 'Body Language',
    title: 'Eye Contact Myth vs Reality',
    hinglishLesson:
      'Common myth hai ki jhooth bolne wale aankh churate hain. Asal mein, kai practiced liars zaroorat se zyada steady eye contact rakhte hain check karne ke liye ki aap unpar yakeen kar rahe ho ya nahi!',
    patrickJanePrinciple: 'Eye contact ke percentage se zyada blink rate change aur pupil/brow tension dekho.',
    clueNotProofReminder: 'Kam ya zyada eye contact cultural habit ya shyness bhi ho sakti hai — proof bilkul nahi.',
    scenarioPrompt: 'Agar koi insaan sawaal ke dauran aankhon mein ghoor kar bina blink kiye jawab de raha hai, toh iska kya matlab hai?',
    options: [
      'Wo 100% sach bol raha hai',
      'Ye sirf ek focus ya rehearsed behavior ka clue ho sakta hai — facts aur story consistency check karni hogi',
      'Wo pakka criminal hai',
      'Uski aankhon mein problem hai',
    ],
    correctIndex: 1,
    explanation: 'Eye contact kabhi bhi lie detector nahi hota; verbal consistency aur timeline logic zyada reliable hain.',
  },
  {
    topic: 'Biases',
    title: 'Fundamental Attribution Error',
    hinglishLesson:
      'Jab koi aur galti karta hai toh hum sochte hain "uska character hi kharab hai", par jab hum khud galti karte hain toh kehte hain "situation kharab thi." Is bias ko samajhna aapko better reader banata hai.',
    patrickJanePrinciple: 'Behavior ko hamesha situation ke pressure ke saath padho, sirf personality label mat lagao.',
    clueNotProofReminder: 'Behavior ka context dekhe bina kisi ke intention ka faisla mat sunao.',
    scenarioPrompt: 'Ek colleague ne aaj group chat mein bahut short aur dry reply diya. Balanced mentalist perspective kya hoga?',
    options: [
      'Wo arrogant aur rude insaan hai',
      'Ho sakta hai wo aaj kisi deadline ya personal stress mein ho — ek reply se personality judge nahi karunga',
      'Usse group se nikal dena chahiye',
      'Main bhi rude reply dunga',
    ],
    correctIndex: 1,
    explanation: 'Situational factors ko consider karne se judgment errors dramatically kam hote hain.',
  },
  {
    topic: 'Active Listening',
    title: 'Mirroring Last 2-3 Words',
    hinglishLesson:
      'Agar kisi ne kaha "Mujhe lagta hai team mein clarity kam hai", aur aap softly repeat karo "Clarity kam hai?", toh bina extra sawaal poochhe wo khud explain kar dega ki uska asli matlab kya hai.',
    patrickJanePrinciple: 'Mirroring ek soft spotlight hai — samne wala khud apni kahani aur clues khol deta hai.',
    clueNotProofReminder: 'Tone friendly aur curious rakho, interrogation jaisa nahi.',
    scenarioPrompt: 'Client kehta hai: "Humein ye design thoda risky lag raha hai." Best mirroring reply kya hoga?',
    options: [
      'Ye bilkul risky nahi hai, aap galat samajh rahe ho',
      'Thoda risky lag raha hai?',
      'Aapko kaunsa part pasand nahi aaya batao jaldi',
      'Hum change nahi kar sakte',
    ],
    correctIndex: 1,
    explanation: 'Calmly last words mirror karne se client bina pressure ke exact concern share karta hai.',
  },
  {
    topic: 'Persuasion',
    title: 'Autonomy & Choice Framing',
    hinglishLesson:
      'Jab logon ko lagta hai unhe force kiya ja raha hai, wo ulta react karte hain (Psychological Reactance). Unhe 2 clear options dene se cooperation badh jata hai.',
    patrickJanePrinciple: 'Logon ko apna decision khud choose karne ka ehsaas do, par options smartly frame karo.',
    clueNotProofReminder: 'Persuasion ka matlab manipulation nahi, clear mutual clarity hai.',
    scenarioPrompt: 'Team ko Saturday review par agree karwana hai. Kaunsa framing sabse effective hai?',
    options: [
      'Saturday 10 AM par sabko aana hi padega',
      'Kya hum Friday 5 PM par 20-min quick sync rakhein ya Saturday morning 10 AM aapke liye zyada easy rahega?',
      'Aap log kabhi serious nahi hote',
      'Main akele hi kar lunga',
    ],
    correctIndex: 1,
    explanation: 'Do constructive options dene se resistance kam hota hai aur ownership badhti hai.',
  },
  {
    topic: 'Emotions',
    title: 'Vocal Pitch & Pace Shifts',
    hinglishLesson:
      'Awaaz ki speed aur pitch body language se zyada honest hoti hai kyunki stress mein vocal cords tight ho jate hain. Kisi topic par achanak bahut tez bolna ya achanak ruk-ruk kar bolna cognitive load ka clue hai.',
    patrickJanePrinciple: 'Insaan ke shabd suno, par uski rhythm change par kaan rakho.',
    clueNotProofReminder: 'Cognitive load ka matlab nervous hona ya kisi difficult topic ko yaad karna bhi ho sakta hai — jhooth ka proof nahi.',
    scenarioPrompt: 'Interview mein candidate baaki sab smoothly bola, par pichli job chhodne ke sawaal par pace achanak slow aur hesitant ho gayi. Aap kya karoge?',
    options: [
      'Turant reject kar doge kyunki wo jhooth bol raha hai',
      'Polite aur open-ended sawaal se context samjhoge, ho sakta hai wo awkward ya emotional situation rahi ho',
      'Chillakar poochhoge sach batao',
      'Ignore karke kuch note nahi karoge',
    ],
    correctIndex: 1,
    explanation: 'Pause ya pace drop sensitive memory ka clue ho sakta hai; respectful probe sach aur context dono lata hai.',
  },
];

export function getPsychologyLessonForDay(day: number): PsychologyDayLesson {
  const safeDay = ((day - 1) % 30) + 1;
  if (safeDay <= PSYCHOLOGY_LESSONS.length) {
    return PSYCHOLOGY_LESSONS[safeDay - 1];
  }
  const extra = EXTRA_PSYCH_TOPICS[(safeDay - PSYCHOLOGY_LESSONS.length - 1) % EXTRA_PSYCH_TOPICS.length];
  return {
    ...extra,
    day: safeDay,
    title: `${extra.title} (Level ${Math.ceil(safeDay / 7)})`,
  };
}

export interface BaselineQuestion {
  id: string;
  skill: 'memory' | 'speed' | 'observation' | 'logic' | 'psychology';
  title: string;
  prompt: string;
  setupText?: string;
  options: string[];
  correctIndex: number;
  explanation: string;
}

export function getBaselineQuestions(isWeeklyRetest = false): BaselineQuestion[] {
  return [
    {
      id: `base_mem_${isWeeklyRetest ? 'r' : 'i'}`,
      skill: 'memory',
      title: 'Memory Chunking Check',
      setupText: isWeeklyRetest ? 'Code yaad rakho: 74 - KITE - 92 - AMBER' : 'Code yaad rakho: 48 - LOTUS - 63 - SILVER',
      prompt: isWeeklyRetest
        ? '10 second pehle dikhaye gaye sequence mein teesra (3rd) aur chautha (4th) item kya tha?'
        : '10 second pehle dikhaye gaye sequence mein teesra (3rd) aur chautha (4th) item kya tha?',
      options: isWeeklyRetest
        ? ['92 - AMBER', '74 - AMBER', '63 - AMBER', '92 - KITE']
        : ['63 - SILVER', '48 - SILVER', '63 - LOTUS', '36 - SILVER'],
      correctIndex: 0,
      explanation: 'Chunking se number aur vivid word pair ko ek visual image mein bandhna recall ko sharp banata hai.',
    },
    {
      id: `base_spd_${isWeeklyRetest ? 'r' : 'i'}`,
      skill: 'speed',
      title: 'Rapid Mental Math',
      prompt: isWeeklyRetest ? 'Tezi se calculate karo: (18 × 7) - 19 = ?' : 'Tezi se calculate karo: (16 × 6) - 14 = ?',
      options: isWeeklyRetest ? ['105', '107', '109', '117'] : ['80', '82', '84', '78'],
      correctIndex: 1,
      explanation: isWeeklyRetest ? '18×7 = 126, 126 - 19 = 107.' : '16×6 = 96, 96 - 14 = 82.',
    },
    {
      id: `base_obs_${isWeeklyRetest ? 'r' : 'i'}`,
      skill: 'observation',
      title: 'Scene Detail Recall',
      setupText: isWeeklyRetest
        ? 'Scene Note: "Ek hotel desk par 2 blue folders, ek brass bell, aur wall par 4:20 dikhati ghadi hai. Desk ke left corner par ek red umbrella tiki hai."'
        : 'Scene Note: "Ek library table par 3 green books, ek silver laptop, aur right side ek yellow coffee mug rakha hai. Wall clock par 9:15 baj rahe hain."',
      prompt: isWeeklyRetest
        ? 'Desk ke left corner par kya tika tha aur ghadi mein kitna time tha?'
        : 'Table par kitni green books thin aur mug kis color ka tha?',
      options: isWeeklyRetest
        ? ['Blue umbrella aur 4:20', 'Red umbrella aur 4:20', 'Red umbrella aur 2:40', 'Brass bell aur 4:20']
        : ['2 green books aur White mug', '3 green books aur Yellow mug', '3 blue books aur Yellow mug', '4 green books aur Red mug'],
      correctIndex: 1,
      explanation: 'Observation mein objects ki count, color aur exact position ko bina assumptions ke scan karna zaroori hai.',
    },
    {
      id: `base_log_${isWeeklyRetest ? 'r' : 'i'}`,
      skill: 'logic',
      title: 'Deduction Elimination',
      prompt: isWeeklyRetest
        ? 'Clues: A, B, C mein se ek ne file lock ki. A 4 PM se pehle office se ja chuka tha. Lock 4:15 PM par laga. B ke paas key hi nahi thi. Kisne lock kiya?'
        : 'Clues: Teeno boxes par galat labels hain ("Gold", "Silver", "Empty"). "Silver" label wale box se kholne par Gold nikla. "Empty" label wale box mein kya hoga?',
      options: isWeeklyRetest
        ? ['A', 'B', 'C', 'Bata nahi sakte']
        : ['Gold', 'Silver', 'Empty', 'Gold aur Silver dono'],
      correctIndex: isWeeklyRetest ? 2 : 1,
      explanation: isWeeklyRetest
        ? 'A ja chuka tha aur B ke paas key nahi thi, isliye C hi bacha.'
        : '"Empty" label wala box empty nahi ho sakta (sab labels galat hain) aur Gold pehle hi mil chuka hai — isliye usme Silver hoga.',
    },
    {
      id: `base_psy_${isWeeklyRetest ? 'r' : 'i'}`,
      skill: 'psychology',
      title: 'Human Psychology Calibration',
      prompt:
        'Aapke teammate ne ek sawaal par haath baandh liye aur aankhein neeche kar lein. Mentalist principle ke hisab se sahi conclusion kya hai?',
      options: [
        'Wo pakka jhooth bol raha hai',
        'Ye sirf ek stress/discomfort clue ho sakta hai — isse proof maan kar accuse nahi karna chahiye',
        'Wo job chhodne wala hai',
        'Body language 100% proof hoti hai',
      ],
      correctIndex: 1,
      explanation: 'Golden Rule: Body language hamesha sirf clues deti hai, proof kabhi nahi. Baseline aur context zaroor dekho.',
    },
  ];
}
