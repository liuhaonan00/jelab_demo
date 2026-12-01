export const fields = ["Productivity", "AI", "Finance"] as const;
export type Field = (typeof fields)[number];
export type Product = {
  id: string;
  name: string;
  field: Field;
  summary: string;
  brand: string;
  count: number;
  change: number;
  votes: number;
  date: string;
  rank: number;
  features: string[];
};
function product(
  id: string,
  name: string,
  field: Field,
  summary: string,
  brand: string,
  count: number,
  change: number,
  votes: number,
  date: string,
  rank: number,
  features: string[],
): Product {
  return {
    id,
    name,
    field,
    summary,
    brand,
    count,
    change,
    votes,
    date,
    rank,
    features,
  };
}
export const products = [
  product(
    "orbit",
    "Orbit",
    "Productivity",
    "A week planner that keeps project notes beside the work.",
    "Orbit Studio",
    400,
    5,
    184,
    "2026-10-21",
    1,
    ["Weekly planning", "Shared notebooks"],
  ),
  product(
    "flowdesk",
    "FlowDesk",
    "Productivity",
    "A shared inbox for the decisions behind each handoff.",
    "FlowDesk",
    350,
    -5,
    207,
    "2026-11-19",
    3,
    ["Team inbox", "Handoff history"],
  ),
  product(
    "tasknest",
    "TaskNest",
    "Productivity",
    "A quiet task list for small teams with overlapping deadlines.",
    "TaskNest",
    250,
    0,
    156,
    "2026-11-03",
    2,
    ["Task lists", "Due dates"],
  ),
  product(
    "promptforge",
    "PromptForge",
    "AI",
    "A workbench for comparing prompt revisions side by side.",
    "PromptForge",
    1000,
    10,
    240,
    "2026-10-18",
    1,
    ["Revision history", "Output comparison"],
  ),
  product(
    "agentdock",
    "AgentDock",
    "AI",
    "A shared workspace for watching agent runs and handoffs.",
    "AgentDock",
    600,
    -5,
    285,
    "2026-11-20",
    3,
    ["Run history", "Handoff notes"],
  ),
  product(
    "synthnote",
    "SynthNote",
    "AI",
    "A research notebook that keeps source passages in view.",
    "SynthNote",
    400,
    -5,
    155,
    "2026-11-06",
    2,
    ["Source excerpts", "Linked notes"],
  ),
  product(
    "nova-wallet",
    "Nova Wallet",
    "Finance",
    "A digital wallet for transfers and everyday payments.",
    "Nova Labs",
    900,
    5,
    328,
    "2026-10-27",
    1,
    ["Transfer previews", "Network selection", "Fee breakdowns"],
  ),
  product(
    "atlaspay",
    "AtlasPay",
    "Finance",
    "A payment desk for tracking invoices across currencies.",
    "AtlasPay",
    700,
    5,
    346,
    "2026-11-23",
    2,
    ["Invoice tracking", "Currency views"],
  ),
  product(
    "yieldscope",
    "YieldScope",
    "Finance",
    "A research index for comparing yield sources and schedules.",
    "YieldScope",
    400,
    -10,
    169,
    "2026-11-08",
    3,
    ["Source comparison", "Payout schedules"],
  ),
];
export const findProduct = (id: string) =>
  products.find((item) => item.id === id)!;
export const peers = (item: Product) =>
  products.filter((other) => other.field === item.field);
export const total = (item: Product) =>
  peers(item).reduce((sum, p) => sum + p.count, 0);
export const share = (item: Product) => (item.count * 100) / total(item);
export const illustrated = (id: string) =>
  id === "nova-wallet" || id === "orbit";
