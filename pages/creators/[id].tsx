import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Info,
  MessageSquare,
} from "lucide-react";
import {
  creators,
  novemberActivityWeeks,
  findCreator,
  findProduct,
  notes,
  getCreatorWorks,
  getCreatorProducts,
  historicalCooperations,
  plans,
  money,
  snapshot,
  sortViewpoints,
  type ViewpointOrder,
  type PlatformWork,
} from "../../lib/data";
import {
  Avatar,
  Badge,
  Dialog,
  InnerCircleBadge,
  ProductMark,
  ProgressBar,
  TabBar,
  ViewpointLikes,
} from "../../components/UI";

import { PlatformIcon } from "../../components/PlatformIcon";
import { ViewpointSort } from "../../components/IndexTools";
import layout from "../../styles/Discover.module.css";
import detail from "../../styles/ProductDetail.module.css";
import directory from "../../styles/Creators.module.css";
import styles from "../../styles/CreatorProfile.module.css";

export const getStaticPaths = () => ({
  paths: creators.map((creator) => ({ params: { id: creator.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});

const profileTabs = [
  { value: "product-viewpoints", label: "Product viewpoints", icon: MessageSquare },
  { value: "platform-contributions", label: "Platform contributions", icon: BriefcaseBusiness },
];

const count = (value: number) => value.toLocaleString("en-US");
function formatSummary(works: PlatformWork[]) {
  const totals = new Map<PlatformWork["format"], number>();
  for (const work of works) totals.set(work.format, (totals.get(work.format) ?? 0) + 1);
  return Array.from(totals, ([format, total]) => `${total} ${format}${total === 1 ? "" : "s"}`).join(" · ");
}

const dateLabel = (timestamp: string) =>
  new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export default function Profile({ id }: { id: string }) {
  const router = useRouter();
  const [fragment, setFragment] = useState("");
  const activeTab = fragment === "platform-contributions" || fragment.startsWith("work-")
    ? "platform-contributions" : "product-viewpoints";
  const creator = findCreator(id);
  const { xImpressions, youtubeViews, tiktokViews, weeklyXInnerCircleInteractions } = creator.novemberActivity;
  const platformMetrics = [
    { platform: "X", unit: "Impressions", value: xImpressions },
    { platform: "YouTube", unit: "Views", value: youtubeViews },
    { platform: "TikTok", unit: "Views", value: tiktokViews },
  ] as const;
  const totalInteractions = weeklyXInnerCircleInteractions.reduce((sum, value) => sum + value, 0);
  const peakInteractions = Math.max(1, ...weeklyXInnerCircleInteractions);
  const smartShare = creator.followers ? (100 * creator.smart / creator.followers).toFixed(1) + "%" : "—";
  const fieldCreators = creators.filter((other) => other.field === creator.field);
  const rank = fieldCreators.filter((other) => other.score > creator.score).length + 1;
  const qualifiedWorks = getCreatorWorks(id);
  const partnerProducts = getCreatorProducts(id);
  const [workProduct, setWorkProduct] = useState("all");
  const workProductIds = Array.from(new Set(qualifiedWorks.map((work) => work.productId)));
  const visibleWorks = workProduct === "all" ? qualifiedWorks : qualifiedWorks.filter((work) => work.productId === workProduct);
  const [order, setOrder] = useState<ViewpointOrder>("latest");
  const creatorNotes = sortViewpoints(notes.filter((note) => note.author === id), order);
  const cooperations = historicalCooperations.filter(
    (record) => record.userId === id,
  );
  const [reference, setReference] = useState<PlatformWork | null>(null);
  const taskNumbers = creator.tasks
    .split("/")
    .map((value) => Number(value.trim()));

  useEffect(() => {
    function syncFragment() {
      const hash = window.location.hash.slice(1);
      if (hash.startsWith("work-")) setWorkProduct("all");
      setFragment(hash);
      setReference(null);
    }
    syncFragment();
    router.events.on("hashChangeComplete", syncFragment);
    window.addEventListener("hashchange", syncFragment);
    return () => {
      router.events.off("hashChangeComplete", syncFragment);
      window.removeEventListener("hashchange", syncFragment);
    };
  }, [id, router.events]);

  useEffect(() => {
    if (fragment.startsWith("work-")) {
      document.getElementById(fragment)?.scrollIntoView({ block: "start", behavior: "instant" });
    }
  }, [fragment]);

  function changeTab(value: string) {
    if (value === activeTab) return;
    void router.push(`${router.asPath.split("#")[0]}#${value}`, undefined, {
      shallow: true,
      scroll: false,
    });
  }

  return (
    <article className={`page-content ${layout.page} ${detail.page}`}>
      <Head><title>{creator.name} · Creators</title></Head>
      <Link className="back-link" href="/creators"><ArrowLeft size={15} /> All creators</Link>
      <header className={detail.header}>
        <Avatar id={id} size={60} previewName={creator.name} />
        <div>
          <p className={detail.meta}>{creator.field} · {creator.joined ? "Platform creator" : "External creator"}</p>
          <div className={directory.nameLine}>
            <h1>{creator.name}</h1>
            {creator.inner && <InnerCircleBadge />}
          </div>
        </div>
      </header>

      <TabBar tabs={profileTabs} value={activeTab} onChange={changeTab} label="Creator sections" />

      <div id="product-viewpoints" role="tabpanel" aria-labelledby="product-viewpoints-tab"
        hidden={activeTab !== "product-viewpoints"} className={styles.tabPanel}>
        <div className={layout.columns}>
          <section className={styles.section} aria-labelledby="viewpoints-title">
            <div className={styles.listHeader}>
              <h2 id="viewpoints-title">Viewpoints <span>{creatorNotes.length}</span></h2>
              <ViewpointSort value={order} onChange={setOrder} />
            </div>
            {creatorNotes.map((note) => (
              <Link className={styles.note} key={note.id}
                href={`/products/${note.product}#note-${note.id}`} scroll={false}>
                <div className={styles.productLine}>
                  <ProductMark id={note.product} size={30} />
                  <strong>{findProduct(note.product).name}</strong>
                  <ArrowUpRight size={15} />
                </div>
                <blockquote>“{note.text}”</blockquote>
                <div className={styles.byline}>
                  <time dateTime={note.timestamp}>{dateLabel(note.timestamp)}</time>
                  <span><span className="sr-only">Source: </span>{note.source === "External X" ? "External X · Mock" : note.source}</span>
                  <span><span className="sr-only">Relationship: </span>{note.relationship}</span>
                  <ViewpointLikes count={note.likeCount} />
                </div>
                {note.timestamp.startsWith(snapshot.campaignResultDate) &&
                  <small className={detail.meta}>Future demo snapshot</small>}
              </Link>
            ))}
            {!creatorNotes.length && <p className={styles.empty}>No product viewpoints on record.</p>}
          </section>
          <aside className={layout.rail}>
            <section className={styles.section} aria-labelledby="influence-title">
              <h2 id="influence-title">External influence</h2>
              <p className={detail.meta}>Demo snapshot · Dec 1, 2026</p>
              <h3 className={styles.scoreLabel}>Field influence</h3>
              <div className={detail.share}><strong>{creator.score}</strong><span>/ 100</span></div>
              <p className={detail.meta}>Ranked #{rank} of {fieldCreators.length} in {creator.field}</p>
              <div className={styles.influenceGroup}>
                <h3>Audience</h3>
                <dl className={styles.metrics}>
                  <div><dt>Total followers</dt><dd>{count(creator.followers)}</dd></div>
                  <div><dt>Smart Followers</dt><dd>{count(creator.smart)} <small>({smartShare})</small></dd></div>
                </dl>
              </div>
              <div className={styles.influenceGroup}>
                <h3>Recent activity</h3>
                <p className={detail.meta}>Nov 1–30, 2026 · Demo activity</p>
                <dl className={styles.platformMetrics}>
                  {platformMetrics.map(({ platform, unit, value }) => (
                    <div key={platform}>
                      <dt><PlatformIcon platform={platform} /> {unit}</dt>
                      <dd>{count(value)}</dd>
                    </div>
                  ))}
                </dl>
                <figure className={styles.activityChart}>
                  <figcaption>
                    <PlatformIcon platform="X" /> Inner Circle interactions
                    <strong>{count(totalInteractions)}</strong>
                  </figcaption>
                  <dl>
                    {novemberActivityWeeks.map((days, index) => (
                      <div key={days}>
                        <dt><span className="sr-only">November </span>{days}</dt>
                        <dd>
                          <span className={styles.bar} style={{ height: `${100 * weeklyXInnerCircleInteractions[index] / peakInteractions}%` }}>
                            <span>{count(weeklyXInnerCircleInteractions[index])}</span>
                          </span>
                        </dd>
                      </div>
                    ))}
                  </dl>
                </figure>
                <p className={detail.meta}>Weekly replies, quotes and reposts by Inner Circle accounts in {creator.field}.</p>
              </div>
            </section>
          </aside>
        </div>
      </div>

      <section id="platform-contributions" role="tabpanel" aria-labelledby="platform-contributions-tab"
        hidden={activeTab !== "platform-contributions"} className={styles.tabPanel}>
        {creator.joined ? (
          <div className={layout.columns}>
            <section className={styles.section}>
              <div className={styles.listHeader}>
                <h2>Qualified works <span aria-live="polite">
                  {workProduct === "all" ? qualifiedWorks.length : `${visibleWorks.length} of ${qualifiedWorks.length}`}
                </span></h2>
                {workProductIds.length > 1 && (
                  <label className="filter-label">
                    Product
                    <select className="filter-select" value={workProduct}
                      onChange={(event) => setWorkProduct(event.target.value)}>
                      <option value="all">All products</option>
                      {workProductIds.map((productId) => (
                        <option key={productId} value={productId}>{findProduct(productId).name}</option>
                      ))}
                    </select>
                  </label>
                )}
              </div>
              {visibleWorks.map((work) => (
                <article className={styles.work} key={work.id} id={`work-${work.id}`}>
                  <Link className={styles.productLine} href={`/products/${work.productId}`}>
                    <ProductMark id={work.productId} size={26} />
                    {findProduct(work.productId).name}
                  </Link>
                  <h3 className={styles.workHeading}><button type="button" className={styles.workTitle} onClick={() => setReference(work)}
                    aria-haspopup="dialog">{work.title} <ArrowUpRight size={15} /></button></h3>
                  <p className={detail.meta}>
                    {work.format === "article" ? "Article" : work.format} · {count(work.views)} {work.format === "article" ? "reads" : "views"}
                  </p>
                  {work.campaignId ? (
                    <div className={styles.result}>
                      <Link className="text-link" href={`/opportunities/${work.campaignId}`}>Content Rewards <ArrowUpRight size={14} /></Link>
                      <p>Estimated {money(work.reward)} from the shared pool · Pending settlement</p>
                      <small>{snapshot.campaignResultLabel}</small>
                    </div>
                  ) : <p className={detail.meta}>Historical work · Outside the current reward pool</p>}
                </article>
              ))}
              {!qualifiedWorks.length && <p className={styles.empty}>No qualified works on record.</p>}
            </section>
            <aside className={layout.rail}>
              <section className={styles.section}>
                <h2>Partner products <span>{partnerProducts.length}</span></h2>
                {partnerProducts.map((product) => {
                  const works = qualifiedWorks.filter((work) => work.productId === product.id);
                  return (
                    <Link key={product.id} className={styles.partner} href={`/products/${product.id}`}>
                      <ProductMark id={product.id} size={32} />
                      <div>
                        <strong>{product.name}</strong> <small>{product.field}</small>
                        <p>{works.length} qualified {works.length === 1 ? "work" : "works"}</p>
                        {works.length > 0 && <small>{formatSummary(works)}</small>}
                      </div>
                      <ArrowUpRight size={14} aria-hidden="true" />
                    </Link>
                  );
                })}
                {!partnerProducts.length && <p className={styles.empty}>No product collaborations on record.</p>}
              </section>
              <section className={styles.section}>
                <h2>Task progress</h2>
                {cooperations.length ? cooperations.map((record) => {
                  const plan = plans.find((item) => item.id === record.planId);
                  return (
                    <div className={styles.tasks} key={record.id}>
                      <div>
                        <Link className="text-link" href={`/opportunities/${record.planId}`}>
                          {findProduct(record.productId).name} · {plan?.name ?? "Community plan"} <ArrowUpRight size={14} />
                        </Link>
                        <p className={detail.meta}>{plan?.duration} · Historical · {record.status}</p>
                      </div>
                      <ProgressBar label="Content delivered" value={record.contentCompleted} max={record.contentTarget} />
                      <ProgressBar label="Community events" value={record.eventsCompleted} max={record.eventsTarget} />
                      <ProgressBar label="Valid new users" value={record.usersCompleted} max={record.usersTarget} />
                      <div className={styles.cycleReward}>
                        <strong>{money(record.rewardUsd)}</strong> per ambassador for the full cycle
                        <p>{record.rewardStatus} · Unpaid</p>
                      </div>
                    </div>
                  );
                }) : taskNumbers.length === 2 && taskNumbers.every(Number.isFinite) ? (
                  <div className={styles.tasks}>
                    <ProgressBar label="Content tasks delivered" value={taskNumbers[0]} max={taskNumbers[1]} />
                  </div>
                ) : <p className={styles.empty}>No task delivery on record.</p>}
              </section>
            </aside>
          </div>
        ) : <p className={`${detail.panel} ${detail.meta}`}>No platform collaborations on record.</p>}
      </section>

      <Dialog
        open={reference !== null}
        onClose={() => setReference(null)}
        title="Example work reference"
      >
        {reference && (
          <div className="reference-dialog">
            <Badge tone="neutral">Read-only fictional work</Badge>
            <h3>{reference.title}</h3>
            <p>{reference.description}</p>
            <dl className="detail-facts">
              <div>
                <dt>Creator</dt>
                <dd>{creator.name}</dd>
              </div>
              <div>
                <dt>Product</dt>
                <dd>
                  <Link
                    className="text-link"
                    href={`/products/${reference.productId}`}
                  >
                    {findProduct(reference.productId).name}
                    <ArrowUpRight size={14} />
                  </Link>
                </dd>
              </div>
              <div>
                <dt>Channel</dt>
                <dd>{reference.channel}</dd>
              </div>
              <div>
                <dt>Demo reference</dt>
                <dd>
                  <code>{reference.reference}</code>
                </dd>
              </div>
              <div>
                <dt>Qualification</dt>
                <dd>{reference.status}</dd>
              </div>
            </dl>
            {reference.campaignId && (
              <p className="muted">
                {snapshot.campaignResultLabel} · Estimated{" "}
                {money(reference.reward)} · Pending settlement.
              </p>
            )}
            <div className="demo-notice">
              <Info size={18} aria-hidden="true" />
              <p>
                This is a preset example, not a real publication. There is no
                original article or video URL, and no submission or payment is
                performed.
              </p>
            </div>
          </div>
        )}
      </Dialog>
    </article>
  );
}
