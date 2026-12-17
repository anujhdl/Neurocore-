import type { ObservationScene } from '../types/neurocore';

const PHOTO_CAFE = '/src/assets/images/scene_cafe_observation_1797490165874.jpg';
const PHOTO_STUDY = '/src/assets/images/scene_study_desk_1797490167692.jpg';
const PHOTO_TRAIN = '/src/assets/images/scene_train_station_1797490163937.jpg';
const PHOTO_OFFICE = '/src/assets/images/scene_office_meeting_1797490167177.jpg';

const BASE_OBSERVATION_SCENES: ObservationScene[] = [
  {
    day: 1,
    title: 'Rainy Street Cafe Table',
    settingDescription: 'A wooden cafe table beside a rain-streaked window.',
    hinglishBrief: '30 second tak table aur khidki ke bahar ki har cheez scan karo: rang, position, aur text.',
    imageUrl: PHOTO_CAFE,
    questions: [
      {
        id: 'obs_1_1',
        prompt: 'Khuli hui notebook ka cover kis rang ka tha?',
        options: ['Navy Blue', 'Red', 'Forest Green', 'Black'],
        correctIndex: 1,
        explanation: 'Table ke center mein khuli hui notebook ka cover Red color ka hai.',
      },
      {
        id: 'obs_1_2',
        prompt: 'Notebook ke upar kaunsi cheez diagonally rakhi thi?',
        options: ['Silver Pencil', 'Brass Fountain Pen', 'Reading Glasses', 'Pocket Watch'],
        correctIndex: 1,
        explanation: 'Khuli notebook ke pages par ek brass/gold fountain pen diagonally rakha tha.',
      },
      {
        id: 'obs_1_3',
        prompt: 'Espresso cup ke saucer par chamach (spoon) kis side rakhi thi?',
        options: ['Left side', 'Right side', 'Cup ke peeche', 'Koi chamach nahi thi'],
        correctIndex: 1,
        explanation: 'White saucer ke right side par silver spoon rakhi thi.',
      },
      {
        id: 'obs_1_4',
        prompt: 'Newspaper par kaunse akhbar ka naam likha tha?',
        options: ['The Guardian', 'Daily Telegraph', 'The Times', 'Morning Post'],
        correctIndex: 2,
        explanation: 'Right side par rakhe folded newspaper ka masthead "THE TIMES" tha.',
      },
    ],
  },
  {
    day: 2,
    title: 'Detective Study Desk',
    settingDescription: 'A dark oak study desk under a green banker lamp.',
    hinglishBrief: '30 second mein books, clock time, compass aur desk ke right side ki cheezein notice karo.',
    imageUrl: PHOTO_STUDY,
    questions: [
      {
        id: 'obs_2_1',
        prompt: 'Desk ke left side par kitni blue hardcover books rakhi thin?',
        options: ['2', '3', '4', '5'],
        correctIndex: 1,
        explanation: 'Left corner mein exactly 3 blue books ka stack rakha tha.',
      },
      {
        id: 'obs_2_2',
        prompt: 'Wall clock mein kitna time baj raha tha?',
        options: ['8:15', '10:10', '3:45', '12:20'],
        correctIndex: 1,
        explanation: 'Upar right wall par octagonal ghadi mein 10:10 baj rahe the.',
      },
      {
        id: 'obs_2_3',
        prompt: 'Desk ke right side chhote metal tray par kya rakha tha?',
        options: ['Gold Ring', 'Pocket Watch', 'Vintage Brass Key', 'Magnifying Glass'],
        correctIndex: 2,
        explanation: 'Teacup ke neeche metal tray par ek vintage brass skeleton key rakhi thi.',
      },
      {
        id: 'obs_2_4',
        prompt: 'Desk lamp ke shade ka color kya tha?',
        options: ['Amber', 'Green', 'White', 'Brass'],
        correctIndex: 1,
        explanation: 'Left-center mein classical green glass banker lamp jal raha tha.',
      },
    ],
  },
  {
    day: 3,
    title: 'Evening Train Platform Bench',
    settingDescription: 'A quiet wooden platform bench under station lights.',
    hinglishBrief: 'Bench par rakhe har item ka left-to-right order aur clock face notice karo.',
    imageUrl: PHOTO_TRAIN,
    questions: [
      {
        id: 'obs_3_1',
        prompt: 'Brown leather suitcase par laga luggage tag kis rang ka tha?',
        options: ['White', 'Bright Yellow', 'Red', 'Blue'],
        correctIndex: 1,
        explanation: 'Suitcase ke handle se ek bright yellow luggage tag latka tha.',
      },
      {
        id: 'obs_3_2',
        prompt: 'Bench par suitcase ke bilkul left mein kya rakha tha?',
        options: ['Red Scarf', 'Stainless Steel Thermos', 'Black Umbrella', 'Newspaper'],
        correctIndex: 1,
        explanation: 'Left armrest ke paas ek steel thermos rakha tha.',
      },
      {
        id: 'obs_3_3',
        prompt: 'Suitcase aur black umbrella ke beech kya rakha tha?',
        options: ['Brown Hat', 'Red Wool Scarf', 'Green Bag', 'Notebook'],
        correctIndex: 1,
        explanation: 'Bench ke right-center mein ek red wool scarf draped tha.',
      },
      {
        id: 'obs_3_4',
        prompt: 'Station clock ke center mein kaunse 3 letters likhe the?',
        options: ['LMS', 'GWR', 'LNER', 'BTR'],
        correctIndex: 1,
        explanation: 'Roman numeral station clock par "GWR" likha tha.',
      },
    ],
  },
  {
    day: 4,
    title: 'Pre-Meeting Conference Room',
    settingDescription: 'A minimalist oak conference table before a briefing.',
    hinglishBrief: '30 second mein chairs ki ginti, table items aur whiteboard details scan karo.',
    imageUrl: PHOTO_OFFICE,
    questions: [
      {
        id: 'obs_4_1',
        prompt: 'Conference table ke aas-paas total kitni chairs thin?',
        options: ['2', '4', '6', '8'],
        correctIndex: 1,
        explanation: 'Table ke dono taraf 2-2 mila kar total 4 black ergonomic chairs thin.',
      },
      {
        id: 'obs_4_2',
        prompt: 'Glass water pitcher ke saath kitne glasses rakhe the?',
        options: ['1', '2', '3', '4'],
        correctIndex: 1,
        explanation: 'Pitcher ke paas coasters par 2 empty glass tumblers rakhe the.',
      },
      {
        id: 'obs_4_3',
        prompt: 'Silver laptop open tha ya closed?',
        options: ['Open with graph', 'Open blank screen', 'Closed', 'Table par laptop nahi tha'],
        correctIndex: 2,
        explanation: 'Front right par rakha silver laptop band (closed) tha.',
      },
      {
        id: 'obs_4_4',
        prompt: 'Table ke left-center mein folder kis color ka tha?',
        options: ['Black', 'Navy Blue', 'Burgundy', 'Gray'],
        correctIndex: 1,
        explanation: 'Table ke left side ek navy blue folder rakha tha.',
      },
    ],
  },
  {
    day: 5,
    title: 'Hotel Lobby Check-In Desk',
    settingDescription: 'Visual blueprint of a boutique hotel reception.',
    hinglishBrief: 'Lobby ke wall clock, luggage, key count aur lamp color ko dhyan se dekho.',
    svgScene: {
      roomName: 'Grand Meridian Lobby',
      wallColor: '#131A26',
      floorColor: '#0B1018',
      windowTime: 'night',
      elements: [
        { kind: 'clock', x: 50, y: 20, color: '#E2E8F0', hour: 9, minute: 15, label: '9:15' },
        { kind: 'sign', x: 22, y: 22, color: '#22D3EE', label: 'CHECK-IN 24H' },
        { kind: 'plant', x: 84, y: 66, color: '#10B981', label: 'Palm' },
        { kind: 'table', x: 50, y: 72, color: '#334155', label: 'Reception' },
        { kind: 'lamp', x: 34, y: 53, color: '#F59E0B', label: 'Amber Lamp' },
        { kind: 'laptop', x: 52, y: 55, color: '#94A3B8', label: 'Terminal' },
        { kind: 'key', x: 66, y: 57, color: '#FBBF24', count: 3, label: '3 Room Keys' },
        { kind: 'bag', x: 18, y: 75, color: '#B45309', label: 'Brown Bag' },
      ],
    },
    questions: [
      {
        id: 'obs_5_1',
        prompt: 'Reception desk par kitni golden room keys rakhi thin?',
        options: ['1', '2', '3', '5'],
        correctIndex: 2,
        explanation: 'Desk ke right side par exactly 3 room keys rakhi thin.',
      },
      {
        id: 'obs_5_2',
        prompt: 'Wall clock par kitna time dikh raha tha?',
        options: ['9:15', '10:30', '6:45', '8:00'],
        correctIndex: 0,
        explanation: 'Center wall clock par 9:15 baj rahe the.',
      },
      {
        id: 'obs_5_3',
        prompt: 'Desk ke left side floor par kis rang ka bag rakha tha?',
        options: ['Black', 'Brown', 'Red', 'Blue'],
        correctIndex: 1,
        explanation: 'Left side floor par ek brown luggage bag rakha tha.',
      },
      {
        id: 'obs_5_4',
        prompt: 'Lobby ke right corner mein kya tha?',
        options: ['Umbrella Stand', 'Green Potted Plant', 'Sofa Chair', 'Water Dispenser'],
        correctIndex: 1,
        explanation: 'Right corner mein ek green potted plant rakha tha.',
      },
    ],
  },
  {
    day: 6,
    title: 'Forensic Evidence Room',
    settingDescription: 'Evidence inspection table inside an investigator office.',
    hinglishBrief: 'Har folder, camera/clock, bottle aur key ki location aur count note karo.',
    svgScene: {
      roomName: 'Case Archive Desk',
      wallColor: '#111827',
      floorColor: '#090D14',
      windowTime: 'dusk',
      elements: [
        { kind: 'sign', x: 50, y: 18, color: '#F43F5E', label: 'CASE #408' },
        { kind: 'clock', x: 80, y: 24, color: '#CBD5E1', hour: 4, minute: 30 },
        { kind: 'table', x: 50, y: 74, color: '#3F2E21' },
        { kind: 'folder', x: 28, y: 56, color: '#EF4444', count: 2, label: 'Red Folders' },
        { kind: 'mug', x: 46, y: 56, color: '#E2E8F0', label: 'Coffee' },
        { kind: 'bottle', x: 60, y: 54, color: '#06B6D4', label: 'Sample Vial' },
        { kind: 'book', x: 74, y: 56, color: '#3B82F6', count: 2, label: 'Logbooks' },
        { kind: 'chair', x: 22, y: 76, color: '#475569' },
      ],
    },
    questions: [
      {
        id: 'obs_6_1',
        prompt: 'Wall board par kaunsa Case number likha tha?',
        options: ['CASE #104', 'CASE #408', 'CASE #804', 'CASE #212'],
        correctIndex: 1,
        explanation: 'Top center sign par "CASE #408" likha tha.',
      },
      {
        id: 'obs_6_2',
        prompt: 'Table ke left par kitne Red Folders rakhe the?',
        options: ['1', '2', '3', '4'],
        correctIndex: 1,
        explanation: 'Left side par 2 red folders stack mein rakhe the.',
      },
      {
        id: 'obs_6_3',
        prompt: 'Sample vial/bottle kis rang ki thi?',
        options: ['Green', 'Amber', 'Cyan Blue', 'Purple'],
        correctIndex: 2,
        explanation: 'Mug ke right side ek cyan-blue sample bottle rakhi thi.',
      },
      {
        id: 'obs_6_4',
        prompt: 'Wall clock mein kitna time tha?',
        options: ['4:30', '2:15', '7:45', '11:00'],
        correctIndex: 0,
        explanation: 'Top right clock mein 4:30 dikh raha tha.',
      },
    ],
  },
  {
    day: 7,
    title: 'Quiet Library Corner',
    settingDescription: 'Late afternoon study bay with books and personal items.',
    hinglishBrief: '30 second mein books, umbrella, phone aur lamp ki positions yaad rakho.',
    svgScene: {
      roomName: 'Reading Bay 3',
      wallColor: '#141B29',
      floorColor: '#0A0F17',
      windowTime: 'day',
      elements: [
        { kind: 'frame', x: 24, y: 26, color: '#94A3B8', label: 'Map Print' },
        { kind: 'clock', x: 76, y: 22, color: '#F8FAFC', hour: 2, minute: 45 },
        { kind: 'table', x: 50, y: 74, color: '#475569' },
        { kind: 'book', x: 30, y: 56, color: '#10B981', count: 4, label: '4 Green Books' },
        { kind: 'lamp', x: 48, y: 52, color: '#22D3EE', label: 'Desk Lamp' },
        { kind: 'phone', x: 63, y: 58, color: '#F43F5E', label: 'Red Case Phone' },
        { kind: 'umbrella', x: 82, y: 68, color: '#F59E0B', label: 'Yellow Umbrella' },
      ],
    },
    questions: [
      {
        id: 'obs_7_1',
        prompt: 'Table ke left par kitni Green books thin?',
        options: ['2', '3', '4', '5'],
        correctIndex: 2,
        explanation: 'Left side par 4 green books ka stack tha.',
      },
      {
        id: 'obs_7_2',
        prompt: 'Right corner mein rakhi umbrella kis color ki thi?',
        options: ['Black', 'Yellow/Amber', 'Blue', 'Red'],
        correctIndex: 1,
        explanation: 'Right side par ek yellow/amber umbrella rakhi thi.',
      },
      {
        id: 'obs_7_3',
        prompt: 'Phone cover ka color kya tha?',
        options: ['Red', 'Black', 'Silver', 'Green'],
        correctIndex: 0,
        explanation: 'Table par right-center mein red case wala phone rakha tha.',
      },
      {
        id: 'obs_7_4',
        prompt: 'Wall clock par kitna time tha?',
        options: ['1:15', '2:45', '5:30', '9:00'],
        correctIndex: 1,
        explanation: 'Wall clock 2:45 dikha rahi thi.',
      },
    ],
  },
];

