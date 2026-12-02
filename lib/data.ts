export const fields = ["Productivity", "AI", "Finance"] as const;
export type Field = (typeof fields)[number];
export type Product = {
  id: string;
  name: string;
  field: Field;
  summary: string;
  brand: string;
  count: number;
  weeklyUniqueAuthors: number;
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
  weeklyUniqueAuthors: number,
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
    weeklyUniqueAuthors,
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
    268,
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
    221,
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
    176,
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
    643,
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
    413,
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
    279,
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
    586,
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
    472,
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
    254,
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
export const previousShare = (item: Product) => share(item) - item.change;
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
export const novemberActivityWeeks = ["1–7", "8–14", "15–21", "22–28", "29–30"] as const;
type NovemberActivity = {
  xImpressions: number;
  youtubeViews: number;
  tiktokViews: number;
  weeklyXInnerCircleInteractions: [number, number, number, number, number];
};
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
  novemberActivity: NovemberActivity;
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
  novemberActivity: NovemberActivity,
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
    novemberActivity,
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
    {
      xImpressions: 286400, youtubeViews: 92400, tiktokViews: 63500,
      weeklyXInnerCircleInteractions: [24, 32, 47, 38, 10],
    },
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
    {
      xImpressions: 168200, youtubeViews: 47300, tiktokViews: 72100,
      weeklyXInnerCircleInteractions: [18, 23, 20, 27, 7],
    },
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
    {
      xImpressions: 96500, youtubeViews: 18400, tiktokViews: 51300,
      weeklyXInnerCircleInteractions: [11, 9, 17, 13, 4],
    },
  ),
  creator(
    "Iris Park", "AI", 94, true, true, 146000, 2900, 3, 2, "6 / 8",
    {
      xImpressions: 413800, youtubeViews: 168000, tiktokViews: 94100,
      weeklyXInnerCircleInteractions: [43, 54, 48, 61, 16],
    },
  ),
  creator(
    "Theo Lin", "AI", 88, true, false, 91000, 1600, 0, 0, "—",
    {
      xImpressions: 224600, youtubeViews: 69500, tiktokViews: 31700,
      weeklyXInnerCircleInteractions: [19, 24, 35, 26, 9],
    },
  ),
  creator(
    "Zoe Kim", "AI", 82, false, true, 68000, 880, 6, 3, "12 / 12",
    {
      xImpressions: 151900, youtubeViews: 48200, tiktokViews: 106300,
      weeklyXInnerCircleInteractions: [12, 21, 17, 23, 6],
    },
  ),
  creator(
    "Rina Shah", "Finance", 93, true, true, 135000, 2200, 5, 2, "8 / 10",
    {
      xImpressions: 338100, youtubeViews: 137800, tiktokViews: 63000,
      weeklyXInnerCircleInteractions: [32, 44, 52, 41, 12],
    },
  ),
  creator(
    "Alex Morgan", "Finance", 89, true, false, 96000, 1750, 0, 0, "—",
    {
      xImpressions: 207400, youtubeViews: 83600, tiktokViews: 36700,
      weeklyXInnerCircleInteractions: [22, 18, 35, 28, 8],
    },
  ),
  creator(
    "Owen Cole", "Finance", 80, false, true, 51000, 760, 2, 1, "2 / 4",
    {
      xImpressions: 89400, youtubeViews: 28300, tiktokViews: 47600,
      weeklyXInnerCircleInteractions: [8, 14, 10, 9, 3],
    },
  ),
];
export const findCreator = (id: string) => creators.find((c) => c.id === id)!;
export type Note = {
  id: string;
  likeCount: number;
  topic: string;
  product: string;
  author: string;
  text: string;
  source: "Platform opinion" | "External X";
  relationship: string;
  timestamp: string;
  reference: string;
  sourceDescription: string;
};
export type ViewpointOrder = "latest" | "likes";

export function sortViewpoints(items: readonly Note[], order: ViewpointOrder = "latest") {
  return [...items].sort((a, b) => {
    if (order === "likes" && a.likeCount !== b.likeCount) return b.likeCount - a.likeCount;
    return Date.parse(b.timestamp) - Date.parse(a.timestamp);
  });
}