// Daily counts sum to each product's weekly total. Offsets cancel within each field and across the week.
export function dailyCounts(p: Product) {
  const cumulative = [0, 0.1, 0.22, 0.35, 0.5, 0.66, 0.83, 1];
  const adjustment = [-6, -4, -2, 0, 2, 4, 6];
  const index = peers(p).findIndex((other) => other.id === p.id);
  return adjustment.map(
    (delta, i) =>
      Math.round(p.count * cumulative[i + 1]) -
      Math.round(p.count * cumulative[i]) +
      delta * (1 - index),
  );
}
export type Creator = {
  id: string;
  name: string;
  field: Field;
  score: number;
  inner: boolean;
  joined: boolean;
  followers: number;
  smart: number;
  works: number;
  partners: number;
  tasks: string;
};
function creator(
  name: string,
  field: Field,
  score: number,
  inner: boolean,
  joined: boolean,
  followers: number,
  smart: number,
  works: number,
  partners: number,
  tasks: string,
): Creator {
  return {
    id: name.toLowerCase().replaceAll(" ", "-"),
    name,
    field,
    score,
    inner,
    joined,
    followers,
    smart,
    works,
    partners,
    tasks,
  };
}
export const creators = [
  creator(
    "Luna Chen",
    "Productivity",
    92,
    true,
    true,
    120000,
    2400,
    4,
    2,
    "10 / 12",
  ),
  creator(
    "Evan Reed",
    "Productivity",
    87,
    true,
    true,
    84000,
    1800,
    3,
    2,
    "4 / 6",
  ),
  creator(
    "Maya Stone",
    "Productivity",
    81,
    false,
    false,
    63000,
    920,
    0,
    0,
    "—",
  ),
  creator("Iris Park", "AI", 94, true, true, 146000, 2900, 3, 2, "6 / 8"),
  creator("Theo Lin", "AI", 88, true, false, 91000, 1600, 0, 0, "—"),
  creator("Zoe Kim", "AI", 82, false, true, 68000, 880, 6, 3, "12 / 12"),
  creator("Rina Shah", "Finance", 93, true, true, 135000, 2200, 5, 2, "8 / 10"),
  creator("Alex Morgan", "Finance", 89, true, false, 96000, 1750, 0, 0, "—"),
  creator("Owen Cole", "Finance", 80, false, true, 51000, 760, 2, 1, "2 / 4"),
];
export const findCreator = (id: string) => creators.find((c) => c.id === id)!;
type Note = {
  id: string;
  product: string;
  author: string;
  text: string;
  source: "Platform opinion" | "External X";
  relationship: string;
};
export const notes: Note[] = [
  {
    id: "transfer-preview",
    product: "nova-wallet",
    author: "luna-chen",
    source: "Platform opinion",
    relationship: "Independent",
    text: "I could see the fee before I sent the transfer. Picking the right network was the part I had to double-check.",
  },
  {
    id: "route-fees",
    product: "nova-wallet",
    author: "rina-shah",
    source: "External X",
    relationship: "Independent",
    text: "The transfer preview lists the network fee on its own line. That made two routes easier to compare.",
  },
  {
    id: "tutorial-takeaways",
    product: "nova-wallet",
    author: "luna-chen",
    source: "Platform opinion",
    relationship: "Reward submission",
    text: "For the tutorial I recorded both network choices, so viewers could see where the quoted fee changes.",
  },
  {
    id: "weekly-rollover",
    product: "orbit",
    author: "luna-chen",
    source: "Platform opinion",
    relationship: "Ambassador content",
    text: "On Fridays I move the unfinished tasks by hand. Orbit keeps the notes attached when the week changes.",
  },
  {
    id: "handoff-context",
    product: "flowdesk",
    author: "evan-reed",
    source: "Platform opinion",
    relationship: "Independent",
    text: "The last handoff stays beside the thread, even after the owner changes.",
  },
  {
    id: "shared-tasks",
    product: "tasknest",
    author: "maya-stone",
    source: "External X",
    relationship: "Independent",
    text: "I can scan the due dates in one pass. I still want a clearer way to spot shared tasks.",
  },
  {
    id: "revision-view",
    product: "promptforge",
    author: "iris-park",
    source: "Platform opinion",
    relationship: "Independent",
    text: "The revision view kept the prompt and its output together for each run.",
  },
  {
    id: "paused-run",
    product: "agentdock",
    author: "theo-lin",
    source: "External X",
    relationship: "Independent",
    text: "The handoff log helped me find the step where the run paused.",
  },
  {
    id: "source-excerpt",
    product: "synthnote",
    author: "zoe-kim",
    source: "Platform opinion",
    relationship: "Independent",
    text: "The excerpt stays visible while I edit my notes, which makes attribution easier.",
  },
  {
    id: "invoice-currencies",
    product: "atlaspay",
    author: "alex-morgan",
    source: "External X",
    relationship: "Independent",
    text: "The invoice view groups payments by currency. I had to open the detail to check the fee.",
  },
  {
    id: "payout-schedule",
    product: "yieldscope",
    author: "owen-cole",
    source: "Platform opinion",
    relationship: "Independent",
    text: "The payout schedule gave me a useful second comparison alongside the headline rate.",
  },
];
export const plans = [
  {
    id: "nova-community-sprint-2w",
    product: "nova-wallet",
    name: "Community Sprint",
    duration: "2 weeks",
    reward: 500,
    posts: 2,
    events: 1,
    users: 10,
  },
  {
    id: "nova-community-1m",
    product: "nova-wallet",
    name: "Community Ambassador",
    duration: "1 month",
    reward: 1000,
    posts: 4,
    events: 2,
    users: 30,
  },
  {
    id: "orbit-community-3m",
    product: "orbit",
    name: "Community Ambassador",
    duration: "3 months",
    reward: 3000,
    posts: 12,
    events: 6,
    users: 90,
  },
];
export type Plan = (typeof plans)[number];
export const campaignId = "nova-tutorial-challenge";
export const works = [
  {
    name: "Luna Chen",
    title: "My first Nova transfer",
    views: 5000,
    reward: 500,
    status: "Approved",
  },
  {
    name: "Rina Shah",
    title: "Reading a network fee",
    views: 3000,
    reward: 300,
    status: "Approved",
  },
  {
    name: "Owen Cole",
    title: "Two routes, one transfer",
    views: 2000,
    reward: 200,
    status: "Approved",
  },
  {
    name: "Evan Reed",
    title: "Wallet setup notes",
    views: 0,
    reward: 0,
    status: "Pending review",
  },
  {
    name: "Iris Park",
    title: "A quick payment walkthrough",
    views: 0,
    reward: 0,
    status: "Not approved",
  },
];
export const money = (value: number) => "$" + value.toLocaleString("en-US");
export const period = "Nov 24–30, 2026";
