export type Mood = "neutral" | "happy" | "shock" | "sad" | "think" | "angry" | "smug" | "excited";
export type Pose = "down" | "up" | "point" | "hold" | "shrug" | "wave" | "think" | "head";
export type HairName = "none" | "short" | "tuft" | "curly" | "bun" | "long";
export type HatName = "none" | "chef" | "tophat" | "beanie" | "cap";
export type AccName = "glasses" | "mustache" | "beard" | "coat" | "tie" | "bowtie" | "robe";

export type PropName =
  | "postit" | "postits" | "glue" | "book" | "microwave" | "candy" | "egg" | "popcorn"
  | "potato" | "chip" | "pan" | "fries" | "burr" | "velcro" | "petri" | "microscope"
  | "soda" | "popsicle" | "moon" | "clock" | "bulb" | "coin" | "trash" | "flask"
  | "question" | "exclaim" | "calendar" | "radar" | "suitcase" | "sun" | "gear"
  | "paper" | "heart" | "snow" | "mold";

export type BgName =
  | "sky" | "street" | "lab" | "office" | "kitchen" | "night" | "church"
  | "restaurant" | "mountain" | "sunburst" | "dusk" | "hall" | "factory";

export type CamType = "in" | "out" | "panL" | "panR" | "punch" | "shake" | "none";

export type MapSpec = {
  center: [number, number]; // [lon, lat]
  fromCenter?: [number, number];
  highlightIso?: string[];
  pinLabel: string;
  pinSub?: string;
  routeFrom?: [number, number];
  routeTo?: [number, number];
  zoom?: number;
};

export type CharSpec = {
  x: number; // percent of stage width (16:9 layout)
  y?: number; // percent of stage height where the feet touch the ground
  scale?: number;
  flip?: boolean;
  skin: string;
  body: string;
  hair?: HairName;
  hairColor?: string;
  hat?: HatName;
  hatColor?: string;
  acc?: AccName[];
  mood?: Mood;
  pose?: Pose;
  holding?: PropName;
  to?: [number, number]; // walk to this position during the shot
};

export type PropSpec = {
  name: PropName;
  x: number;
  y: number;
  size?: number; // fraction of the short side
  rot?: number;
  delay?: number; // seconds
  float?: boolean;
  shake?: boolean;
};

export type CalloutKind =
  | "badge" | "burst" | "year" | "arrow" | "xmark" | "check" | "counter" | "bubble";

export type CalloutSpec = {
  kind: CalloutKind;
  x: number;
  y: number;
  text?: string;
  color?: string;
  textColor?: string;
  delay?: number; // seconds
  size?: number; // multiplier
  rot?: number;
  icon?: PropName;
  from?: number;
  to?: number;
  suffix?: string;
  prefix?: string;
};

export type Shot = {
  bg: BgName;
  map?: MapSpec;
  chars?: CharSpec[];
  props?: PropSpec[];
  callouts?: CalloutSpec[];
  cam?: CamType;
  sfx?: string;
  flash?: boolean;
  shake?: boolean;
};

export type Beat = {
  id: string;
  shot: Shot;
  s?: boolean; // false = long-form only (not used in the Short)
};

export type Chapter = {
  n: number;
  title: string;
  label: string; // short label shown on the chapter card
  year: string;
  color: string;
  hook: Beat;
  beats: Beat[];
};

export type Narration = Record<string, { text: string; speed?: number }>;
