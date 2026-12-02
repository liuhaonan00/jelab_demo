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
  change: number | null;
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
  change: number | null,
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
    "minuteleaf", "MinuteLeaf", "Productivity",
    "Fold action items from a meeting into a shared decision log.", "MinuteLeaf Studio",
    79, 45, null, 84, "2026-11-02", 6,
    ["Decision log", "Follow-up owners"],
  ),
  product(
    "timespool", "TimeSpool", "Productivity",
    "Lay project estimates over your calendar before booking a week.", "TimeSpool Studio",
    132, 81, null, 121, "2026-10-09", 7,
    ["Time blocking", "Capacity estimates"],
  ),
  product(
    "relaypad", "RelayPad", "Productivity",
    "Pass unfinished work between shifts with an owner and a due time.", "RelayPad Studio",
    185, 120, null, 158, "2026-10-16", 8,
    ["Shift notes", "Handoff receipts"],
  ),
  product(
    "indexcabin", "IndexCabin", "Productivity",
    "Find team documents by project, owner or the words inside a file.", "IndexCabin Studio",
    238, 163, null, 195, "2026-11-02", 9,
    ["Saved searches", "Document index"],
  ),
  product(
    "boardwalk", "Boardwalk", "Productivity",
    "Arrange project milestones and see which handoffs block the next step.", "Boardwalk Studio",
    291, 210, null, 232, "2026-10-09", 10,
    ["Milestone boards", "Dependency links"],
  ),
  product(
    "clipscribe", "ClipScribe", "AI",
    "Turn recorded interviews into a speaker-labelled transcript with timestamps.", "ClipScribe Studio",
    344, 199, null, 269, "2026-10-16", 5,
    ["Speaker labels", "Timestamp search"],
  ),
  product(
    "evalbench", "EvalBench", "AI",
    "Run a fixed test set against two models and inspect changed answers.", "EvalBench Studio",
    79, 48, null, 113, "2026-11-02", 6,
    ["Test sets", "Answer diffs"],
  ),
  product(
    "contextmill", "ContextMill", "AI",
    "Test which passages a retrieval system returns for a question.", "ContextMill Studio",
    132, 86, null, 150, "2026-10-09", 7,
    ["Passage ranking", "Source previews"],
  ),
  product(
    "maskroom", "Maskroom", "AI",
    "Select an object in a photo and inspect alternative background fills.", "Maskroom Studio",
    185, 127, null, 187, "2026-10-16", 8,
    ["Object masks", "Fill variants"],
  ),
  product(
    "tonemap", "ToneMap", "AI",
    "Compare generated readings of a script with different pacing cues.", "ToneMap Studio",
    238, 172, null, 224, "2026-11-02", 9,
    ["Reading variants", "Pacing controls"],
  ),
  product(
    "labeljar", "LabelJar", "AI",
    "Group examples by label and surface items that reviewers classify differently.", "LabelJar Studio",
    291, 168, null, 261, "2026-10-09", 10,
    ["Label groups", "Disagreement review"],
  ),
  product(
    "ledgerlane", "LedgerLane", "Finance",
    "Match bank statement lines to ledger entries and flag missing references.", "LedgerLane Studio",
    344, 211, null, 105, "2026-10-16", 4,
    ["Statement imports", "Match review"],
  ),
  product(
    "billpocket", "BillPocket", "Finance",
    "Collect receipts for a trip and split each expense between participants.", "BillPocket Studio",
    79, 51, null, 142, "2026-11-02", 5,
    ["Receipt capture", "Custom splits"],
  ),
  product(
    "cashloom", "CashLoom", "Finance",
    "Map expected receipts and recurring costs onto a weekly cash forecast.", "CashLoom Studio",
    132, 90, null, 179, "2026-10-09", 6,
    ["Cash forecast", "Payment scenarios"],
  ),
  product(
    "ratecard", "RateCard", "Finance",
    "Compare currency quotes alongside fees and the amount a recipient gets.", "RateCard Studio",
    185, 133, null, 216, "2026-10-16", 7,
    ["Rate comparisons", "Fee breakdown"],
  ),
  product(
    "reservebox", "ReserveBox", "Finance",
    "Set money aside for named goals and review each envelope’s balance.", "ReserveBox Studio",
    238, 138, null, 253, "2026-11-02", 8,
    ["Goal envelopes", "Transfer history"],
  ),
  product(
    "renewlist", "RenewList", "Finance",
    "Keep renewal dates, billing intervals and receipts in one calendar.", "RenewList Studio",
    291, 179, null, 97, "2026-10-09", 9,
    ["Renewal calendar", "Receipt archive"],
  ),
  product(
    "claimtray", "ClaimTray", "Finance",
    "Collect expense evidence in a report and track which items need review.", "ClaimTray Studio",
    344, 224, null, 134, "2026-10-16", 10,
    ["Expense reports", "Receipt checks"],
  ),
  product(
    "swatchbook", "Swatchbook", "Productivity",
    "Build a shared color palette and check contrast before handoff.",
    "Chromatic Studio", 480, 297, null, 158, "2026-10-08", 5,
    ["Palette libraries", "Contrast checks"],
  ),
  product(
    "framepin", "Framepin", "Productivity",
    "Pin review comments to a frame and revisit them across revisions.",
    "Pinboard Works", 360, 232, null, 121, "2026-11-18", 4,
    ["Pinned feedback", "Version comparison"],
  ),
  product(
    "typecase", "Typecase", "AI",
    "Generate type pairings from a brief and preview them on your own copy.",
    "Letterform Studio", 160, 112, null, 136, "2026-11-26", 4,
    ["Type specimens", "Responsive previews"],
  ),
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
// Only the original comparison panel has both weeks of measured share.
export type BenchmarkProduct = Product & { change: number };
export const inBenchmark = (item: Product): item is BenchmarkProduct => item.change !== null;
export const peers = (item: Product) =>
  products.filter(inBenchmark).filter((other) => other.field === item.field);
