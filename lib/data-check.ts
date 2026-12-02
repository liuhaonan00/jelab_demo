import {
  allWorks,
  brands,
  campaignId,
  contentCampaigns,
  creatorProductIds,
  creators,
  dailyCounts,
  fields,
  findCreator,
  findProduct,
  getBrandProducts,
  getCreatorProducts,
  getCreatorWorks,
  historicalCooperations,
  historicalWorks,
  illustrated,
  inBenchmark,
  money,
  notes,
  peers,
  period,
  plans,
  previousShare,
  products,
  share,
  snapshot,
  total,
  works,
} from "./data";

/** Pure fixture checks. No persistence, network, live analysis or payment. */
export function checkData() {
  let checks = 0;
  function assert(condition: boolean, message: string): asserts condition {
    checks++;
    if (!condition) throw new Error(`Mock data check failed: ${message}`);
  }
  const sum = (values: number[]) => values.reduce((a, b) => a + b, 0);
  const unique = (values: string[]) => new Set(values).size === values.length;
  const close = (a: number, b: number) => Math.abs(a - b) < 1e-9;
  const productMetrics: [string, number, number][] = [
    ["orbit", 400, 5],
    ["flowdesk", 350, -5],
    ["tasknest", 250, 0],
    ["promptforge", 1000, 10],
    ["agentdock", 600, -5],
    ["synthnote", 400, -5],
    ["nova-wallet", 900, 5],
    ["atlaspay", 700, 5],
    ["yieldscope", 400, -10],
  ];
  const creatorMetrics: [string, number, number, number, boolean][] = [
    ["ada-brooks", 91, 3, 2, true],
    ["nico-vale", 85, 2, 1, true],
    ["mei-tan", 83, 0, 0, false],
    ["luna-chen", 92, 4, 2, true],
    ["evan-reed", 87, 3, 2, true],
    ["maya-stone", 81, 0, 0, false],
    ["iris-park", 94, 3, 2, true],
    ["theo-lin", 88, 0, 0, false],
    ["zoe-kim", 82, 6, 3, true],
    ["rina-shah", 93, 5, 2, true],
    ["alex-morgan", 89, 0, 0, false],
    ["owen-cole", 80, 2, 1, true],
  ];
  assert(
    products.filter(inBenchmark).length === productMetrics.length,
    "all benchmark products covered by fixed metric checks",
  );
  assert(
    unique(products.map((p) => p.id)) && unique(creators.map((c) => c.id)),
    "unique entity IDs",
  );
  assert(fields.join(",") === "Productivity,AI,Finance", "catalog fields");
  assert(
    snapshot.isMock && snapshot.mindsharePeriod === period,
    "explicit mock snapshot",
  );
  assert(
    period === "Nov 24–30, 2026" && snapshot.mindshareDates.length === 7,
    "fixed seven-day period",
  );
  assert(unique(snapshot.mindshareDates), "unique comparison dates");
  productMetrics.forEach(([id, count, change]) => {
    const p = findProduct(id);
    assert(
      !!p && inBenchmark(p) && p.count === count && p.change === change,
      `${id} original metrics`,
    );
    const days = dailyCounts(p);
    assert(
      Number.isInteger(p.weeklyUniqueAuthors) && p.weeklyUniqueAuthors > 0 && p.weeklyUniqueAuthors <= p.count,
      `${id} distinct weekly accounts fit within valid discussion count`,
    );
    assert(
      days.length === 7 && days.every((n) => Number.isInteger(n) && n >= 0),
      `${id} seven nonnegative daily counts`,
    );
    assert(
      sum(days) === p.count,
      `${id} daily counts reconcile with weekly total`,
    );
    assert(
      close(previousShare(p), share(p) - p.change),
      `${id} percentage-point change`,
    );
  });
  fields.forEach((field) => {
    const catalog = products.filter((p) => p.field === field);
    const group = catalog.filter(inBenchmark);
    assert(
      catalog.length === 10 && group.length === 3 &&
        creators.filter((c) => c.field === field).length === 10,
      `${field} ten products and ten creator profiles, three benchmark products`,
    );
    assert(catalog.map((p) => p.rank).sort((a,b) => a-b).every((rank, i) => rank === i + 1),
      `${field} complete trending ranks`);
    for (const product of catalog) {
      assert(product.weeklyUniqueAuthors > 0 && product.weeklyUniqueAuthors <= product.count,
        `${product.id} plausible distinct authors`);
      assert(notes.some((note) => note.product === product.id), `${product.id} linked viewpoint`);
    }
    assert(
      close(sum(group.map(share)), 100) &&
        close(sum(group.map(previousShare)), 100),
      `${field} current and previous share totals`,
    );
    assert(
      peers(group[0]).length === 3 &&
        total(group[0]) === sum(group.map((p) => p.count)),
      `${field} scoped denominator`,
    );
    for (let day = 0; day < 7; day++) {
      const denominator = sum(group.map((p) => dailyCounts(p)[day]));
      assert(
        denominator > 0 &&
          close(
            sum(group.map((p) => (dailyCounts(p)[day] / denominator) * 100)),
            100,
          ),
        `${field} day ${day + 1} reasonable shared denominator`,
      );
    }
  });
  const nova = findProduct("nova-wallet");
  assert(inBenchmark(nova), "Nova belongs to the Finance benchmark");
  assert(
    nova.count === 900 &&
      total(nova) === 2000 &&
      share(nova) === 45 &&
      previousShare(nova) === 40,
    "Nova 900/2000, 45%, +5pp",
  );
  assert(
    products
      .filter((p) => illustrated(p.id))
      .map((p) => p.id)
      .join(",") === "orbit,nova-wallet",
    "two illustrated products",
  );
  assert(
    unique(allWorks.map((w) => w.id)) &&
      allWorks.length === works.length + historicalWorks.length,
    "unique stable work IDs and complete combined collection",
  );
  allWorks.forEach((work) => {
    const author = findCreator(work.authorId);
    assert(
      !!author && author.joined && work.name === author.name,
      `${work.id} joined author`,
    );
    assert(!!findProduct(work.productId), `${work.id} valid product`);
    assert(
      work.views >= 0 && work.reward >= 0 && Number.isInteger(work.views),
      `${work.id} nonnegative metrics`,
    );
    assert(
      work.reference.startsWith("MOCK-") && !/https?:\/\//.test(work.reference),
      `${work.id} fictional reference, not a video URL`,
    );
    assert(
      work.description.includes("Fictional") &&
        work.description.includes("payment"),
      `${work.id} clear demo/payment boundary`,
    );
  });
  assert(
    works.length === 5 && campaignId === "nova-tutorial-challenge",
    "original campaign ID and five submissions",
  );
  assert(
    works.map((w) => w.name).join(",") ===
      "Luna Chen,Rina Shah,Owen Cole,Evan Reed,Iris Park",
    "original campaign authors and order",
  );
  assert(
    works.map((w) => w.views).join(",") === "5000,3000,2000,0,0",
    "original campaign view counts",
  );
  assert(
    works.map((w) => w.reward).join(",") === "500,300,200,0,0",
    "original campaign rewards",
  );
  assert(
    works.map((w) => w.status).join(",") ===
      "Approved,Approved,Approved,Pending review,Not approved",
    "original campaign statuses",
  );
  assert(
    works.every(
      (w) =>
        w.campaignId === campaignId &&
        w.productId === nova.id &&
        w.channel === "YouTube",
    ),
    "stable campaign association and channel",
  );
  const approved = works.filter((w) => w.status === "Approved");
  assert(unique([...contentCampaigns, ...plans].map((item) => item.id)), "unique opportunity routes");
  for (const campaign of contentCampaigns) {
    assert(!!findProduct(campaign.product) && campaign.poolUsd > 0, `${campaign.id} valid brief and pool`);
    assert(campaign.starts <= campaign.ends && campaign.starts <= snapshot.campaignResultDate &&
      (campaign.status === "open") === (campaign.ends >= snapshot.campaignResultDate),
      `${campaign.id} status matches snapshot date`);
  }
  assert(
    approved.length === 3 && sum(approved.map((w) => w.views)) === 10000,
    "three eligible submissions and 10000 views",
  );
  assert(
    sum(works.map((w) => w.reward)) === 1000 &&
      snapshot.campaignPoolUsd === 1000,
    "fixed USD 1000 pool",
  );
  approved.forEach((w) =>
    assert(
      w.reward === (w.views / 10000) * 1000,
      `${w.id} proportional reward`,
    ),
  );
  assert(
    historicalWorks.every(
      (w) => !w.campaignId && w.reward === 0 && w.status === "Approved",
    ),
    "history never expands current campaign pool",
  );
  assert(
    snapshot.campaignStart === "2026-12-17" &&
      snapshot.campaignEnd === "2026-12-30" &&
      snapshot.campaignResultDate === "2026-12-31",
    "fixed campaign and future result dates",
  );
  creatorMetrics.forEach(([id, score, workCount, partnerCount, joined]) => {
    const c = findCreator(id);
    assert(
      !!c &&
        c.score === score &&
        c.works === workCount &&
        c.partners === partnerCount &&
        c.joined === joined,
      `${id} original profile metrics`,
    );
  });
  creators.forEach((c) => {
    const { id, joined } = c;
    assert(notes.some((note) => note.author === id), `${id} linked viewpoint`);
    assert(
      getCreatorWorks(id).length === c.works &&
        getCreatorProducts(id).length === c.partners,
      `${id} works and partners reconcile`,
    );
    assert(unique(creatorProductIds[id]), `${id} unique collaboration links`);
    assert(
      getCreatorProducts(id).every(
        (p) => id === "luna-chen" || p.field === c.field,
      ),
      `${id} field-appropriate collaborations`,
    );
    if (!joined)
      assert(
        allWorks.every((w) => w.authorId !== id),
        `${id} no platform submissions before onboarding`,
      );
  });
  assert(
    getCreatorProducts("luna-chen")
      .map((p) => p.id)
      .join(",") === "nova-wallet,orbit",
    "Luna Nova/Orbit collaboration mapping",
  );
  assert(
    works.filter((w) => w.authorId === "luna-chen").length === 1 &&
      historicalWorks.filter((w) => w.authorId === "luna-chen").length === 3,
    "Luna one current plus three historical works",
  );
  assert(
    historicalWorks.every((w) =>
      creatorProductIds[w.authorId].includes(w.productId),
    ),
    "historical works use collaboration products",
  );
  assert(unique(notes.map((note) => note.id)), "unique note IDs");
  notes.forEach((note) => {
    assert(Number.isSafeInteger(note.likeCount) && note.likeCount >= 0, `${note.id} valid like count`);
    assert(
      !!findProduct(note.product) && !!findCreator(note.author),
      `${note.id} valid note links`,
    );
    assert(
      ["Platform opinion", "External X"].includes(note.source) &&
        !!note.relationship,
      `${note.id} source separate from relationship`,
    );
    assert(
      Number.isFinite(Date.parse(note.timestamp)),
      `${note.id} valid timestamp`,
    );
    assert(
      note.reference.startsWith(
        note.source === "External X" ? "MOCK-X:" : "MOCK-OPINION:",
      ) && !/https?:\/\//.test(note.reference),
      `${note.id} explicit fictional reference`,
    );
    assert(
      note.sourceDescription.includes("Fictional"),
      `${note.id} fictional source disclosure`,
    );
  });
  assert(
    JSON.stringify(plans) ===
      JSON.stringify([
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
      ]),
    "unchanged plans and KPIs",
  );
  assert(
    historicalCooperations.length === 1,
    "only the required historical cooperation; Nova initially has no applications",
  );
  const cooperation = historicalCooperations[0];
  const plan = plans.find((p) => p.id === cooperation.planId);
  assert(
    cooperation.userId === "luna-chen" &&
      cooperation.productId === "orbit" &&
      cooperation.status === "Accepted",
    "Luna accepted Orbit history",
  );
  assert(
    cooperation.contentCompleted === 10 &&
      cooperation.contentTarget === 12 &&
      cooperation.eventsCompleted === 5 &&
      cooperation.eventsTarget === 6 &&
      cooperation.usersCompleted === 72 &&
      cooperation.usersTarget === 90,
    "Orbit 10/12, 5/6, 72/90",
  );
  assert(
    !!plan &&
      plan.product === cooperation.productId &&
      plan.posts === cooperation.contentTarget &&
      plan.events === cooperation.eventsTarget &&
      plan.users === cooperation.usersTarget &&
      plan.reward === cooperation.rewardUsd,
    "historical cooperation reconciles with plan",
  );
  assert(
    cooperation.rewardUsd === 3000 &&
      cooperation.rewardStatus === "Pending fulfillment",
    "Orbit USD 3000 pending fulfillment, not paid",
  );
  assert(
    brands.length === 1 &&
      brands[0].id === "nova-labs" &&
      brands[0].name === "Nova Labs",
    "Nova Labs stable brand identity",
  );
  assert(
    getBrandProducts("nova-labs")
      .map((p) => p.id)
      .join(",") === "nova-wallet",
    "brand product mapping",
  );
  assert(
    getCreatorWorks("unknown").length === 0 &&
      getCreatorProducts("unknown").length === 0 &&
      getBrandProducts("unknown").length === 0,
    "unknown selector IDs safely return empty lists",
  );
  assert(money(1000) === "$1,000", "legacy money formatter");
  return {
    checks,
    products: products.length,
    creators: creators.length,
    notes: notes.length,
    campaignWorks: works.length,
    historicalWorks: historicalWorks.length,
    approvedWorks: sum(creators.map((c) => getCreatorWorks(c.id).length)),
    campaignPoolUsd: sum(works.map((w) => w.reward)),
    lunaWorks: getCreatorWorks("luna-chen").length,
    lunaProducts: getCreatorProducts("luna-chen").map((p) => p.name),
    novaShare: share(nova),
    novaPreviousShare: previousShare(nova),
  };
}
