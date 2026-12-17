import type { Beat, CharSpec, Chapter, Shot } from "../../engine/types";

const SK = { a: "#FFF1E0", b: "#F4D3B0", c: "#D9A47A", d: "#B57C52" };

const mk =
  (base: Partial<CharSpec>) =>
  (o: Partial<CharSpec> & { x: number }): CharSpec => ({
    skin: SK.a,
    body: "#4C8BF5",
    mood: "neutral",
    pose: "down",
    ...base,
    ...o,
  });

const everyman = mk({ skin: SK.a, body: "#FF7F50", hair: "tuft", hairColor: "#4A2C1A" });
const silver = mk({ skin: SK.b, body: "#2E8B7A", hair: "short", hairColor: "#B8BEC6", acc: ["glasses", "coat"] });
const fry = mk({ skin: SK.a, body: "#7B4FBF", hair: "short", hairColor: "#7A4A2A", acc: ["robe"] });
const fryOffice = mk({ skin: SK.a, body: "#4C8BF5", hair: "short", hairColor: "#7A4A2A", acc: ["tie"] });
const cowork = mk({ skin: SK.c, body: "#E07A5F", hair: "curly", hairColor: "#222222" });
const cowork2 = mk({ skin: SK.a, body: "#3FA796", hair: "bun", hairColor: "#8A4B2A" });
const percy = mk({ skin: SK.b, body: "#3D5A80", hair: "short", hairColor: "#555555", acc: ["mustache"] });
const crum = mk({ skin: SK.d, body: "#F5F5F5", hat: "chef", acc: ["mustache"], hairColor: "#222222" });
const rich = mk({ skin: SK.a, body: "#8E44AD", hat: "tophat", acc: ["mustache"], hairColor: "#555555" });
const george = mk({ skin: SK.a, body: "#6B8E23", hat: "cap", hatColor: "#8B5A2B", acc: ["beard"], hairColor: "#6B4A2B" });
const fleming = mk({ skin: SK.a, body: "#2F80ED", hair: "short", hairColor: "#D9D9D9", acc: ["bowtie", "glasses", "coat"] });
const florey = mk({ skin: SK.b, body: "#34495E", hair: "short", hairColor: "#3B2A1A", acc: ["glasses", "coat"] });
const frank = mk({ skin: SK.a, body: "#F39C12", hat: "beanie", hatColor: "#E74C3C", scale: 0.74 });
const mom = mk({ skin: SK.b, body: "#E84393", hair: "long", hairColor: "#3B2A1A" });

const B = (id: string, shot: Shot, s?: boolean): Beat => ({ id, shot, s });

// ------------------------------------------------------------------ intro / outro
export const INTRO: Beat[] = [
  B("i1", {
    bg: "sunburst",
    sfx: "pop",
    chars: [everyman({ x: 36, mood: "shock", pose: "head" })],
    props: [{ name: "trash", x: 68, y: 66, size: 0.24, delay: 0.4 }],
    callouts: [{ kind: "burst", x: 66, y: 26, text: "MISTAKE!", color: "#FF4D4D", delay: 0.5 }],
  }),
  B("i2", {
    bg: "kitchen",
    chars: [everyman({ x: 22, mood: "excited", pose: "point" })],
    props: [
      { name: "postit", x: 40, y: 34, size: 0.15, delay: 0.3, float: true },
      { name: "microwave", x: 54, y: 34, size: 0.17, delay: 0.6, float: true },
      { name: "chip", x: 68, y: 34, size: 0.15, delay: 0.9, float: true },
      { name: "velcro", x: 47, y: 56, size: 0.15, delay: 1.2, float: true },
      { name: "petri", x: 61, y: 56, size: 0.15, delay: 1.5, float: true },
      { name: "popsicle", x: 75, y: 56, size: 0.15, delay: 1.8, float: true },
    ],
    callouts: [{ kind: "badge", x: 58, y: 13, text: "6 HAPPY ACCIDENTS", color: "#FF8A3D", delay: 0.2 }],
  }),
  B("i3", {
    bg: "hall",
    chars: [everyman({ x: 27, mood: "think", pose: "think" })],
    callouts: [
      { kind: "badge", x: 62, y: 22, text: "THE ACCIDENT ≠ THE INVENTION", color: "#E74C3C", size: 1.1, delay: 0.5 },
      { kind: "badge", x: 62, y: 42, text: "IT'S JUST THE FIRST 5 MINUTES", color: "#2F80ED", size: 1.1, delay: 2.2 },
      { kind: "bubble", x: 77, y: 64, icon: "clock", delay: 3.6 },
    ],
  }),
  B("i4", {
    bg: "kitchen",
    sfx: "ding",
    chars: [everyman({ x: 36, mood: "happy", pose: "hold", holding: "chip" })],
    props: [{ name: "glue", x: 68, y: 64, size: 0.24, delay: 0.8, rot: 10 }],
    callouts: [{ kind: "badge", x: 68, y: 30, text: "#1: THE USELESS GLUE", color: "#FFD43B", textColor: "#222", delay: 1 }],
  }),
];