const EXTRA_SVG_SCENES: Omit<ObservationScene, 'day'>[] = [
  {
    title: 'Airport Gate Lounge',
    settingDescription: 'Boarding gate seating and security tray counter.',
    hinglishBrief: 'Gate number, clock, luggage count aur bottle color scan karo.',
    svgScene: {
      roomName: 'Gate B12 Lounge',
      wallColor: '#0F172A',
      floorColor: '#090D16',
      windowTime: 'night',
      elements: [
        { kind: 'sign', x: 28, y: 20, color: '#22D3EE', label: 'GATE B12' },
        { kind: 'clock', x: 74, y: 22, color: '#E2E8F0', hour: 6, minute: 20 },
        { kind: 'chair', x: 28, y: 72, color: '#334155' },
        { kind: 'chair', x: 48, y: 72, color: '#334155' },
        { kind: 'bag', x: 66, y: 72, color: '#EF4444', label: 'Red Cabin Bag' },
        { kind: 'bottle', x: 48, y: 58, color: '#10B981', label: 'Green Flask' },
        { kind: 'laptop', x: 28, y: 58, color: '#CBD5E1' },
      ],
    },
    questions: [
      {
        id: 'obs_g_1',
        prompt: 'Sign board par kaunsa Gate likha tha?',
        options: ['GATE A4', 'GATE B12', 'GATE C9', 'GATE B21'],
        correctIndex: 1,
        explanation: 'Top left sign par "GATE B12" likha tha.',
      },
      {
        id: 'obs_g_2',
        prompt: 'Cabin bag kis color ka tha?',
        options: ['Blue', 'Black', 'Red', 'Yellow'],
        correctIndex: 2,
        explanation: 'Right side par ek Red cabin bag rakha tha.',
      },
      {
        id: 'obs_g_3',
        prompt: 'Lounge mein kitni chairs dikh rahi thin?',
        options: ['1', '2', '3', '4'],
        correctIndex: 1,
        explanation: 'Do chairs (left aur center) lagi hui thin.',
      },
      {
        id: 'obs_g_4',
        prompt: 'Clock mein kitna time tha?',
        options: ['6:20', '3:10', '9:45', '11:30'],
        correctIndex: 0,
        explanation: 'Wall clock par 6:20 baj rahe the.',
      },
    ],
  },
  {
    title: 'Pharmacy Inspection Counter',
    settingDescription: 'Medical store pickup counter with labeled jars and clock.',
    hinglishBrief: 'Bottles, folder color, plant aur counter sign notice karo.',
    svgScene: {
      roomName: 'MedLab Counter',
      wallColor: '#121B24',
      floorColor: '#0A0E14',
      windowTime: 'day',
      elements: [
        { kind: 'sign', x: 50, y: 18, color: '#10B981', label: 'RX PICKUP' },
        { kind: 'clock', x: 20, y: 22, color: '#F1F5F9', hour: 11, minute: 0 },
        { kind: 'table', x: 50, y: 74, color: '#475569' },
        { kind: 'bottle', x: 30, y: 55, color: '#F59E0B', count: 3, label: '3 Amber Jars' },
        { kind: 'folder', x: 52, y: 57, color: '#3B82F6', label: 'Blue File' },
        { kind: 'plant', x: 76, y: 55, color: '#22C55E' },
        { kind: 'key', x: 64, y: 58, color: '#E2E8F0' },
      ],
    },
    questions: [
      {
        id: 'obs_p_1',
        prompt: 'Counter par kitne Amber jars rakhe the?',
        options: ['2', '3', '4', '5'],
        correctIndex: 1,
        explanation: 'Left side par 3 amber bottles/jars rakhe the.',
      },
      {
        id: 'obs_p_2',
        prompt: 'Sign board par kya likha tha?',
        options: ['EMERGENCY', 'RX PICKUP', 'LAB REPORT', 'PHARMACY 2'],
        correctIndex: 1,
        explanation: 'Center board par "RX PICKUP" likha tha.',
      },
      {
        id: 'obs_p_3',
        prompt: 'Clock mein kitna time tha?',
        options: ['11:00', '1:30', '4:15', '8:45'],
        correctIndex: 0,
        explanation: 'Top left clock par 11:00 baje the.',
      },
      {
        id: 'obs_p_4',
        prompt: 'Counter par rakhi file kis rang ki thi?',
        options: ['Red', 'Yellow', 'Blue', 'Black'],
        correctIndex: 2,
        explanation: 'Center mein ek blue file rakhi thi.',
      },
    ],
  },
  {
    title: 'Private Investigator Car Trunk & Bench',
    settingDescription: 'Late night stakeout bench with gear.',
    hinglishBrief: 'Har equipment ka color, position aur time yaad rakho.',
    svgScene: {
      roomName: 'Stakeout Bay',
      wallColor: '#0D131F',
      floorColor: '#070A11',
      windowTime: 'night',
      elements: [
        { kind: 'clock', x: 50, y: 20, color: '#E2E8F0', hour: 12, minute: 35 },
        { kind: 'table', x: 50, y: 74, color: '#1E293B' },
        { kind: 'mug', x: 26, y: 56, color: '#F59E0B', label: 'Amber Mug' },
        { kind: 'phone', x: 40, y: 58, color: '#22D3EE' },
        { kind: 'bag', x: 58, y: 56, color: '#334155', label: 'Black Kit' },
        { kind: 'umbrella', x: 78, y: 68, color: '#EF4444' },
        { kind: 'frame', x: 22, y: 28, color: '#64748B' },
      ],
    },
    questions: [
      {
        id: 'obs_s_1',
        prompt: 'Table ke paas rakhi umbrella kis color ki thi?',
        options: ['Black', 'Red', 'Blue', 'Yellow'],
        correctIndex: 1,
        explanation: 'Right side par ek Red umbrella khadi thi.',
      },
      {
        id: 'obs_s_2',
        prompt: 'Coffee mug kis rang ka tha?',
        options: ['White', 'Amber/Yellow', 'Blue', 'Black'],
        correctIndex: 1,
        explanation: 'Left side par Amber/Yellow coffee mug rakha tha.',
      },
      {
        id: 'obs_s_3',
        prompt: 'Clock mein kitna time dikh raha tha?',
        options: ['12:35', '3:20', '9:10', '6:50'],
        correctIndex: 0,
        explanation: 'Center clock 12:35 dikha rahi thi.',
      },
      {
        id: 'obs_s_4',
        prompt: 'Wall par left side kya laga tha?',
        options: ['Notice Sign', 'Framed Picture', 'Bookshelf', 'Lamp'],
        correctIndex: 1,
        explanation: 'Top left wall par ek framed picture lagi thi.',
      },
    ],
  },
];