export const notes: Note[] = [
  {
    id: "transfer-preview",
    likeCount: 24,
    topic: "Transfer previews",
    product: "nova-wallet",
    author: "luna-chen",
    source: "Platform opinion",
    relationship: "Independent",
    timestamp: "2026-11-24T09:00:00Z",
    reference: "MOCK-OPINION:transfer-preview",
    sourceDescription:
      "Fictional platform opinion by a demo persona; not a real endorsement.",
    text: "I could see the fee before I sent the transfer. Picking the right network was the part I had to double-check.",
  },
  {
    id: "route-fees",
    likeCount: 18,
    topic: "Comparing network fees",
    product: "nova-wallet",
    author: "rina-shah",
    source: "External X",
    relationship: "Independent",
    timestamp: "2026-11-25T10:00:00Z",
    reference: "MOCK-X:route-fees",
    sourceDescription:
      "Fictional X-style discussion by a demo persona; no real post, URL or endorsement.",
    text: "The transfer preview lists the network fee on its own line. That made two routes easier to compare.",
  },
  {
    id: "tutorial-takeaways",
    likeCount: 37,
    topic: "Network choices in tutorials",
    product: "nova-wallet",
    author: "luna-chen",
    source: "Platform opinion",
    relationship: "Reward submission",
    timestamp: "2026-12-31T09:00:00Z",
    reference: "MOCK-OPINION:tutorial-takeaways",
    sourceDescription:
      "Fictional opinion linked to the future Dec 31 tutorial result snapshot; no real submission or payment.",
    text: "For the tutorial I recorded both network choices, so viewers could see where the quoted fee changes.",
  },
  {
    id: "weekly-rollover",
    likeCount: 42,
    topic: "Weekly planning",
    product: "orbit",
    author: "luna-chen",
    source: "Platform opinion",
    relationship: "Ambassador content",
    timestamp: "2026-11-27T14:00:00Z",
    reference: "MOCK-OPINION:weekly-rollover",
    sourceDescription:
      "Fictional Orbit ambassador example by a demo persona; not published content or a real endorsement.",
    text: "On Fridays I move the unfinished tasks by hand. Orbit keeps the notes attached when the week changes.",
  },
  {
    id: "handoff-context",
    likeCount: 16,
    topic: "Keeping handoff notes",
    product: "flowdesk",
    author: "evan-reed",
    source: "Platform opinion",
    relationship: "Independent",
    timestamp: "2026-11-26T09:00:00Z",
    reference: "MOCK-OPINION:handoff-context",
    sourceDescription:
      "Fictional platform opinion by a demo persona; not a real endorsement.",
    text: "The last handoff stays beside the thread, even after the owner changes.",
  },
  {
    id: "shared-tasks",
    likeCount: 9,
    topic: "Shared task deadlines",
    product: "tasknest",
    author: "maya-stone",
    source: "External X",
    relationship: "Independent",
    timestamp: "2026-11-26T11:00:00Z",
    reference: "MOCK-X:shared-tasks",
    sourceDescription:
      "Fictional X-style discussion by a demo persona; no real post, URL or endorsement.",
    text: "I can scan the due dates in one pass. I still want a clearer way to spot shared tasks.",
  },
  {
    id: "revision-view",
    likeCount: 31,
    topic: "Comparing prompt revisions",
    product: "promptforge",
    author: "iris-park",
    source: "Platform opinion",
    relationship: "Independent",
    timestamp: "2026-11-27T09:00:00Z",
    reference: "MOCK-OPINION:revision-view",
    sourceDescription:
      "Fictional platform opinion by a demo persona; not a real endorsement.",
    text: "The revision view kept the prompt and its output together for each run.",
  },
  {
    id: "paused-run",
    likeCount: 12,
    topic: "Tracing paused runs",
    product: "agentdock",
    author: "theo-lin",
    source: "External X",
    relationship: "Independent",
    timestamp: "2026-11-28T12:00:00Z",
    reference: "MOCK-X:paused-run",
    sourceDescription:
      "Fictional X-style discussion by a demo persona; no real post, URL or endorsement.",
    text: "The handoff log helped me find the step where the run paused.",
  },
  {
    id: "source-excerpt",
    likeCount: 21,
    topic: "Citing source excerpts",
    product: "synthnote",
    author: "zoe-kim",
    source: "Platform opinion",
    relationship: "Independent",
    timestamp: "2026-11-28T14:00:00Z",
    reference: "MOCK-OPINION:source-excerpt",
    sourceDescription:
      "Fictional platform opinion by a demo persona; not a real endorsement.",
    text: "The excerpt stays visible while I edit my notes, which makes attribution easier.",
  },
  {
    id: "invoice-currencies",
    likeCount: 8,
    topic: "Invoices by currency",
    product: "atlaspay",
    author: "alex-morgan",
    source: "External X",
    relationship: "Independent",
    timestamp: "2026-11-29T10:00:00Z",
    reference: "MOCK-X:invoice-currencies",
    sourceDescription:
      "Fictional X-style discussion by a demo persona; no real post, URL or endorsement.",
    text: "The invoice view groups payments by currency. I had to open the detail to check the fee.",
  },
  {
    id: "payout-schedule",
    likeCount: 14,
    topic: "Comparing payout schedules",
    product: "yieldscope",
    author: "owen-cole",
    source: "Platform opinion",
    relationship: "Independent",
    timestamp: "2026-11-30T09:00:00Z",
    reference: "MOCK-OPINION:payout-schedule",
    sourceDescription:
      "Fictional platform opinion by a demo persona; not a real endorsement.",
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
export type PlatformWork = {
  id: string;
  name: string;
  authorId: string;
  productId: string;
  campaignId?: string;
  title: string;
  views: number;
  reward: number;
  status: string;
  channel: string;
  format: "article" | "YouTube tutorial" | "YouTube community post";
  reference: string;
  description: string;
};
// Only these five fixtures belong to the USD 1,000 shared campaign pool.
export const works: PlatformWork[] = [
  {
    id: "nova-tutorial-luna",
    name: "Luna Chen",
    authorId: "luna-chen",
    productId: "nova-wallet",
    campaignId,
    title: "My first Nova transfer",
    views: 5000,
    reward: 500,
    status: "Approved",
    channel: "YouTube",
    format: "YouTube tutorial",
    reference: "MOCK-VIDEO:nova-tutorial-luna",
    description:
      "Fictional tutorial comparing transfer previews and network choices. Future Dec 31 simulated result; no real video URL or payment.",
  },
  {
    id: "nova-tutorial-rina",
    name: "Rina Shah",
    authorId: "rina-shah",
    productId: "nova-wallet",
    campaignId,
    title: "Reading a network fee",
    views: 3000,
    reward: 300,
    status: "Approved",
    channel: "YouTube",
    format: "YouTube tutorial",
    reference: "MOCK-VIDEO:nova-tutorial-rina",
    description:
      "Fictional tutorial explaining the fee breakdown. Future Dec 31 simulated result; no real video URL or payment.",
  },
  {
    id: "nova-tutorial-owen",
    name: "Owen Cole",
    authorId: "owen-cole",
    productId: "nova-wallet",
    campaignId,
    title: "Two routes, one transfer",
    views: 2000,
    reward: 200,
    status: "Approved",
    channel: "YouTube",
    format: "YouTube tutorial",
    reference: "MOCK-VIDEO:nova-tutorial-owen",
    description:
      "Fictional comparison of two transfer routes. Future Dec 31 simulated result; no real video URL or payment.",
  },
  {
    id: "nova-tutorial-evan",
    name: "Evan Reed",
    authorId: "evan-reed",
    productId: "nova-wallet",
    campaignId,
    title: "Wallet setup notes",
    views: 0,
    reward: 0,
    status: "Pending review",
    channel: "YouTube",
    format: "YouTube tutorial",
    reference: "MOCK-VIDEO:nova-tutorial-evan",
    description:
      "Fictional setup submission awaiting review in the future Dec 31 snapshot; no real upload, video URL or payment.",
  },
  {
    id: "nova-tutorial-iris",
    name: "Iris Park",
    authorId: "iris-park",
    productId: "nova-wallet",
    campaignId,
    title: "A quick payment walkthrough",
    views: 0,
    reward: 0,
    status: "Not approved",
    channel: "YouTube",
    format: "YouTube tutorial",
    reference: "MOCK-VIDEO:nova-tutorial-iris",
    description:
      "Fictional payment walkthrough not approved in the future Dec 31 snapshot; no real upload, video URL or payment.",
  },
];

// Stable collaboration links are separate from independent opinions and pending submissions.
export const creatorProductIds: Record<string, string[]> = {
  "luna-chen": ["nova-wallet", "orbit"],
  "evan-reed": ["flowdesk", "tasknest"],
  "maya-stone": [],
  "iris-park": ["promptforge", "agentdock"],
  "theo-lin": [],
  "zoe-kim": ["promptforge", "agentdock", "synthnote"],
  "rina-shah": ["nova-wallet", "atlaspay"],
  "alex-morgan": [],
  "owen-cole": ["nova-wallet"],
};

function historicalWork(
  id: string,
  authorId: string,
  productId: string,
  title: string,
  views: number,
  channel: "Article" | "YouTube community",
  description: string,
): PlatformWork {
  return {
    id,
    name: findCreator(authorId).name,
    authorId,
    productId,
    title,
    views,
    reward: 0,
    status: "Approved",
    channel,
    format: channel === "Article" ? "article" : "YouTube community post",
    reference: `MOCK-HISTORY:${id}`,
    description: `Fictional historical example: ${description} Mock metrics only; outside the current campaign pool, with no real publication or payment.`,
  };
}

export const historicalWorks: PlatformWork[] = [
  historicalWork(
    "luna-orbit-weekly-planning",
    "luna-chen",
    "orbit",
    "A weekly plan with its project notes",
    1800,
    "Article",
    "A guide to keeping project context alongside weekly tasks.",
  ),
  historicalWork(
    "luna-orbit-rollover",
    "luna-chen",
    "orbit",
    "Friday rollover without losing context",
    1200,
    "YouTube community",
    "A community checklist for moving unfinished tasks into the next week.",
  ),
  historicalWork(
    "luna-nova-transfer-checklist",
    "luna-chen",
    "nova-wallet",
    "Before you confirm a transfer",
    1600,
    "Article",
    "A historical checklist for reviewing the network, recipient and fee preview.",
  ),
  historicalWork(
    "evan-flowdesk-handoff",
    "evan-reed",
    "flowdesk",
    "A handoff with a decision trail",
    950,
    "Article",
    "A team handoff guide retaining the reason behind each decision.",
  ),
  historicalWork(
    "evan-flowdesk-inbox",
    "evan-reed",
    "flowdesk",
    "Keeping shared inbox ownership clear",
    700,
    "YouTube community",
    "An example of reviewing thread owners and handoff history.",
  ),
  historicalWork(
    "evan-tasknest-deadlines",
    "evan-reed",
    "tasknest",
    "One view of overlapping deadlines",
    1100,
    "Article",
    "A planning checklist for a small team's shared deadlines.",
  ),
  historicalWork(
    "iris-promptforge-revisions",
    "iris-park",
    "promptforge",
    "Compare two prompt revisions",
    2100,
    "Article",
    "A walkthrough comparing output changes against prompt revisions.",
  ),
  historicalWork(
    "iris-promptforge-baseline",
    "iris-park",
    "promptforge",
    "Keep a baseline for prompt experiments",
    1500,
    "YouTube community",
    "A baseline checklist for a reproducible comparison.",
  ),
  historicalWork(
    "iris-agentdock-handoffs",
    "iris-park",
    "agentdock",
    "Trace an agent handoff",
    1700,
    "Article",
    "A guide to reading run history and locating a stalled handoff.",
  ),
  historicalWork(
    "zoe-promptforge-review",
    "zoe-kim",
    "promptforge",
    "A side-by-side prompt review",
    800,
    "Article",
    "An annotated example of comparing prompt outputs.",
  ),
  historicalWork(
    "zoe-promptforge-log",
    "zoe-kim",
    "promptforge",
    "Record why a prompt changed",
    650,
    "YouTube community",
    "A checklist for documenting the intent behind a revision.",
  ),
  historicalWork(
    "zoe-agentdock-run-notes",
    "zoe-kim",
    "agentdock",
    "Write useful run notes",
    920,
    "Article",
    "A guide to retaining context across agent runs.",
  ),
  historicalWork(
    "zoe-agentdock-pauses",
    "zoe-kim",
    "agentdock",
    "Find the pause in a run",
    730,
    "YouTube community",
    "An example of locating a pause in a handoff log.",
  ),
  historicalWork(
    "zoe-synthnote-sources",
    "zoe-kim",
    "synthnote",
    "Keep source passages beside a draft",
    1250,
    "Article",
    "A research workflow using visible source excerpts.",
  ),
  historicalWork(
    "zoe-synthnote-attribution",
    "zoe-kim",
    "synthnote",
    "An attribution checklist for notes",
    880,
    "YouTube community",
    "A checklist for checking source links while revising notes.",
  ),
  historicalWork(
    "rina-nova-fee-checklist",
    "rina-shah",
    "nova-wallet",
    "Review a fee before confirming",
    1900,
    "Article",
    "A historical comparison of network fee previews.",
  ),
  historicalWork(
    "rina-nova-network-choice",
    "rina-shah",
    "nova-wallet",
    "A network selection checklist",
    1400,
    "YouTube community",
    "A recipient and network review checklist.",
  ),
  historicalWork(
    "rina-atlaspay-invoices",
    "rina-shah",
    "atlaspay",
    "Read a multi-currency invoice view",
    1800,
    "Article",
    "An invoice review guide separating currency totals and fees.",
  ),
  historicalWork(
    "rina-atlaspay-reconciliation",
    "rina-shah",
    "atlaspay",
    "A weekly invoice reconciliation",
    1300,
    "Article",
    "A checklist for reconciling payment status across currencies.",
  ),
  historicalWork(
    "owen-nova-preview",
    "owen-cole",
    "nova-wallet",
    "Read the transfer preview step by step",
    1000,
    "Article",
    "A historical guide to reviewing transfer details before confirmation.",
  ),
];

export const allWorks: PlatformWork[] = [...works, ...historicalWorks];
export const getCreatorWorks = (id: string): PlatformWork[] =>
  allWorks.filter((work) => work.authorId === id && work.status === "Approved");
export const getCreatorProducts = (id: string): Product[] =>
  (creatorProductIds[id] ?? []).flatMap((productId) =>
    products.filter((item) => item.id === productId),
  );

export const historicalCooperations = [
  {
    id: "luna-orbit-historical-cooperation",
    userId: "luna-chen",
    planId: "orbit-community-3m",
    productId: "orbit",
    status: "Accepted",
    contentCompleted: 10,
    contentTarget: 12,
    eventsCompleted: 5,
    eventsTarget: 6,
    usersCompleted: 72,
    usersTarget: 90,
    rewardUsd: 3000,
    rewardStatus: "Pending fulfillment",
  },
];

export const brands: { id: string; name: string; productIds: string[] }[] = [
  { id: "nova-labs", name: "Nova Labs", productIds: ["nova-wallet"] },
];
export const getBrandProducts = (brandId: string): Product[] =>
  (brands.find((brand) => brand.id === brandId)?.productIds ?? []).flatMap(
    (productId) => products.filter((item) => item.id === productId),
  );

export const money = (value: number) => "$" + value.toLocaleString("en-US");
export const period = "Nov 24–30, 2026";
export const snapshot = {
  id: "je-labs-demo-v2-2026-12-31",
  isMock: true,
  description:
    "Fictional product demo data, not real-world analysis or endorsements.",
  mindsharePeriod: period,
  mindshareDates: [
    "2026-11-24",
    "2026-11-25",
    "2026-11-26",
    "2026-11-27",
    "2026-11-28",
    "2026-11-29",
    "2026-11-30",
  ],
  campaignStart: "2026-12-17",
  campaignEnd: "2026-12-30",
  campaignResultDate: "2026-12-31",
  campaignResultLabel: "Future simulated result · Dec 31, 2026",
  campaignPoolUsd: 1000,
};

export type ContentCampaign = {
  id: string;
  product: string;
  title: string;
  brief: string;
  starts: string;
  ends: string;
  poolUsd: number;
  status: "open" | "pending-settlement";
};

export const contentCampaigns: ContentCampaign[] = [
  {
    id: "orbit-weekly-planning-challenge",
    product: "orbit",
    title: "Weekly planning walkthrough",
    brief: "Show how you plan a week in Orbit and carry an unfinished task into the next week in an original YouTube video.",
    starts: "2026-12-28",
    ends: "2027-01-10",
    poolUsd: 600,
    status: "open",
  },
  {
    id: campaignId,
    product: "nova-wallet",
    title: "YouTube tutorial challenge",
    brief: "Publish an original Nova Wallet walkthrough on YouTube.",
    starts: snapshot.campaignStart,
    ends: snapshot.campaignEnd,
    poolUsd: snapshot.campaignPoolUsd,
    status: "pending-settlement",
  },
];

const campaignDates = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});
export function campaignWindow(campaign: ContentCampaign) {
  const start = new Date(campaign.starts);
  const end = new Date(campaign.ends);
  if (campaign.starts.slice(0, 7) === campaign.ends.slice(0, 7)) {
    const month = start.toLocaleString("en-US", { month: "short", timeZone: "UTC" });
    return `${month} ${start.getUTCDate()}–${end.getUTCDate()}, ${end.getUTCFullYear()}`;
  }
  return `${campaignDates.format(start)} – ${campaignDates.format(end)}`;
}
