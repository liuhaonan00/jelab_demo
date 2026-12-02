import Head from "next/head";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CalendarDays, FileText, Users } from "lucide-react";
import { fieldIcons } from "../../../components/IndexTools";
import { ambassadorPrograms, contentRewards } from "../../../components/OpportunityNavigation";
import { isApprovedWork, usePlanState, WorkRecords } from "../../../components/Programs";
import { useSession } from "../../../components/Session";
import { Badge, ProductMark, ProgressBar } from "../../../components/UI";
import {
  campaignWindow, contentCampaigns, findProduct, money, plans, snapshot, works,
  type ContentCampaign, type Plan, type Product,
} from "../../../lib/data";
import layout from "../../../styles/Discover.module.css";
import detail from "../../../styles/ProductDetail.module.css";
import styles from "../../../styles/OpportunityDetail.module.css";

export const getStaticPaths = () => ({
  paths: [...contentCampaigns, ...plans].map((item) => ({
    params: { id: item.id },
  })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});

function ActivityHeading({ product, title }: { product: Product; title: string }) {
  const FieldIcon = fieldIcons[product.field];
  return (
    <header className={`${detail.header} ${styles.heading}`}>
      <ProductMark id={product.id} size={60} previewName={product.name} />
      <div>
        <div className={detail.brandLine}>
          <Link href={`/products/${product.id}`}>{product.name}</Link>
          <span className={detail.category}><FieldIcon size={15} aria-hidden="true" />{product.field}</span>
        </div>
        <h1>{title}</h1>
      </div>
      <small className={styles.snapshot}>
        <CalendarDays size={14} aria-hidden="true" />
        Future demo snapshot · <time dateTime={snapshot.campaignResultDate}>{new Date(snapshot.campaignResultDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
      </small>
    </header>
  );
}

function PlanDetail({ plan }: { plan: Plan }) {
  const { role } = useSession();
  const { status, application, cooperation, historical } = usePlanState(plan);
  const product = findProduct(plan.product);
  const canApply = role === "luna-chen" && plan.product === "nova-wallet" && !application && !historical;
  return (
    <>
      <ActivityHeading product={product} title={plan.name} />
      <div className={`${styles.sheet} ${styles.plan}`}>
        <dl className={styles.terms}>
          <div><dt>Cycle reward</dt><dd><strong>{money(plan.reward)}</strong> per ambassador</dd></div>
          <div><dt>Plan duration</dt><dd>{plan.duration}</dd></div>
          <div><dt>Time commitment</dt><dd>2–4 hours per week</dd></div>
        </dl>
        <div className={styles.columns}>
          <div>
            <section className={styles.section}>
              <h2>What you’ll deliver</h2>
              <ul className={styles.tasks}>
                <li><FileText /><div><h3>{plan.posts} original posts</h3><p>Share product experiences, practical guides or community updates.</p></div></li>
                <li><CalendarDays /><div><h3>{plan.events} community {plan.events === 1 ? "event" : "events"}</h3><p>Host a product walkthrough, Q&amp;A or learning session.</p></div></li>
                <li><Users /><div><h3>{plan.users} eligible new users</h3><p>Introduce new users to {product.name} through community outreach.</p></div></li>
              </ul>
            </section>
            <section className={styles.section}>
              <h2>Eligibility &amp; reward</h2>
              <p>Registered contributors of any membership level can participate. The brand verifies delivery of the full cycle before a reward is payable.</p>
            </section>
            {cooperation && (
              <section className={styles.section}>
                <h2>Your historical cycle</h2>
                <ProgressBar value={cooperation.contentCompleted} max={cooperation.contentTarget} label="Content delivered" />
                <ProgressBar value={cooperation.eventsCompleted} max={cooperation.eventsTarget} label="Events completed" />
                <ProgressBar value={cooperation.usersCompleted} max={cooperation.usersTarget} label="Eligible new users" />
                <p><strong>{money(cooperation.rewardUsd)} cycle reward</strong> · {cooperation.rewardStatus} · Unpaid</p>
              </section>
            )}
          </div>
          <aside className={styles.rail}>
            <section className={styles.section}>
              <h2>Your application</h2>
              {status ? (
                <>
                  <Badge tone={historical ? "green" : "amber"}>{status}</Badge>
                  <p>{historical ? "View your accepted cycle and recorded tasks in My Hub." : "Your simulated application is awaiting review for this session."}</p>
                  <Link className="btn btn-secondary" href="/hub">View in My Hub <ArrowRight size={15} /></Link>
                </>
              ) : plan.product === "orbit" ? (
                <><Badge>Historical plan</Badge><p>This completed application window is available for reference.</p></>
              ) : canApply ? (
                <>
                  <p>Tell {product.brand} why this plan fits and how much time you can commit.</p>
                  <Link className="btn btn-primary" href={`/opportunities/${plan.id}/apply`}>Simulate application <ArrowRight size={15} /></Link>
                </>
              ) : (
                <p>Switch to <strong>Luna Chen</strong> in the identity menu to try a simulated application.</p>
              )}
              {plan.product !== "orbit" && <p className={styles.footnote}>Demo applications are kept when you switch identities and cleared on refresh. This demo does not process reviews or payouts.</p>}
            </section>
          </aside>
        </div>
      </div>
    </>
  );
}

function Campaign({ campaign }: { campaign: ContentCampaign }) {
  const product = findProduct(campaign.product);
  const open = campaign.status === "open";
  const entries = works.filter((work) => work.campaignId === campaign.id);
  const approved = entries.filter(isApprovedWork);
  const eligibleViews = approved.reduce((sum, work) => sum + work.views, 0);
  const pending = entries.filter((work) => work.status.toLowerCase().includes("pending")).length;
  return (
    <>
      <ActivityHeading product={product} title={campaign.title} />
      <div className={styles.sheet}>
        <div className={styles.columns}>
          <div>
            <section className={styles.section}>
              <h2>Challenge brief</h2>
              <p>{campaign.brief}</p>
              <dl className={detail.facts}>
                <div><dt>Campaign window</dt><dd>{campaignWindow(campaign)}<small className={styles.time}>00:00 on the first day through 23:59 on the last · Beijing (UTC+8)</small></dd></div>
                <div><dt>Eligibility</dt><dd>All registered users, including creators outside the Inner Circle.</dd></div>
              </dl>
            </section>
          </div>
          <aside className={styles.rail}>
            <section className={styles.section}>
              <h2>Shared reward pool</h2>
              <div className={styles.amount}>{money(campaign.poolUsd)}</div>
              <Badge tone={open ? "green" : "amber"}>{open ? "Open" : "Closed · pending settlement"}</Badge>
              <p>{open ? "Approved videos share the pool in proportion to qualifying views after the challenge closes." : `Each approved work’s estimate equals its qualifying views divided by ${eligibleViews.toLocaleString("en-US")}, multiplied by the shared pool.`}</p>
              <p className={styles.footnote}>{open ? "Read-only demo brief. Results are available after the campaign window." : "Read-only estimates as of 12:00 Beijing time. All rewards are unpaid."}</p>
            </section>
          </aside>
        </div>
        {!open && <section className={styles.records}>
          <h2>Works &amp; reward estimates</h2>
          <p>{entries.length} works · {approved.length} approved · {pending} pending · {entries.length - approved.length - pending} not approved · {eligibleViews.toLocaleString("en-US")} qualifying views</p>
          <WorkRecords items={entries} />
        </section>}
      </div>
    </>
  );
}

export default function Opportunity({ id }: { id: string }) {
  const plan = plans.find((item) => item.id === id);
  const campaign = contentCampaigns.find((item) => item.id === id);
  const section = campaign ? contentRewards : ambassadorPrograms;
  return (
    <article className={`page-content ${layout.page}`}>
      <Head><title>{campaign?.title ?? plan?.name} · {section.label}</title></Head>
      <Link className="back-link" href={section.href}>
        <ArrowLeft size={16} aria-hidden="true" />
        {section.label}
      </Link>
      {campaign ? (
        <Campaign campaign={campaign} />
      ) : plan ? (
        <PlanDetail plan={plan} />
      ) : null}
    </article>
  );
}