export const OUTRO: Beat[] = [
  B("o1", {
    bg: "hall",
    chars: [everyman({ x: 22, mood: "happy", pose: "point" })],
    props: [
      { name: "postit", x: 44, y: 40, size: 0.14, delay: 0.5, float: true },
      { name: "candy", x: 58, y: 40, size: 0.14, delay: 1.2, float: true },
      { name: "chip", x: 72, y: 40, size: 0.14, delay: 2.2, float: true },
      { name: "burr", x: 44, y: 62, size: 0.14, delay: 3.5, float: true },
      { name: "petri", x: 58, y: 62, size: 0.14, delay: 4.8, float: true },
      { name: "soda", x: 72, y: 62, size: 0.14, delay: 6.0, float: true },
    ],
  }),
  B("o2", {
    bg: "sunburst",
    chars: [everyman({ x: 32, mood: "think", pose: "think" })],
    props: [{ name: "trash", x: 68, y: 66, size: 0.24 }],
    callouts: [
      { kind: "xmark", x: 68, y: 38, delay: 1.0 },
      { kind: "bubble", x: 22, y: 26, icon: "bulb", delay: 5.0 },
      { kind: "badge", x: 64, y: 16, text: "WHAT IF…?", color: "#2F80ED", delay: 6.5 },
    ],
  }),
  B("o3", {
    bg: "dusk",
    chars: [everyman({ x: 40, mood: "smug", pose: "point" })],
    props: [{ name: "clock", x: 70, y: 42, size: 0.22, float: true }],
    callouts: [{ kind: "badge", x: 70, y: 22, text: "LOOK CLOSER", color: "#2FB36D", delay: 1.2 }],
  }),
  B("o4", {
    bg: "sky",
    sfx: "sparkle",
    chars: [everyman({ x: 30, mood: "excited", pose: "wave" })],
    props: [{ name: "heart", x: 66, y: 44, size: 0.2, float: true }],
    callouts: [
      { kind: "badge", x: 66, y: 20, text: "SUBSCRIBE", color: "#E74C3C", size: 1.3, delay: 1.5 },
      { kind: "badge", x: 66, y: 68, text: "GLARYS STORYTELLING", color: "#2F80ED", delay: 2.4 },
    ],
  }),
];

export const CTA: Beat = B("cta", {
  bg: "sunburst",
  sfx: "sparkle",
  chars: [everyman({ x: 56, mood: "excited", pose: "wave" })],
  callouts: [
    { kind: "badge", x: 50, y: 16, text: "GLARYS STORYTELLING", color: "#2F80ED", size: 0.82, delay: 0.4 },
  ],
});

// ------------------------------------------------------------------ chapters
const ch1: Chapter = {
  n: 1,
  title: "The Glue That Failed",
  label: "POST-IT NOTES",
  year: "1968",
  color: "#FFD43B",
  hook: B("c1_h", {
    bg: "sunburst",
    cam: "punch",
    sfx: "pop",
    chars: [silver({ x: 38, mood: "sad", pose: "shrug" })],
    props: [{ name: "glue", x: 68, y: 66, size: 0.22, rot: 12, delay: 0.4 }],
    callouts: [{ kind: "counter", x: 70, y: 26, from: 0, to: 5, suffix: " YEARS", color: "#FF4D4D", delay: 0.6 }],
  }),
  beats: [
    B(
      "c1_1",
      {
        bg: "lab",
        chars: [silver({ x: 34, mood: "happy", pose: "hold", holding: "flask" })],
        callouts: [
          { kind: "year", x: 70, y: 24, text: "1968" },
          { kind: "badge", x: 70, y: 40, text: "3M LAB", color: "#2F80ED", delay: 0.9 },
        ],
      },
      false
    ),
    B("c1_2", {
      bg: "lab",
      cam: "out",
      chars: [silver({ x: 36, mood: "sad", pose: "shrug" })],
      props: [
        { name: "glue", x: 64, y: 66, size: 0.2, delay: 0.3 },
        { name: "paper", x: 78, y: 70, size: 0.18, rot: -20, delay: 0.5 },
      ],
      callouts: [
        { kind: "badge", x: 66, y: 22, text: "TOO WEAK!", color: "#E74C3C", delay: 0.6 },
        { kind: "xmark", x: 66, y: 40, delay: 1.4 },
      ],
    }),
    B(
      "c1_3",
      {
        bg: "lab",
        chars: [silver({ x: 28, mood: "excited", pose: "up" })],
        props: [
          { name: "postit", x: 52, y: 52, size: 0.17, delay: 0.6, float: true },
          { name: "postit", x: 66, y: 52, size: 0.17, delay: 2.2, float: true, rot: 8 },
          { name: "postit", x: 80, y: 52, size: 0.17, delay: 4.0, float: true, rot: -8 },
        ],
        callouts: [
          { kind: "badge", x: 52, y: 30, text: "STICK", color: "#2FB36D", delay: 0.6 },
          { kind: "badge", x: 66, y: 30, text: "PEEL", color: "#FF8A3D", delay: 2.2 },
          { kind: "badge", x: 80, y: 30, text: "REPEAT", color: "#2F80ED", delay: 4.0 },
        ],
      },
      false
    ),
    B(
      "c1_4",
      {
        bg: "office",
        chars: [
          silver({ x: 24, mood: "excited", pose: "point" }),
          cowork({ x: 58, mood: "sad", pose: "shrug", flip: true }),
          cowork2({ x: 80, mood: "neutral", pose: "down", flip: true }),
        ],
        callouts: [
          { kind: "counter", x: 50, y: 14, from: 0, to: 5, suffix: " YEARS OF PITCHING", color: "#FF4D4D", delay: 0.3, size: 0.9 },
          { kind: "bubble", x: 70, y: 34, icon: "question", delay: 3.0 },
        ],
      },
      false
    ),
    B(
      "c1_5",
      {
        bg: "hall",
        chars: [silver({ x: 30, mood: "sad", pose: "wave" }), cowork({ x: 70, mood: "neutral", pose: "down", flip: true })],
        callouts: [{ kind: "badge", x: 50, y: 16, text: "TALK #47…", color: "#7F8C8D", delay: 0.5 }],
        cam: "panR",
      },
      false
    ),
    B("c1_6", {
      bg: "church",
      cam: "panL",
      chars: [fry({ x: 34, mood: "happy", pose: "hold", holding: "book" })],
      callouts: [
        { kind: "year", x: 70, y: 24, text: "1974" },
        { kind: "badge", x: 70, y: 40, text: "CHURCH CHOIR", color: "#8E44AD", delay: 0.9 },
      ],
    }),
    B("c1_7", {
      bg: "church",
      cam: "shake",
      sfx: "rustle",
      chars: [fry({ x: 36, mood: "shock", pose: "head" })],
      props: [
        { name: "paper", x: 60, y: 54, size: 0.15, rot: 20, float: true, delay: 0.3 },
        { name: "paper", x: 72, y: 62, size: 0.15, rot: -30, float: true, delay: 0.5 },
        { name: "paper", x: 82, y: 50, size: 0.15, rot: 40, float: true, delay: 0.7 },
      ],
      callouts: [
        { kind: "burst", x: 66, y: 24, text: "LOST MY PAGE!", color: "#FF4D4D", delay: 0.5, size: 0.8 },
        { kind: "bubble", x: 22, y: 26, icon: "bulb", delay: 3.6 },
      ],
    }),
    B("c1_8", {
      bg: "church",
      cam: "punch",
      sfx: "ding",
      chars: [fry({ x: 34, mood: "excited", pose: "hold", holding: "postit" })],
      props: [{ name: "book", x: 70, y: 66, size: 0.26, delay: 0.3 }],
      callouts: [
        { kind: "check", x: 70, y: 36, delay: 1.0 },
        { kind: "badge", x: 70, y: 18, text: "STAYS PUT. PEELS OFF.", color: "#2FB36D", delay: 0.6, size: 0.9 },
      ],
    }),
    B(
      "c1_9",
      {
        bg: "street",
        chars: [fry({ x: 30, mood: "happy", pose: "point" }), cowork({ x: 62, mood: "happy", pose: "up", flip: true })],
        props: [{ name: "postits", x: 82, y: 66, size: 0.18 }],
        callouts: [
          { kind: "burst", x: 50, y: 22, text: "FREE SAMPLES!", color: "#2FB36D", delay: 0.8, size: 0.85 },
          { kind: "badge", x: 76, y: 38, text: "BOISE, IDAHO", color: "#2F80ED", delay: 2.8 },
        ],
      },
      false
    ),
    B("c1_10", {
      bg: "office",
      cam: "out",
      sfx: "cash",
      map: {
        center: [-98, 39],
        fromCenter: [-115, 44],
        highlightIso: ["840"],
        pinLabel: "USA • 1980",
        pinSub: "POST-IT GOES NATIONAL",
      },
      chars: [fryOffice({ x: 24, y: 90, scale: 0.72, mood: "happy", pose: "hold", holding: "postits" })],
    }),
    B(
      "c1_11",
      {
        bg: "lab",
        chars: [silver({ x: 32, mood: "smug", pose: "point" })],
        props: [
          { name: "postit", x: 66, y: 50, size: 0.28, float: true },
          { name: "paper", x: 82, y: 68, size: 0.16, rot: 14, delay: 0.8 },
        ],
        callouts: [
          { kind: "arrow", x: 56, y: 38, rot: 160, color: "#FF4D4D", delay: 1.0 },
          { kind: "badge", x: 70, y: 22, text: "YELLOW SCRAP PAPER", color: "#FFD43B", textColor: "#222", delay: 0.6 },
        ],
      },
      false
    ),
  ],
};

