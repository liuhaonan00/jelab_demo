import Link from "next/link";
import { ArrowRight, CalendarDays, LockKeyhole } from "lucide-react";
import styles from "../styles/MyProducts.module.css";
import hub from "../styles/Hub.module.css";
import layout from "../styles/Discover.module.css";
import { useSession } from "../components/Session";
import {
  CAMPAIGN_POOL,
  WorkRecords,
} from "../components/Programs";
import {
  Avatar,
  Badge,
  PageHeader,
  ProductMark,
  ProgressBar,
} from "../components/UI";
import {
  findProduct,
  getCreatorProducts,
  getCreatorWorks,
  historicalCooperations,
  plans,
  snapshot,
  money,
} from "../lib/data";

export default function Hub() {
  const { role, applications, switchRole } = useSession();
  if (role !== "luna-chen") {
    return (
      <div className={`page-content ${layout.page}`}>
        <PageHeader title="My Hub" />
        <section className={`panel ${styles.accessNotice}`}>
          <h2><LockKeyhole size={18} aria-hidden="true" />Creator workspace</h2>
          <p>Switch to Luna Chen to view her applications, contributions and partnerships.</p>
          <button type="button" className="btn btn-primary" onClick={() => switchRole("luna-chen")}>
            Switch to Luna Chen <ArrowRight size={15} aria-hidden="true" />
          </button>
        </section>
      </div>
    );
  }
  const ownApplications = applications.filter(
    (application) => application.user === role,
  );
  const ownWorks = getCreatorWorks(role);
  const partnerProducts = getCreatorProducts(role);
  const history = historicalCooperations.filter((item) => item.userId === role);
  const estimatedContentReward = ownWorks.reduce(
    (sum, work) => sum + work.reward,
    0,
  );

  return (
    <div className={`page-content ${layout.page}`}>
      <PageHeader title="My Hub" action={
        <Link className="btn btn-secondary" href="/creators/luna-chen">
          <Avatar id={role} size={24} /> Creator profile <ArrowRight size={15} aria-hidden="true" />
        </Link>
      } />
      <div className={hub.sheet}>
        <dl className={hub.summary}>
          <div><dt>Approved works</dt><dd>{ownWorks.length}</dd></div>
          <div><dt>Partner products</dt><dd>{partnerProducts.length}</dd></div>
          <div><dt>Estimated content rewards</dt><dd>{money(estimatedContentReward)} <small>Unpaid</small></dd></div>
          <div><dt>Session applications</dt><dd>{ownApplications.length}</dd></div>
        </dl>
        <div className={hub.main}>
          <section className={hub.section}>
            <h2>Works &amp; rewards</h2>
            <p className={hub.date}><CalendarDays size={14} aria-hidden="true" />
              Future demo snapshot · <time dateTime={snapshot.campaignResultDate}>{new Date(snapshot.campaignResultDate).toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric", timeZone: "UTC" })}</time>
            </p>
            <WorkRecords items={ownWorks} showProduct />
            <p className={hub.note}>Nova’s tutorial challenge accounts for {money(estimatedContentReward)} in estimated rewards from its {money(CAMPAIGN_POOL)} shared pool. Settlement is pending.</p>
          </section>
          <section className={hub.section}>
            <h2>Partner products</h2>
            <ul className={hub.products}>
              {partnerProducts.map((product) => (
                <li key={product.id}><Link href={`/products/${product.id}`}>
                  <ProductMark id={product.id} size={32} />
                  <span><strong>{product.name}</strong><small>{product.field}</small></span>
                  <ArrowRight size={15} aria-hidden="true" />
                </Link></li>
              ))}
            </ul>
          </section>
        </div>
        <aside className={hub.rail}>
          <section className={hub.section}>
            <h2>Session applications</h2>
            {ownApplications.length ? (
              <div>
                <Badge tone="amber">{ownApplications.length} pending review</Badge>
                {ownApplications.map((application) => {
                  const plan = plans.find((item) => item.id === application.plan);
                  if (!plan) return null;
                  const product = findProduct(plan.product);
                  return (
                    <article
                      className={hub.application}
                      key={application.user + application.plan}
                    >
                      <div className={hub.recordHeading}>
                        <ProductMark id={product.id} size={38} />
                        <div>
                          <Link
                            className="text-link"
                            href={"/opportunities/" + plan.id}
                          >
                            {product.name} · {plan.name}
                          </Link>
                          <p className="muted">
                            {plan.duration} · {money(plan.reward)} potential cycle
                            reward, not earned
                          </p>
                        </div>
                      </div>
                      <details className="application-details">
                        <summary>View application details</summary>
                        <dl className="detail-list">
                          <dt>Introduction</dt>
                          <dd>{application.introduction}</dd>
                          <dt>Why this plan</dt>
                          <dd>{application.reason}</dd>
                          <dt>Available time</dt>
                          <dd>{application.time}</dd>
                          <dt>Relevant work / experience</dt>
                          <dd>{application.work || "Not provided (optional)"}</dd>
                        </dl>
                        <p className="page-footnote">
                          Read-only simulated application.
                        </p>
                      </details>
                    </article>
                  );
                })}
              </div>
            ) : (
              <>
                <p className={hub.note}>No applications this session.</p>
                <Link className={styles.more} href="/opportunities/nova-community-sprint-2w">
                  Explore Nova’s two-week plan <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </>
            )}
            {ownApplications.length > 0 && <p className={hub.note}>Applications persist across identity switches and clear on refresh.</p>}
          </section>
          <section className={hub.section}>
            <h2>Partnership history</h2>
            {history.map((record) => {
              const product = findProduct(record.productId);
              const plan = plans.find((item) => item.id === record.planId);
              return (
                <article className={hub.history} key={record.id}>
                  <div className={hub.recordHeading}>
                    <ProductMark id={product.id} size={44} />
                    <div>
                      <Link
                        className="text-link"
                        href={"/opportunities/" + record.planId}
                      >
                        {product.name} · {plan?.name || "Community Ambassador"}
                      </Link>
                      <p className="muted">
                        {plan?.duration} · {record.status}
                      </p>
                    </div>
                  </div>
                  <ProgressBar
                    value={record.contentCompleted}
                    max={record.contentTarget}
                    label="Original content delivered"
                  />
                  <ProgressBar
                    value={record.eventsCompleted}
                    max={record.eventsTarget}
                    label="Community events completed"
                  />
                  <ProgressBar
                    value={record.usersCompleted}
                    max={record.usersTarget}
                    label="Eligible new users"
                  />
                  <p className={hub.cycleReward}><strong>{money(record.rewardUsd)} cycle reward</strong><br />{record.rewardStatus} · Unearned and unpaid</p>
                </article>
              );
            })}
          </section>
        </aside>
      </div>
    </div>
  );
}