export function getObservationSceneForDay(day: number): ObservationScene {
  const safeDay = ((day - 1) % 30) + 1;
  if (safeDay <= BASE_OBSERVATION_SCENES.length) {
    return BASE_OBSERVATION_SCENES[safeDay - 1];
  }

  // Alternate high-res photo scenes (with extra detail questions on later cycles) and SVG scenes
  if (safeDay % 4 === 1) {
    return {
      ...BASE_OBSERVATION_SCENES[0],
      day: safeDay,
      title: `Cafe Table — Deep Scan (Day ${safeDay})`,
      questions: [
        {
          id: `obs_${safeDay}_1`,
          prompt: 'Khidki ke bahar sadak par kaunsi public transport dikh rahi thi?',
          options: ['Yellow Taxi', 'Red & White Tram', 'Green Bus', 'Train'],
          correctIndex: 1,
          explanation: 'Rainy window ke bahar sadak par red aur white color ki tram chal rahi thi.',
        },
        {
          id: `obs_${safeDay}_2`,
          prompt: 'Table par eyeglasses ka frame kis color ka tha?',
          options: ['Gold', 'Tortoise Brown', 'Black', 'Silver'],
          correctIndex: 2,
          explanation: 'Notebook ke aage black-rimmed round eyeglasses rakhi thin.',
        },
        {
          id: `obs_${safeDay}_3`,
          prompt: 'Pocket watch ke saath kya attach tha?',
          options: ['Leather Strap', 'Silver Metal Chain', 'Red Ribbon', 'Kuch nahi'],
          correctIndex: 1,
          explanation: 'Pocket watch ke right side par ek silver metal chain coiled thi.',
        },
        {
          id: `obs_${safeDay}_4`,
          prompt: 'Espresso cup ka handle kis direction mein tha?',
          options: ['Left side', 'Right side', 'Saamne', 'Handle nahi tha'],
          correctIndex: 0,
          explanation: 'White porcelain cup ka handle left side ki taraf tha.',
        },
      ],
    };
  }
  if (safeDay % 4 === 2) {
    return {
      ...BASE_OBSERVATION_SCENES[1],
      day: safeDay,
      title: `Study Desk — Deep Scan (Day ${safeDay})`,
      questions: [
        {
          id: `obs_${safeDay}_1`,
          prompt: 'Desk ke left par sabse upar rakhi blue book ka title kya tha?',
          options: ['Crime & Method', 'The Cold Case', "Manhunter's Log", 'Evidence Ledger'],
          correctIndex: 2,
          explanation: 'Sabse upar wali book par "MANHUNTER\'S LOG" likha tha.',
        },
        {
          id: `obs_${safeDay}_2`,
          prompt: 'Open leather ledger ke peeche chhoti si glass bottle mein kya rakha tha?',
          options: ['Inkwell', 'Perfume', 'Water', 'Sand'],
          correctIndex: 0,
          explanation: 'Ledger aur green lamp ke beech ek square glass inkwell rakha tha.',
        },
        {
          id: `obs_${safeDay}_3`,
          prompt: 'Teacup aur ledger ke beech kaunsa navigation tool khula rakha tha?',
          options: ['Pocket Watch', 'Brass Compass', 'Stopwatch', 'Thermometer'],
          correctIndex: 1,
          explanation: 'Notepad ke paas ek brass pocket compass khula rakha tha.',
        },
        {
          id: `obs_${safeDay}_4`,
          prompt: 'Metal tray par key ke saath kya bandha tha?',
          options: ['Red Thread', 'Oval Metal Tag', 'Paper Note', 'Kuch nahi'],
          correctIndex: 1,
          explanation: 'Brass key ke ring mein ek chhota oval metal tag attach tha.',
        },
      ],
    };
  }

  const extra = EXTRA_SVG_SCENES[(safeDay - 1) % EXTRA_SVG_SCENES.length];
  return {
    ...extra,
    day: safeDay,
    questions: extra.questions.map((q, idx) => ({ ...q, id: `obs_${safeDay}_${idx + 1}` })),
  };
}