const ch2: Chapter = {
  n: 2,
  title: "The Melted Candy Bar",
  label: "MICROWAVE OVEN",
  year: "1945",
  color: "#FF8A3D",
  hook: B("c2_h", {
    bg: "sunburst",
    cam: "punch",
    sfx: "zap",
    chars: [percy({ x: 38, mood: "shock", pose: "head" })],
    props: [{ name: "candy", x: 68, y: 62, size: 0.22, rot: -10, shake: true, delay: 0.3 }],
    callouts: [{ kind: "burst", x: 68, y: 26, text: "MELTED!", color: "#FF4D4D", delay: 0.6 }],
  }),
  beats: [
    B("c2_1", {
      bg: "factory",
      cam: "in",
      map: {
        center: [-71.2, 42.3],
        fromCenter: [-92, 38],
        highlightIso: ["840"],
        pinLabel: "MASSACHUSETTS • 1945",
        pinSub: "RAYTHEON RADAR LAB",
      },
      chars: [percy({ x: 24, y: 90, scale: 0.72, mood: "happy", pose: "point" })],
    }),
    B("c2_2", {
      bg: "factory",
      cam: "shake",
      sfx: "zap",
      chars: [percy({ x: 34, mood: "shock", pose: "head" })],
      props: [
        { name: "candy", x: 62, y: 52, size: 0.17, rot: 14, shake: true, delay: 0.4 },
        { name: "radar", x: 82, y: 62, size: 0.2, delay: 0.2 },
      ],
      callouts: [{ kind: "badge", x: 62, y: 28, text: "GOO!", color: "#8B5A2B", delay: 1.0 }],
    }),
    B(
      "c2_3",
      {
        bg: "factory",
        chars: [percy({ x: 34, mood: "think", pose: "think" })],
        callouts: [
          { kind: "bubble", x: 62, y: 28, icon: "question", delay: 0.6 },
          { kind: "badge", x: 72, y: 56, text: "NOT THE HEAT?", color: "#7F8C8D", delay: 2.2 },
        ],
      },
      false
    ),
    B("c2_4", {
      bg: "factory",
      cam: "punch",
      sfx: "popcorn",
      chars: [percy({ x: 28, mood: "excited", pose: "up" })],
      props: [
        { name: "popcorn", x: 60, y: 48, size: 0.2, float: true, shake: true, delay: 0.5 },
        { name: "popcorn", x: 78, y: 40, size: 0.15, float: true, delay: 1.2 },
        { name: "popcorn", x: 72, y: 66, size: 0.16, float: true, delay: 1.8 },
      ],
      callouts: [{ kind: "burst", x: 54, y: 20, text: "POP POP!", color: "#FF8A3D", delay: 0.8, size: 0.85 }],
    }),
    B(
      "c2_5",
      {
        bg: "factory",
        sfx: "boom",
        shake: true,
        flash: true,
        chars: [percy({ x: 28, mood: "excited", pose: "up" }), cowork({ x: 76, mood: "shock", pose: "head", flip: true })],
        props: [{ name: "egg", x: 52, y: 52, size: 0.18, shake: true }],
        callouts: [{ kind: "burst", x: 54, y: 24, text: "BOOM!", color: "#FF4D4D", delay: 2.8 }],
      },
      false
    ),
    B(
      "c2_6",
      {
        bg: "factory",
        chars: [percy({ x: 30, mood: "smug", pose: "point" })],
        props: [{ name: "radar", x: 64, y: 54, size: 0.24 }],
        callouts: [
          { kind: "badge", x: 64, y: 22, text: "INVISIBLE WAVES", color: "#2F80ED", delay: 0.5 },
          { kind: "badge", x: 76, y: 78, text: "NO FLAME!", color: "#E74C3C", delay: 2.6 },
        ],
      },
      false
    ),
    B("c2_7", {
      bg: "kitchen",
      cam: "out",
      chars: [percy({ x: 26, mood: "happy", pose: "point", scale: 0.8 })],
      props: [{ name: "microwave", x: 68, y: 54, size: 0.4, delay: 0.3 }],
      callouts: [
        { kind: "year", x: 68, y: 14, text: "1947" },
        { kind: "badge", x: 40, y: 34, text: "~6 FEET TALL", color: "#2F80ED", delay: 1.4 },
        { kind: "badge", x: 86, y: 34, text: "~700 LBS", color: "#E74C3C", delay: 2.8 },
      ],
    }),
    B(
      "c2_8",
      {
        bg: "restaurant",
        chars: [cowork({ x: 30, mood: "sad", pose: "shrug" }), cowork2({ x: 60, mood: "neutral", pose: "down", flip: true })],
        props: [{ name: "microwave", x: 82, y: 66, size: 0.3 }],
        callouts: [
          { kind: "bubble", x: 40, y: 24, icon: "question", delay: 1.0 },
          { kind: "badge", x: 80, y: 38, text: "SIZE OF A FRIDGE", color: "#7F8C8D", delay: 2.4 },
        ],
      },
      false
    ),
    B(
      "c2_9",
      {
        bg: "kitchen",
        chars: [cowork2({ x: 32, mood: "happy", pose: "hold", holding: "popcorn" })],
        props: [{ name: "microwave", x: 68, y: 58, size: 0.28 }],
        callouts: [
          { kind: "year", x: 68, y: 18, text: "1967" },
          { kind: "badge", x: 68, y: 34, text: "COUNTERTOP MODEL", color: "#2FB36D", delay: 1.0 },
        ],
      },
      false
    ),
    B("c2_10", {
      bg: "kitchen",
      cam: "panL",
      sfx: "ding",
      chars: [percy({ x: 30, mood: "smug", pose: "think" })],
      props: [{ name: "microwave", x: 66, y: 56, size: 0.3 }],
      callouts: [
        { kind: "bubble", x: 22, y: 24, icon: "question", delay: 2.2 },
        { kind: "badge", x: 66, y: 22, text: "ASK “WHY?”", color: "#2F80ED", delay: 3.0 },
      ],
    }),
  ],
};

