export const X_URL = "https://x.com/Morgan_marvi";
export const TG_URL = "https://t.me/ShadowSyndicate00";

export const ticker = [
  "Alpha Academy",
  "KOL",
  "Community builder",
  "Shadow Syndicate",
  "Entering DeFi",
  "AI prompt engineer",
  "Attention to traction",
];

export const crafts = [
  {
    id: "community",
    index: "01",
    title: "Community rooms",
    body: "Telegram first. Roles, rituals, and a room that is still talking after launch week. Shadow Syndicate is the frequency.",
  },
  {
    id: "kol",
    index: "02",
    title: "KOL & narrative",
    body: "Posts with a point of view. Not a pasted shill — a voice a project can stand next to. Attention, then traction.",
  },
  {
    id: "academy",
    index: "03",
    title: "Alpha Academy",
    body: "The house I own. Signal over noise. A room for people learning the game in public instead of lurking it.",
  },
  {
    id: "prompts",
    index: "04",
    title: "Prompt craft",
    body: "AI prompt engineering for campaign voice, character, and content you can run twice. The machine should sound like the brand.",
  },
] as const;

export const needs = ["Community", "KOL", "Prompts", "Academy"] as const;
export type Need = (typeof needs)[number];

export const chapters = [
  {
    id: "academy",
    index: "01",
    title: "Alpha Academy",
    role: "Owner",
    summary:
      "The long game. An academy for operators who want the playbook: how a community is built, how a narrative holds, and how attention actually compounds.",
    points: [
      "House voice and a standard for what gets posted",
      "Operators in the room, not spectators in the replies",
      "Built to outlast a single candle",
    ],
  },
  {
    id: "xverse",
    index: "02",
    title: "Xverse",
    role: "Co-founder",
    summary:
      "Publicly stepped in as co-founder of Xverse — a push to empower communities, amplify projects, and put real visibility back into Web3.",
    points: [
      "Community at the center, not as an afterthought",
      "Amplification with a point of view",
      "Built beside @xverse_oficial",
    ],
  },
  {
    id: "syndicate",
    index: "03",
    title: "Shadow Syndicate",
    role: "Telegram",
    summary:
      "The room behind the timeline. Collabs, calls, and the people who actually show up. This is the door.",
    points: [
      "t.me/ShadowSyndicate00",
      "Less broadcast, more table",
      "Where a serious builder starts the conversation",
    ],
  },
  {
    id: "field",
    index: "04",
    title: "Field work",
    role: "Community lead",
    summary:
      "For products that already have a pulse. Stand up the Telegram, bring people who talk back, and keep the story tight while it tries to scale.",
    points: [
      "TG setup and a daily pulse",
      "Narrative that matches what is actually shipping",
      "Retention over a one-day raid",
    ],
  },
] as const;
