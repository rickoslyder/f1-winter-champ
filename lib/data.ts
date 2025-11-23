export interface Race {
  id: number;
  round: string;
  year: number;
  gp: string;
  track: string;
  theme: string;
  description: string;
  doc: {
    title: string;
    alt: string;
    desc: string;
  };
  lore: string;
  bingo: string[];
  results: {
    winner: string;
    firstDNF: string;
    dotd: string;
  };
  aiPrompts: string[];
}

export const races: Race[] = [
  {
    id: 1,
    round: "ROUND 01",
    year: 2011,
    gp: "Canadian Grand Prix",
    track: "Circuit Gilles Villeneuve",
    theme: "The Rain Masters",
    description:
      "The longest race in F1 history. 4 hours of chaos, rain, red flags, and a last-to-first challenge that defies logic.",
    doc: {
      title: "Legends of F1: Jenson Button",
      alt: "Race to Perfection: Triumph and Tragedy (Ep 4)",
      desc: "Understand the smooth driving style of Button before watching him navigate the chaos.",
    },
    lore: "This race holds the record for the most pit stops by a winner (6) and the longest duration. Watch for the 'Red Flag' period—F1TV usually cuts the 2-hour delay, but the tension remains.",
    bingo: [
      "Safety Car Deployed",
      "Red Flag",
      "Jenson Pits",
      "Vettel leads a lap",
      "Hamilton crash/contact",
      "Team Radio Complaint",
      "Overtake for Lead",
      "Mechanics sleeping/eating",
      "Bird/Animal on track",
    ],
    results: {
      winner: "Jenson Button",
      firstDNF: "Lewis Hamilton",
      dotd: "Jenson Button",
    },
    aiPrompts: [
      "Why was the race stopped for so long?",
      "How many pit stops did Button make?",
      "What happened between Hamilton and Webber?",
    ],
  },
  {
    id: 2,
    round: "ROUND 02",
    year: 2008,
    gp: "Brazilian Grand Prix",
    track: "Interlagos",
    theme: "The Title Decider",
    description:
      "The most dramatic championship finale in history until 2021. The title wasn't decided until the final corner of the final lap.",
    doc: {
      title: "Race to Perfection: Ep 2 'Deciders'",
      alt: "Legends of F1: Lewis Hamilton",
      desc: "Set the stage for the intense rivalry between Ferrari and McLaren.",
    },
    lore: "Timo Glock is the key name here. Keep an eye on the weather radar. The Ferrari garage celebration is an iconic moment of premature joy.",
    bingo: [
      "Massas Dad shown",
      "Rain starts falling",
      "'Is that Glock?!'",
      "Ferrari mechanic smashes something",
      "Hamilton P5 or lower",
      "Safety Car",
      "Tire gamble",
      "Massa wins race",
      "Confused Commentators",
    ],
    results: {
      winner: "Felipe Massa",
      firstDNF: "David Coulthard",
      dotd: "Felipe Massa",
    },
    aiPrompts: [
      "Explain the 'Is that Glock' moment",
      "Why did Ferrari think they won?",
      "Was Hamilton lucky or calculated?",
    ],
  },
  {
    id: 3,
    round: "ROUND 03",
    year: 2005,
    gp: "Japanese Grand Prix",
    track: "Suzuka",
    theme: "V10 Era Screamer",
    description:
      "A masterclass in overtaking. Kimi Räikkönen starts P17. Fernando Alonso pulls off the bravest move in history at 130R.",
    doc: {
      title: "Schumacher: The Making of a Legend",
      alt: "Legends of F1: Kimi Räikkönen",
      desc: "Witness the changing of the guard from Schumacher to the young Alonso/Kimi generation.",
    },
    lore: "Listen to the V10 engines. This was the era of refueling, meaning strategy was purely about sprint laps. The 130R corner is taken flat out—watch for Alonso there.",
    bingo: [
      "130R Overtake",
      "Kimi sets Fastest Lap",
      "Refueling Pit Stop",
      "V10 Engine Scream",
      "Schumacher Defending hard",
      "Alonso Overtake",
      "Fisichella Leads",
      "Trulli Train forming",
      "Ron Dennis looks stressed",
    ],
    results: {
      winner: "Kimi Räikkönen",
      firstDNF: "Juan Pablo Montoya",
      dotd: "Kimi Räikkönen",
    },
    aiPrompts: [
      "Why are the V10 engines so special?",
      "Explain the refueling rules of 2005",
      "How did Kimi win from P17?",
    ],
  },
  {
    id: 4,
    round: "ROUND 04",
    year: 2020,
    gp: "Italian Grand Prix",
    track: "Monza",
    theme: "Modern Miracle",
    description:
      "The race that broke the Mercedes dominance. A chaotic safety car and red flag sequence leads to a podium nobody predicted.",
    doc: {
      title: "Inside Story: How Gasly Shocked Monza",
      alt: "Note: Watch the doc AFTER the race!",
      desc: "This race is pure emotion. It explains why Pierre Gasly is a hero to the French fans.",
    },
    lore: "The 'Engine Mode' ban came into effect here. Hamilton enters the pit lane when it's closed—a critical mistake. Watch for the AlphaTauri mechanics' reaction.",
    bingo: [
      "Red Flag",
      "Hamilton Penalty",
      "Gasly screams on radio",
      "Sainz 'Smooth Operator'",
      "Stroll Podium",
      "Mercedes Pit Error",
      "Bottas stuck in traffic",
      "Ferrari Double DNF",
      "Tost looks happy",
    ],
    results: {
      winner: "Pierre Gasly",
      firstDNF: "Sebastian Vettel",
      dotd: "Pierre Gasly",
    },
    aiPrompts: [
      "Why did Hamilton get a penalty?",
      "What is the 'Engine Mode' ban?",
      "Why is this race so important for Gasly?",
    ],
  },
  {
    id: 5,
    round: "ROUND 05",
    year: 2021,
    gp: "Abu Dhabi Grand Prix",
    track: "Yas Marina",
    theme: "The Finale",
    description:
      "The controversy that changed F1 forever. Hamilton vs. Verstappen, equal points, one race to go.",
    doc: {
      title: "Beyond All Limits: Hamilton vs Verstappen",
      alt: "F1TV 'Season Review 2021'",
      desc: "Relive the toxicity and intensity of the 2021 season battle.",
    },
    lore: "Pay attention to Michael Masi (Race Director). The phrase 'No Michael no!' became a meme. The Safety Car restart procedure is the controversy.",
    bingo: [
      "Toto Wolff smashes headphones",
      "Max Overtake",
      "Checo Defence Minister",
      "Michael Masi Radio",
      "'No Michael No!'",
      "Safety Car",
      "Latifi Crash",
      "Christian Horner foot tap",
      "Fireworks at finish",
    ],
    results: {
      winner: "Max Verstappen",
      firstDNF: "Kimi Räikkönen",
      dotd: "Kimi Räikkönen",
    },
    aiPrompts: [
      "Explain the Safety Car controversy simply",
      "Who was the Race Director?",
      "What did 'No Michael No' mean?",
    ],
  },
];