const ch3: Chapter = {
  n: 3,
  title: "The Petty Chef",
  label: "POTATO CHIPS",
  year: "1853",
  color: "#F4B942",
  hook: B("c3_h", {
    bg: "sunburst",
    cam: "punch",
    sfx: "pop",
    chars: [rich({ x: 36, mood: "angry", pose: "point" })],
    props: [{ name: "fries", x: 68, y: 62, size: 0.22, delay: 0.4 }],
    callouts: [{ kind: "counter", x: 68, y: 24, from: 0, to: 4, prefix: "SENT BACK ", suffix: "×", color: "#FF4D4D", size: 0.9, delay: 0.6 }],
  }),
  beats: [
    B("c3_1", {
      bg: "restaurant",
      cam: "in",
      map: {
        center: [-73.78, 43.08],
        fromCenter: [-90, 40],
        highlightIso: ["840"],
        pinLabel: "SARATOGA SPRINGS • 1853",
        pinSub: "NEW YORK",
      },
      chars: [crum({ x: 24, y: 90, scale: 0.72, mood: "happy", pose: "hold", holding: "fries" })],
    }),
    B(
      "c3_2",
      {
        bg: "restaurant",
        chars: [rich({ x: 28, mood: "angry", pose: "point" }), crum({ x: 70, mood: "sad", pose: "shrug", flip: true })],
        props: [{ name: "fries", x: 50, y: 70, size: 0.16 }],
        callouts: [
          { kind: "badge", x: 28, y: 22, text: "TOO THICK!", color: "#E74C3C", delay: 0.4 },
          { kind: "badge", x: 50, y: 34, text: "TOO SOGGY!", color: "#E67E22", delay: 1.6 },
          { kind: "badge", x: 72, y: 22, text: "NOT SALTY!", color: "#8E44AD", delay: 2.8 },
        ],
      },
      false
    ),
    B("c3_3", {
      bg: "kitchen",
      cam: "shake",
      chars: [crum({ x: 32, mood: "angry", pose: "hold", holding: "potato" })],
      props: [
        { name: "pan", x: 70, y: 64, size: 0.28, delay: 0.6 },
        { name: "chip", x: 70, y: 46, size: 0.16, float: true, delay: 2.0 },
      ],
      callouts: [
        { kind: "badge", x: 70, y: 22, text: "PAPER THIN!", color: "#F39C12", delay: 1.0 },
        { kind: "badge", x: 40, y: 20, text: "EXTRA SALT", color: "#2F80ED", delay: 3.6 },
      ],
    }),
    B("c3_4", {
      bg: "restaurant",
      cam: "out",
      sfx: "ding",
      chars: [rich({ x: 30, mood: "excited", pose: "hold", holding: "chip" }), crum({ x: 66, mood: "shock", pose: "head", flip: true })],
      props: [{ name: "heart", x: 84, y: 40, size: 0.12, float: true, delay: 1.2 }],
      callouts: [{ kind: "check", x: 48, y: 28, delay: 0.8 }],
    }),
    B(
      "c3_5",
      {
        bg: "restaurant",
        chars: [crum({ x: 30, mood: "smug", pose: "point" })],
        props: [
          { name: "chip", x: 60, y: 52, size: 0.17, float: true },
          { name: "chip", x: 74, y: 44, size: 0.15, float: true, delay: 0.5 },
          { name: "chip", x: 82, y: 60, size: 0.15, float: true, delay: 0.9 },
        ],
        callouts: [{ kind: "badge", x: 68, y: 22, text: "SARATOGA CHIPS", color: "#F39C12", delay: 0.6 }],
      },
      false
    ),
    B("c3_6", {
      bg: "office",
      cam: "punch",
      sfx: "ding",
      chars: [everyman({ x: 30, mood: "shock", pose: "point" })],
      props: [{ name: "book", x: 66, y: 60, size: 0.28 }],
      callouts: [
        { kind: "year", x: 68, y: 22, text: "1822" },
        { kind: "burst", x: 84, y: 40, text: "TWIST!", color: "#FF4D4D", delay: 1.2, size: 0.7 },
      ],
    }),
    B(
      "c3_7",
      {
        bg: "hall",
        chars: [crum({ x: 28, mood: "neutral", pose: "shrug" }), mom({ x: 66, mood: "smug", pose: "shrug", flip: true })],
        callouts: [
          { kind: "badge", x: 48, y: 18, text: "PROBABLY A LEGEND", color: "#7F8C8D", delay: 0.4 },
          { kind: "bubble", x: 66, y: 28, icon: "question", delay: 2.4 },
          { kind: "badge", x: 66, y: 8, text: "KATE WICKS?", color: "#8E44AD", delay: 3.2, size: 0.8 },
        ],
      },
      false
    ),
    B(
      "c3_8",
      {
        bg: "dusk",
        chars: [everyman({ x: 34, mood: "think", pose: "think" })],
        props: [{ name: "chip", x: 66, y: 48, size: 0.2, float: true }],
        callouts: [{ kind: "badge", x: 66, y: 24, text: "A BETTER STORY", color: "#F39C12", delay: 0.8 }],
      },
      false
    ),
    B(
      "c3_9",
      {
        bg: "street",
        chars: [mom({ x: 30, mood: "happy", pose: "hold", holding: "paper" })],
        props: [{ name: "chip", x: 68, y: 56, size: 0.22, float: true }],
        callouts: [
          { kind: "year", x: 68, y: 24, text: "1920s" },
          { kind: "badge", x: 68, y: 40, text: "WAXED PAPER BAG", color: "#2FB36D", delay: 0.9 },
        ],
      },
      false
    ),
    B("c3_10", {
      bg: "kitchen",
      cam: "panR",
      chars: [crum({ x: 34, mood: "smug", pose: "point" })],
      props: [{ name: "chip", x: 68, y: 56, size: 0.24, float: true }],
      callouts: [{ kind: "badge", x: 68, y: 26, text: "MORE SALT.", color: "#2F80ED", delay: 1.2, size: 1.2 }],
    }),
  ],
};