export const total = (item: Product) =>
  peers(item).reduce((sum, p) => sum + p.count, 0);
export const share = (item: BenchmarkProduct) => (item.count * 100) / total(item);
export const previousShare = (item: BenchmarkProduct) => share(item) - item.change;
export const illustrated = (id: string) =>
  id === "nova-wallet" || id === "orbit";
// Daily counts sum to each product's weekly total. Offsets cancel within each field and across the week.
export function dailyCounts(p: BenchmarkProduct) {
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
    "Mira Holt", "Productivity", 89, true, true, 28400, 450, 1, 1, "1 / 3",
    { xImpressions: 67400, youtubeViews: 32800, tiktokViews: 19400,
      weeklyXInnerCircleInteractions: [11, 13, 17, 20, 4] },
  ),
  creator(
    "Jon Bell", "Productivity", 86, true, true, 43900, 627, 1, 1, "1 / 1",
    { xImpressions: 98400, youtubeViews: 37180, tiktokViews: 25250,
      weeklyXInnerCircleInteractions: [12, 16, 18, 27, 5] },
  ),
  creator(
    "Sara Quinn", "Productivity", 84, false, false, 59400, 804, 0, 0, "—",
    { xImpressions: 129400, youtubeViews: 41560, tiktokViews: 31100,
      weeklyXInnerCircleInteractions: [13, 19, 19, 34, 6] },
  ),
  creator(
    "Leo Grant", "Productivity", 79, false, true, 74900, 981, 1, 1, "1 / 3",
    { xImpressions: 160400, youtubeViews: 45940, tiktokViews: 36950,
      weeklyXInnerCircleInteractions: [14, 22, 20, 22, 7] },
  ),
  creator(
    "Inez Silva", "Productivity", 77, false, false, 90400, 1158, 0, 0, "—",
    { xImpressions: 191400, youtubeViews: 50320, tiktokViews: 42800,
      weeklyXInnerCircleInteractions: [15, 14, 21, 29, 8] },
  ),
  creator(
    "Finn Ward", "AI", 90, true, true, 36200, 1335, 1, 1, "1 / 3",
    { xImpressions: 83000, youtubeViews: 54700, tiktokViews: 48650,
      weeklyXInnerCircleInteractions: [16, 17, 22, 36, 4] },
  ),
  creator(
    "Nadia Ali", "AI", 86, true, true, 51700, 1512, 1, 1, "1 / 3",
    { xImpressions: 114000, youtubeViews: 59080, tiktokViews: 22000,
      weeklyXInnerCircleInteractions: [17, 20, 23, 24, 5] },
  ),
  creator(
    "Hugo Park", "AI", 84, false, false, 67200, 1689, 0, 0, "—",
    { xImpressions: 145000, youtubeViews: 63460, tiktokViews: 27850,
      weeklyXInnerCircleInteractions: [18, 23, 24, 31, 6] },
  ),
  creator(
    "Talia Ross", "AI", 80, false, true, 82700, 566, 1, 1, "1 / 3",
    { xImpressions: 176000, youtubeViews: 67840, tiktokViews: 33700,
      weeklyXInnerCircleInteractions: [19, 15, 25, 38, 7] },
  ),
  creator(
    "Ben Ito", "AI", 78, false, true, 28500, 743, 1, 1, "1 / 3",
    { xImpressions: 67600, youtubeViews: 34420, tiktokViews: 39550,
      weeklyXInnerCircleInteractions: [11, 18, 26, 26, 8] },
  ),
  creator(
    "Cleo West", "AI", 75, false, false, 44000, 920, 0, 0, "—",
    { xImpressions: 98600, youtubeViews: 38800, tiktokViews: 45400,
      weeklyXInnerCircleInteractions: [12, 21, 27, 33, 4] },
  ),
  creator(
    "Amir Noor", "Finance", 91, true, true, 59500, 1097, 1, 1, "1 / 3",
    { xImpressions: 129600, youtubeViews: 43180, tiktokViews: 51250,
      weeklyXInnerCircleInteractions: [13, 13, 28, 21, 5] },
  ),
  creator(
    "Ella Frost", "Finance", 87, true, true, 75000, 1274, 1, 1, "1 / 3",
    { xImpressions: 160600, youtubeViews: 47560, tiktokViews: 24600,
      weeklyXInnerCircleInteractions: [14, 16, 29, 28, 6] },
  ),
  creator(
    "Luis Vega", "Finance", 85, false, true, 90500, 1451, 1, 1, "1 / 1",
    { xImpressions: 191600, youtubeViews: 51940, tiktokViews: 30450,
      weeklyXInnerCircleInteractions: [15, 19, 17, 35, 7] },
  ),
  creator(
    "Anika Rao", "Finance", 83, false, false, 36300, 1628, 0, 0, "—",
    { xImpressions: 83200, youtubeViews: 56320, tiktokViews: 36300,
      weeklyXInnerCircleInteractions: [16, 22, 18, 23, 8] },
  ),
  creator(
    "Oscar Finch", "Finance", 78, false, true, 51800, 505, 1, 1, "1 / 3",
    { xImpressions: 114200, youtubeViews: 60700, tiktokViews: 42150,
      weeklyXInnerCircleInteractions: [17, 14, 19, 30, 4] },
  ),
  creator(
    "Yara Cole", "Finance", 76, false, true, 67300, 682, 1, 1, "1 / 1",
    { xImpressions: 145200, youtubeViews: 65080, tiktokViews: 48000,
      weeklyXInnerCircleInteractions: [18, 17, 20, 37, 5] },
  ),
  creator(
    "Jules Lang", "Finance", 74, false, false, 82800, 859, 0, 0, "—",
    { xImpressions: 176200, youtubeViews: 69460, tiktokViews: 21350,
      weeklyXInnerCircleInteractions: [19, 20, 21, 25, 6] },
  ),
  creator(
    "Ada Brooks", "Productivity", 91, true, true, 78000, 1450, 3, 2, "3 / 4",
    { xImpressions: 182400, youtubeViews: 63400, tiktokViews: 28100,
      weeklyXInnerCircleInteractions: [15, 21, 18, 29, 7] },
  ),
  creator(
    "Nico Vale", "AI", 85, false, true, 46000, 830, 2, 1, "2 / 2",
    { xImpressions: 102800, youtubeViews: 49500, tiktokViews: 21700,
      weeklyXInnerCircleInteractions: [9, 16, 12, 19, 4] },
  ),
  creator(
    "Mei Tan", "Productivity", 83, true, false, 58000, 1040, 0, 0, "—",
    { xImpressions: 128900, youtubeViews: 38600, tiktokViews: 42100,
      weeklyXInnerCircleInteractions: [11, 18, 16, 22, 6] },
  ),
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
    id: "minuteleaf-meeting-decisions", likeCount: 13, topic: "Decision log",
    product: "minuteleaf", author: "mira-holt", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-24T10:00:00Z",
    reference: "MOCK-OPINION:minuteleaf-meeting-decisions",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "The owner stayed on the decision when I moved it into next week’s agenda.",
  },
  {
    id: "timespool-calendar-blocks", likeCount: 26, topic: "Time blocking",
    product: "timespool", author: "jon-bell", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-25T10:00:00Z",
    reference: "MOCK-OPINION:timespool-calendar-blocks",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "Moving a two-hour block made the overloaded afternoon obvious before I invited anyone.",
  },
  {
    id: "relaypad-shift-handoffs", likeCount: 39, topic: "Shift notes",
    product: "relaypad", author: "sara-quinn", source: "External X",
    relationship: "Independent", timestamp: "2026-11-26T10:00:00Z",
    reference: "MOCK-X:relaypad-shift-handoffs",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "The handoff receipt told me the next shift had actually opened the note.",
  },
  {
    id: "indexcabin-document-search", likeCount: 52, topic: "Saved searches",
    product: "indexcabin", author: "leo-grant", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-27T10:00:00Z",
    reference: "MOCK-OPINION:indexcabin-document-search",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "I found the invoice template by its owner even though I had forgotten its filename.",
  },
  {
    id: "boardwalk-project-dependencies", likeCount: 65, topic: "Milestone boards",
    product: "boardwalk", author: "inez-silva", source: "External X",
    relationship: "Independent", timestamp: "2026-11-28T10:00:00Z",
    reference: "MOCK-X:boardwalk-project-dependencies",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "Moving the review date also showed which two handoffs I needed to renegotiate.",
  },
  {
    id: "clipscribe-speaker-transcripts", likeCount: 25, topic: "Speaker labels",
    product: "clipscribe", author: "finn-ward", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-29T10:00:00Z",
    reference: "MOCK-OPINION:clipscribe-speaker-transcripts",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "Clicking a sentence took me back to the pause I wanted to hear before quoting it.",
  },
  {
    id: "evalbench-model-evaluation", likeCount: 38, topic: "Test sets",
    product: "evalbench", author: "nadia-ali", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-30T10:00:00Z",
    reference: "MOCK-OPINION:evalbench-model-evaluation",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "Keeping the questions fixed let me see which answers regressed after the model change.",
  },
  {
    id: "contextmill-source-retrieval", likeCount: 51, topic: "Passage ranking",
    product: "contextmill", author: "hugo-park", source: "External X",
    relationship: "Independent", timestamp: "2026-11-24T10:00:00Z",
    reference: "MOCK-X:contextmill-source-retrieval",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "The preview showed that the wrong paragraph ranked first even though the document was right.",
  },
  {
    id: "maskroom-image-cleanup", likeCount: 64, topic: "Object masks",
    product: "maskroom", author: "talia-ross", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-25T10:00:00Z",
    reference: "MOCK-OPINION:maskroom-image-cleanup",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "The second fill kept the shadow under the chair; the first made it look suspended.",
  },
  {
    id: "tonemap-voice-direction", likeCount: 24, topic: "Reading variants",
    product: "tonemap", author: "ben-ito", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-26T10:00:00Z",
    reference: "MOCK-OPINION:tonemap-voice-direction",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "I kept the original take for the opening and used the slower read for the instructions.",
  },
  {
    id: "labeljar-training-examples", likeCount: 37, topic: "Label groups",
    product: "labeljar", author: "cleo-west", source: "External X",
    relationship: "Independent", timestamp: "2026-11-27T10:00:00Z",
    reference: "MOCK-X:labeljar-training-examples",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "Reviewing the disputed examples first helped us write a clearer boundary between two labels.",
  },
  {
    id: "ledgerlane-statement-matching", likeCount: 50, topic: "Statement imports",
    product: "ledgerlane", author: "amir-noor", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-28T10:00:00Z",
    reference: "MOCK-OPINION:ledgerlane-statement-matching",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "I caught the duplicate because the second statement line pointed to an already matched entry.",
  },
  {
    id: "billpocket-shared-expenses", likeCount: 63, topic: "Receipt capture",
    product: "billpocket", author: "ella-frost", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-29T10:00:00Z",
    reference: "MOCK-OPINION:billpocket-shared-expenses",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "I could leave one traveler out of the dinner split without changing the rest of the trip.",
  },
  {
    id: "cashloom-cash-forecasts", likeCount: 23, topic: "Cash forecast",
    product: "cashloom", author: "luis-vega", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-30T10:00:00Z",
    reference: "MOCK-OPINION:cashloom-cash-forecasts",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "Moving one receipt into next week exposed the gap between payroll and the next payment.",
  },
  {
    id: "ratecard-currency-quotes", likeCount: 36, topic: "Rate comparisons",
    product: "ratecard", author: "anika-rao", source: "External X",
    relationship: "Independent", timestamp: "2026-11-24T10:00:00Z",
    reference: "MOCK-X:ratecard-currency-quotes",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "The higher headline rate left less at the other end once I included the flat fee.",
  },
  {
    id: "reservebox-savings-goals", likeCount: 49, topic: "Goal envelopes",
    product: "reservebox", author: "oscar-finch", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-25T10:00:00Z",
    reference: "MOCK-OPINION:reservebox-savings-goals",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "Separating the repair fund from the holiday envelope made the planned transfer easier to check.",
  },
  {
    id: "renewlist-recurring-bills", likeCount: 62, topic: "Renewal calendar",
    product: "renewlist", author: "yara-cole", source: "Platform opinion",
    relationship: "Product partner", timestamp: "2026-11-26T10:00:00Z",
    reference: "MOCK-OPINION:renewlist-recurring-bills",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "Switching to annual totals made the small monthly tools easier to compare.",
  },
  {
    id: "claimtray-expense-claims", likeCount: 22, topic: "Expense reports",
    product: "claimtray", author: "jules-lang", source: "External X",
    relationship: "Independent", timestamp: "2026-11-27T10:00:00Z",
    reference: "MOCK-X:claimtray-expense-claims",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "The missing receipt flag stayed on one line, so the rest of the report could still be checked.",
  },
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
  {
    id: "swatch-button-contrast", likeCount: 54, topic: "Button contrast",
    product: "swatchbook", author: "ada-brooks",
    source: "Platform opinion", relationship: "Product partner",
    timestamp: "2026-11-26T10:00:00Z", reference: "MOCK-OPINION:swatch-button-contrast",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "The label still passed on white, but the hover color failed. Seeing both states side by side helped me catch it before handoff.",
  },
  {
    id: "swatch-muted-labels", likeCount: 36, topic: "Secondary labels",
    product: "swatchbook", author: "mei-tan",
    source: "External X", relationship: "Independent",
    timestamp: "2026-11-28T10:00:00Z", reference: "MOCK-X:swatch-muted-labels",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "Our muted labels looked fine on the palette board. Checking them against the actual card background changed which gray I picked.",
  },
  {
    id: "swatch-palette-names", likeCount: 19, topic: "Palette handoff",
    product: "swatchbook", author: "nico-vale",
    source: "Platform opinion", relationship: "Independent",
    timestamp: "2026-11-29T10:00:00Z", reference: "MOCK-OPINION:swatch-palette-names",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "The names survive the handoff. I could ask for the warning color by name instead of pasting another hex value into the review.",
  },
  {
    id: "framepin-revision-pins", likeCount: 31, topic: "Reviewing revisions",
    product: "framepin", author: "ada-brooks",
    source: "Platform opinion", relationship: "Product partner",
    timestamp: "2026-11-27T10:00:00Z", reference: "MOCK-OPINION:framepin-revision-pins",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "I reopened the same pin on the second frame to check the fix. It saved me from comparing screenshots in two windows.",
  },
  {
    id: "framepin-crop", likeCount: 22, topic: "Crop feedback",
    product: "framepin", author: "mei-tan",
    source: "External X", relationship: "Independent",
    timestamp: "2026-11-30T10:00:00Z", reference: "MOCK-X:framepin-crop",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "Pinning the corner I wanted to keep made my crop feedback much clearer than a long comment under the image.",
  },
  {
    id: "typecase-real-copy", likeCount: 47, topic: "Type at mobile widths",
    product: "typecase", author: "nico-vale",
    source: "Platform opinion", relationship: "Product partner",
    timestamp: "2026-11-27T10:00:00Z", reference: "MOCK-OPINION:typecase-real-copy",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "Both pairs looked good in the specimen. With our longest headline at phone width, only one left the last word on the same line.",
  },
  {
    id: "typecase-digits", likeCount: 25, topic: "Comparing numerals",
    product: "typecase", author: "mei-tan",
    source: "External X", relationship: "Independent",
    timestamp: "2026-11-29T10:00:00Z", reference: "MOCK-X:typecase-digits",
    sourceDescription: "Fictional X-style discussion by a demo persona.",
    text: "I used a row of prices as the sample. It was easier to spot the narrow numerals there than in a paragraph.",
  },
  {
    id: "orbit-review-notes", likeCount: 29, topic: "Design review notes",
    product: "orbit", author: "ada-brooks",
    source: "Platform opinion", relationship: "Independent",
    timestamp: "2026-11-28T10:00:00Z", reference: "MOCK-OPINION:orbit-review-notes",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "I carried a review into Monday with its palette decisions attached. The next designer could see why we had changed the accent color.",
  },
  {
    id: "agentdock-review-steps", likeCount: 17, topic: "Review checkpoints",
    product: "agentdock", author: "nico-vale",
    source: "Platform opinion", relationship: "Independent",
    timestamp: "2026-11-28T10:00:00Z", reference: "MOCK-OPINION:agentdock-review-steps",
    sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "Pausing the image workflow before export gave me a chance to check the crop on the draft.",
  },
  {
    id: "minuteleaf-actions", likeCount: 38, topic: "Following up after a meeting",
    product: "minuteleaf", author: "luna-chen", source: "Platform opinion",
    relationship: "Independent", timestamp: "2026-11-30T12:00:00Z",
    reference: "MOCK-OPINION:minuteleaf-actions", sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "I opened Friday’s decision from the weekly plan and could still see who promised the follow-up.",
  },
  {
    id: "evalbench-baselines", likeCount: 49, topic: "Baseline results",
    product: "evalbench", author: "iris-park", source: "Platform opinion",
    relationship: "Independent", timestamp: "2026-11-30T12:00:00Z",
    reference: "MOCK-OPINION:evalbench-baselines", sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "The retained baseline let me replay only the failed questions after changing the instructions.",
  },
  {
    id: "ledgerlane-rounding", likeCount: 34, topic: "Rounding differences",
    product: "ledgerlane", author: "rina-shah", source: "Platform opinion",
    relationship: "Independent", timestamp: "2026-11-30T12:00:00Z",
    reference: "MOCK-OPINION:ledgerlane-rounding", sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "The match view kept the one-cent difference visible until I checked the statement line.",
  },
  {
    id: "claimtray-receipts", likeCount: 21, topic: "Receipt checks",
    product: "claimtray", author: "owen-cole", source: "Platform opinion",
    relationship: "Independent", timestamp: "2026-11-30T12:00:00Z",
    reference: "MOCK-OPINION:claimtray-receipts", sourceDescription: "Fictional platform opinion by a demo persona.",
    text: "I attached the missing receipt to a single expense and the report total stayed the same.",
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
  "mira-holt": ["minuteleaf"],
  "jon-bell": ["timespool"],
  "sara-quinn": [],
  "leo-grant": ["indexcabin"],
  "inez-silva": [],
  "finn-ward": ["clipscribe"],
  "nadia-ali": ["evalbench"],
  "hugo-park": [],
  "talia-ross": ["maskroom"],
  "ben-ito": ["tonemap"],
  "cleo-west": [],
  "amir-noor": ["ledgerlane"],
  "ella-frost": ["billpocket"],
  "luis-vega": ["cashloom"],
  "anika-rao": [],
  "oscar-finch": ["reservebox"],
  "yara-cole": ["renewlist"],
  "jules-lang": [],
  "ada-brooks": ["swatchbook", "framepin"],
  "nico-vale": ["typecase"],
  "mei-tan": [],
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
  historicalWork("minuteleaf-field-guide", "mira-holt", "minuteleaf",
    "Decision log in MinuteLeaf", 680, "Article",
    "A worked example of meeting decisions using MinuteLeaf."),
  historicalWork("timespool-field-guide", "jon-bell", "timespool",
    "Time blocking in TimeSpool", 815, "YouTube community",
    "A worked example of calendar blocks using TimeSpool."),
  historicalWork("indexcabin-field-guide", "leo-grant", "indexcabin",
    "Saved searches in IndexCabin", 1085, "YouTube community",
    "A worked example of document search using IndexCabin."),
  historicalWork("clipscribe-field-guide", "finn-ward", "clipscribe",
    "Speaker labels in ClipScribe", 1355, "YouTube community",
    "A worked example of speaker transcripts using ClipScribe."),
  historicalWork("evalbench-field-guide", "nadia-ali", "evalbench",
    "Test sets in EvalBench", 1490, "Article",
    "A worked example of model evaluation using EvalBench."),
  historicalWork("maskroom-field-guide", "talia-ross", "maskroom",
    "Object masks in Maskroom", 1760, "Article",
    "A worked example of image cleanup using Maskroom."),
  historicalWork("tonemap-field-guide", "ben-ito", "tonemap",
    "Reading variants in ToneMap", 1895, "YouTube community",
    "A worked example of voice direction using ToneMap."),
  historicalWork("ledgerlane-field-guide", "amir-noor", "ledgerlane",
    "Statement imports in LedgerLane", 915, "YouTube community",
    "A worked example of statement matching using LedgerLane."),
  historicalWork("billpocket-field-guide", "ella-frost", "billpocket",
    "Receipt capture in BillPocket", 1050, "Article",
    "A worked example of shared expenses using BillPocket."),
  historicalWork("cashloom-field-guide", "luis-vega", "cashloom",
    "Cash forecast in CashLoom", 1185, "YouTube community",
    "A worked example of cash forecasts using CashLoom."),
  historicalWork("reservebox-field-guide", "oscar-finch", "reservebox",
    "Goal envelopes in ReserveBox", 1455, "YouTube community",
    "A worked example of savings goals using ReserveBox."),
  historicalWork("renewlist-field-guide", "yara-cole", "renewlist",
    "Renewal calendar in RenewList", 1590, "Article",
    "A worked example of recurring bills using RenewList."),
  historicalWork("ada-swatch-states", "ada-brooks", "swatchbook",
    "Check contrast across button states", 1650, "Article",
    "A worked example testing default, pressed and hover colors."),
  historicalWork("ada-swatch-handoff", "ada-brooks", "swatchbook",
    "Hand off a named palette", 940, "YouTube community",
    "A walkthrough of sharing named swatches with a second designer."),
  historicalWork("ada-framepin-revision", "ada-brooks", "framepin",
    "Close a review pin on the next revision", 1180, "Article",
    "A review checklist following one comment from first draft to sign-off."),
  historicalWork("nico-typecase-headlines", "nico-vale", "typecase",
    "Stress-test a headline at phone width", 1370, "Article",
    "A specimen comparing two type pairs using the same long headline."),
  historicalWork("nico-typecase-numbers", "nico-vale", "typecase",
    "Build a price-table specimen", 830, "YouTube community",
    "A side-by-side preview of numeral widths in a three-column price table."),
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
    id: "ledgerlane-match-review", product: "ledgerlane",
    title: "Statement matching walkthrough",
    brief: "Publish an original YouTube walkthrough that matches three fictional statement lines and explains how to spot a duplicate.",
    starts: "2026-12-24", ends: "2027-01-07", poolUsd: 650, status: "open",
  },
  {
    id: "swatchbook-contrast-challenge", product: "swatchbook",
    title: "Color contrast walkthrough",
    brief: "Record an original YouTube walkthrough that tests a button in two states and shows the palette change that fixes a contrast issue.",
    starts: "2026-12-22", ends: "2027-01-05", poolUsd: 750, status: "open",
  },
  {
    id: "agentdock-review-challenge", product: "agentdock",
    title: "Workflow checkpoint demo",
    brief: "Publish an original YouTube demo showing where you pause an AgentDock workflow, inspect its output and resume the run.",
    starts: "2026-12-29", ends: "2027-01-12", poolUsd: 800, status: "open",
  },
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