const ch4: Chapter = {
  n: 4,
  title: "The Dog and the Burrs",
  label: "VELCRO",
  year: "1941",
  color: "#7ED957",
  hook: B("c4_h", {
    bg: "sunburst",
    cam: "punch",
    sfx: "pop",
    chars: [george({ x: 36, mood: "angry", pose: "head" })],
    props: [{ name: "burr", x: 68, y: 56, size: 0.24, float: true, delay: 0.4 }],
    callouts: [{ kind: "bubble", x: 68, y: 24, icon: "microscope", delay: 1.4 }],
  }),
  beats: [
    B("c4_1", {
      bg: "mountain",
      cam: "in",
      map: {
        center: [7.5, 46.8],
        fromCenter: [-6, 48],
        highlightIso: ["756", "250"],
        routeFrom: [7.5, 46.8],
        routeTo: [4.83, 45.76],
        pinLabel: "SWISS ALPS • 1941",
        pinSub: "SWITZERLAND -> FRANCE",
        zoom: 1.05,
      },
      chars: [george({ x: 24, y: 90, scale: 0.72, mood: "happy", pose: "point" })],
    }),
    B(
      "c4_2",
      {
        bg: "kitchen",
        chars: [george({ x: 34, mood: "shock", pose: "shrug" })],
        props: [
          { name: "burr", x: 58, y: 50, size: 0.14, delay: 0.3, float: true },
          { name: "burr", x: 70, y: 62, size: 0.14, delay: 0.6, float: true },
          { name: "burr", x: 80, y: 46, size: 0.14, delay: 0.9, float: true },
          { name: "burr", x: 24, y: 58, size: 0.12, delay: 1.2, float: true },
        ],
        callouts: [{ kind: "badge", x: 68, y: 24, text: "BURRS EVERYWHERE!", color: "#8A9A2B", delay: 0.8 }],
      },
      false
    ),
    B(
      "c4_3",
      {
        bg: "kitchen",
        chars: [george({ x: 34, mood: "angry", pose: "hold", holding: "burr" })],
        props: [{ name: "trash", x: 72, y: 66, size: 0.22 }],
        callouts: [{ kind: "counter", x: 70, y: 30, from: 0, to: 60, suffix: " MIN", color: "#E74C3C", size: 0.9, delay: 0.8 }],
      },
      false
    ),
    B("c4_4", {
      bg: "lab",
      cam: "out",
      sfx: "ding",
      chars: [george({ x: 28, mood: "excited", pose: "point" })],
      props: [{ name: "microscope", x: 52, y: 62, size: 0.3, delay: 0.3 }],
      callouts: [
        { kind: "bubble", x: 76, y: 38, icon: "burr", delay: 2.2, size: 1.3 },
        { kind: "badge", x: 76, y: 14, text: "TINY HOOKS!", color: "#E74C3C", delay: 3.6 },
      ],
    }),
    B(
      "c4_5",
      {
        bg: "factory",
        chars: [george({ x: 22, mood: "smug", pose: "point" })],
        props: [{ name: "velcro", x: 62, y: 54, size: 0.34, delay: 0.3 }],
        callouts: [
          { kind: "badge", x: 62, y: 22, text: "HOOKS + LOOPS", color: "#2F80ED", delay: 0.9 },
          { kind: "badge", x: 86, y: 40, text: "HOLD", color: "#2FB36D", delay: 4.0 },
          { kind: "badge", x: 86, y: 58, text: "RELEASE", color: "#FF8A3D", delay: 6.2 },
        ],
      },
      false
    ),
    B("c4_6", {
      bg: "office",
      cam: "panL",
      chars: [george({ x: 28, mood: "sad", pose: "shrug" }), rich({ x: 70, mood: "smug", pose: "shrug", flip: true })],
      callouts: [
        { kind: "xmark", x: 50, y: 30, delay: 0.8 },
        { kind: "badge", x: 50, y: 12, text: "“IMPOSSIBLE!”", color: "#E74C3C", delay: 0.5 },
      ],
    }),
    B(
      "c4_7",
      {
        bg: "factory",
        chars: [george({ x: 30, mood: "think", pose: "hold", holding: "velcro" }), cowork({ x: 70, mood: "happy", pose: "point", flip: true })],
        props: [{ name: "gear", x: 50, y: 30, size: 0.14, float: true }],
        callouts: [
          { kind: "badge", x: 72, y: 24, text: "LYON, FRANCE", color: "#2F80ED", delay: 0.8 },
          { kind: "badge", x: 36, y: 12, text: "COTTON WORE OUT", color: "#E67E22", delay: 3.4, size: 0.85 },
        ],
      },
      false
    ),
    B("c4_8", {
      bg: "factory",
      cam: "punch",
      sfx: "cash",
      chars: [george({ x: 28, mood: "happy", pose: "up" })],
      props: [{ name: "velcro", x: 64, y: 54, size: 0.28, float: true }],
      callouts: [
        { kind: "counter", x: 64, y: 20, from: 0, to: 10, suffix: " YEARS", color: "#FF4D4D", delay: 0.5 },
        { kind: "year", x: 82, y: 78, text: "1955", size: 0.8, delay: 4.5 },
        { kind: "badge", x: 64, y: 84, text: "PATENT!", color: "#2FB36D", delay: 5.4 },
      ],
    }),
    B(
      "c4_9",
      {
        bg: "hall",
        chars: [george({ x: 28, mood: "smug", pose: "point" })],
        callouts: [
          { kind: "badge", x: 56, y: 22, text: "VELOURS  (velvet)", color: "#8E44AD", delay: 1.0 },
          { kind: "badge", x: 72, y: 40, text: "CROCHET  (hook)", color: "#2F80ED", delay: 3.0 },
          { kind: "burst", x: 64, y: 66, text: "VELCRO", color: "#FF4D4D", delay: 5.0, size: 0.9 },
        ],
      },
      false
    ),
    B("c4_10", {
      bg: "sky",
      cam: "out",
      chars: [george({ x: 30, mood: "happy", pose: "hold", holding: "velcro" })],
      props: [{ name: "burr", x: 70, y: 66, size: 0.16, float: true }],
      callouts: [
        { kind: "badge", x: 68, y: 22, text: "SHOES • JACKETS • SPACE GEAR", color: "#2F80ED", delay: 0.9, size: 0.85 },
        { kind: "xmark", x: 70, y: 46, delay: 4.5 },
      ],
    }),
  ],
};

const ch5: Chapter = {
  n: 5,
  title: "The Messy Lab",
  label: "PENICILLIN",
  year: "1928",
  color: "#4CD1A0",
  hook: B("c5_h", {
    bg: "sunburst",
    cam: "punch",
    sfx: "pop",
    chars: [fleming({ x: 36, mood: "happy", pose: "up" })],
    props: [{ name: "suitcase", x: 68, y: 64, size: 0.22, delay: 0.4 }],
    callouts: [{ kind: "burst", x: 68, y: 26, text: "SAVED MILLIONS", color: "#2FB36D", delay: 0.8, size: 0.85 }],
  }),
  beats: [
    B("c5_1", {
      bg: "lab",
      cam: "in",
      map: {
        center: [-0.12, 51.5],
        fromCenter: [-16, 46],
        highlightIso: ["826"],
        pinLabel: "LONDON • 1928",
        pinSub: "ST. MARY'S LAB",
      },
      chars: [fleming({ x: 24, y: 90, scale: 0.72, mood: "shock", pose: "shrug" })],
    }),
    B(
      "c5_2",
      {
        bg: "lab",
        chars: [fleming({ x: 32, mood: "neutral", pose: "hold", holding: "petri" })],
        props: [
          { name: "petri", x: 62, y: 56, size: 0.14, delay: 0.3 },
          { name: "petri", x: 74, y: 50, size: 0.14, delay: 0.5 },
          { name: "petri", x: 84, y: 60, size: 0.14, delay: 0.7 },
          { name: "petri", x: 68, y: 70, size: 0.14, delay: 0.9 },
        ],
        callouts: [{ kind: "badge", x: 70, y: 28, text: "CLEAN-UP TIME", color: "#7F8C8D", delay: 1.0 }],
      },
      false
    ),
    B("c5_3", {
      bg: "lab",
      cam: "out",
      sfx: "ding",
      chars: [fleming({ x: 26, mood: "shock", pose: "point" })],
      props: [{ name: "petri", x: 62, y: 52, size: 0.34, delay: 0.3 }],
      callouts: [
        { kind: "arrow", x: 80, y: 44, rot: 180, color: "#FF4D4D", delay: 1.6 },
        { kind: "badge", x: 64, y: 20, text: "MOLD KILLS BACTERIA?!", color: "#2FB36D", delay: 2.4, size: 0.85 },
      ],
    }),
    B("c5_4", {
      bg: "lab",
      cam: "punch",
      chars: [fleming({ x: 30, mood: "excited", pose: "hold", holding: "flask" })],
      props: [{ name: "paper", x: 68, y: 58, size: 0.24, rot: 6 }],
      callouts: [
        { kind: "burst", x: 66, y: 24, text: "PENICILLIN", color: "#2F80ED", delay: 0.8, size: 0.85 },
        { kind: "year", x: 84, y: 78, text: "1929", size: 0.8, delay: 3.8 },
      ],
    }),
    B(
      "c5_5",
      {
        bg: "lab",
        chars: [fleming({ x: 32, mood: "sad", pose: "shrug" })],
        props: [{ name: "flask", x: 66, y: 62, size: 0.22, shake: true }],
        callouts: [
          { kind: "xmark", x: 66, y: 34, delay: 1.2 },
          { kind: "badge", x: 66, y: 14, text: "CAN'T PURIFY IT", color: "#E74C3C", delay: 0.6 },
        ],
      },
      false
    ),
    B(
      "c5_6",
      {
        bg: "night",
        chars: [fleming({ x: 34, mood: "sad", pose: "down" })],
        props: [{ name: "calendar", x: 68, y: 50, size: 0.26, float: true }],
        callouts: [{ kind: "counter", x: 68, y: 22, from: 0, to: 10, suffix: " YEARS FORGOTTEN", color: "#7F8C8D", size: 0.8, delay: 0.5 }],
      },
      false
    ),
    B("c5_7", {
      bg: "lab",
      cam: "panR",
      chars: [florey({ x: 24, mood: "happy", pose: "point" }), cowork2({ x: 56, mood: "excited", pose: "up", flip: true, acc: ["coat"] })],
      props: [{ name: "flask", x: 82, y: 62, size: 0.2, float: true }],
      callouts: [
        { kind: "badge", x: 40, y: 14, text: "OXFORD TEAM", color: "#2F80ED", delay: 0.6 },
        { kind: "check", x: 82, y: 36, delay: 3.2 },
      ],
    }),
    B(
      "c5_8",
      {
        bg: "hall",
        chars: [florey({ x: 30, mood: "sad", pose: "down" })],
        props: [{ name: "flask", x: 66, y: 64, size: 0.2 }],
        callouts: [{ kind: "badge", x: 66, y: 24, text: "THE DRUG RAN OUT", color: "#7F8C8D", delay: 2.0 }],
      },
      false
    ),
    B(
      "c5_9",
      {
        bg: "factory",
        sfx: "cash",
        chars: [florey({ x: 28, mood: "excited", pose: "up" })],
        props: [
          { name: "gear", x: 58, y: 44, size: 0.2, float: true },
          { name: "flask", x: 74, y: 62, size: 0.2, delay: 0.6 },
        ],
        callouts: [
          { kind: "year", x: 68, y: 16, text: "1944" },
          { kind: "badge", x: 68, y: 82, text: "D-DAY SUPPLY", color: "#2FB36D", delay: 1.0 },
        ],
      },
      false
    ),
    B("c5_10", {
      bg: "hall",
      cam: "out",
      sfx: "sparkle",
      chars: [fleming({ x: 22, mood: "happy", pose: "up" }), florey({ x: 50, mood: "happy", pose: "up" }), cowork({ x: 78, mood: "happy", pose: "up", acc: ["coat"] })],
      callouts: [
        { kind: "year", x: 50, y: 14, text: "1945" },
        { kind: "badge", x: 50, y: 30, text: "NOBEL PRIZE", color: "#F4C430", textColor: "#222", delay: 1.0 },
      ],
    }),
  ],
};

const ch6: Chapter = {
  n: 6,
  title: "The Frozen Cup",
  label: "POPSICLE",
  year: "1905",
  color: "#FF6B8B",
  hook: B("c6_h", {
    bg: "sunburst",
    cam: "punch",
    sfx: "pop",
    chars: [frank({ x: 38, mood: "shock", pose: "up" })],
    props: [{ name: "popsicle", x: 68, y: 56, size: 0.26, float: true, delay: 0.4 }],
    callouts: [{ kind: "bubble", x: 68, y: 22, icon: "snow", delay: 0.9 }],
  }),
  beats: [
    B("c6_1", {
      bg: "sky",
      cam: "in",
      map: {
        center: [-122.4, 37.77],
        fromCenter: [-100, 39],
        highlightIso: ["840"],
        pinLabel: "SAN FRANCISCO • 1905",
        pinSub: "CALIFORNIA",
      },
      chars: [frank({ x: 24, y: 90, scale: 0.68, mood: "happy", pose: "hold", holding: "soda" })],
    }),
    B("c6_2", {
      bg: "dusk",
      cam: "panL",
      chars: [frank({ x: 30, mood: "neutral", pose: "shrug", scale: 0.9 }), mom({ x: 70, mood: "happy", pose: "wave", flip: true })],
      props: [{ name: "soda", x: 52, y: 66, size: 0.2, delay: 0.4 }],
      callouts: [{ kind: "bubble", x: 30, y: 22, icon: "question", delay: 1.5 }],
    }),
    B(
      "c6_3",
      {
        bg: "night",
        chars: [frank({ x: 28, mood: "neutral", pose: "down", scale: 0.9 })],
        props: [
          { name: "soda", x: 66, y: 68, size: 0.22 },
          { name: "snow", x: 56, y: 26, size: 0.12, float: true, delay: 0.8 },
          { name: "snow", x: 74, y: 34, size: 0.1, float: true, delay: 1.2 },
          { name: "snow", x: 84, y: 22, size: 0.1, float: true, delay: 1.6 },
        ],
        callouts: [{ kind: "badge", x: 66, y: 46, text: "FREEZING NIGHT", color: "#2F80ED", delay: 1.2 }],
      },
      false
    ),
    B("c6_4", {
      bg: "sky",
      cam: "punch",
      sfx: "sparkle",
      chars: [frank({ x: 30, mood: "excited", pose: "hold", holding: "popsicle", scale: 0.9 })],
      callouts: [
        { kind: "burst", x: 68, y: 30, text: "FROZEN SODA!", color: "#FF6B8B", delay: 0.8, size: 0.9 },
        { kind: "check", x: 82, y: 70, delay: 2.4 },
      ],
    }),
    B(
      "c6_5",
      {
        bg: "street",
        chars: [frank({ x: 26, mood: "happy", pose: "hold", holding: "popsicle", scale: 0.9 }), cowork({ x: 56, mood: "excited", pose: "up", scale: 0.74 }), cowork2({ x: 78, mood: "happy", pose: "up", scale: 0.74 })],
        callouts: [{ kind: "badge", x: 50, y: 16, text: "THE “EPSICLE”", color: "#FF6B8B", delay: 3.6 }],
      },
      false
    ),
    B(
      "c6_6",
      {
        bg: "dusk",
        chars: [frank({ x: 40, mood: "think", pose: "think", scale: 1.1 })],
        props: [{ name: "calendar", x: 72, y: 46, size: 0.26, float: true }],
        callouts: [{ kind: "counter", x: 72, y: 20, from: 0, to: 18, suffix: " YEARS LATER", color: "#8E44AD", size: 0.8, delay: 0.6 }],
      },
      false
    ),
    B("c6_7", {
      bg: "street",
      cam: "out",
      sfx: "cash",
      chars: [frank({ x: 30, mood: "happy", pose: "hold", holding: "popsicle", scale: 1.1 })],
      props: [{ name: "coin", x: 70, y: 50, size: 0.2, float: true }],
      callouts: [
        { kind: "year", x: 70, y: 22, text: "1923" },
        { kind: "badge", x: 70, y: 76, text: "PATENT FILED", color: "#2FB36D", delay: 1.0 },
      ],
    }),
    B(
      "c6_8",
      {
        bg: "sky",
        chars: [frank({ x: 28, mood: "excited", pose: "up", scale: 0.74 }), cowork({ x: 52, mood: "happy", pose: "hold", holding: "popsicle", scale: 0.74 }), mom({ x: 76, mood: "happy", pose: "wave", scale: 0.74 })],
        callouts: [{ kind: "burst", x: 50, y: 22, text: "POP'S 'SICLE!", color: "#FF6B8B", delay: 0.6, size: 0.85 }],
      },
      false
    ),
    B(
      "c6_9",
      {
        bg: "factory",
        chars: [frank({ x: 30, mood: "happy", pose: "point", scale: 1.1 })],
        props: [{ name: "popsicle", x: 68, y: 54, size: 0.26, float: true }],
        callouts: [
          { kind: "year", x: 68, y: 18, text: "1925" },
          { kind: "badge", x: 68, y: 82, text: "RIGHTS SOLD", color: "#2F80ED", delay: 1.0 },
        ],
      },
      false
    ),
    B("c6_10", {
      bg: "night",
      cam: "in",
      sfx: "sparkle",
      chars: [frank({ x: 36, mood: "smug", pose: "hold", holding: "popsicle", scale: 1.0 })],
      props: [
        { name: "moon", x: 70, y: 28, size: 0.2, float: true },
        { name: "soda", x: 76, y: 66, size: 0.18 },
      ],
      callouts: [{ kind: "badge", x: 68, y: 50, text: "A KID. A CUP. A COLD NIGHT.", color: "#FF6B8B", delay: 1.2, size: 0.85 }],
    }),
  ],
};

export const CHAPTERS: Chapter[] = [ch1, ch2, ch3, ch4, ch5, ch6];
