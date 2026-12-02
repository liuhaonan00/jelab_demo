import Link from "next/link";
import { ArrowRight, FileCheck2, Gift, Handshake, Send } from "lucide-react";
import { useSession } from "../components/Session";
import {
  CAMPAIGN_POOL,
  SnapshotNotice,
  WorkRecords,
} from "../components/Programs";
import {
  Avatar,
  Badge,
  EmptyState,
  PageHeader,
  PanelHeader,
  ProductMark,
  ProgressBar,
  StatTile,
} from "../components/UI";
import {
  findProduct,
  getCreatorProducts,
  getCreatorWorks,
  historicalCooperations,
  plans,
  money,
} from "../lib/data";

export default function Hub() {
  const { role, applications } = useSession();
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
    <div className="page-content">
      <PageHeader
        eyebrow="LUNA CHEN / PERSONAL WORKSPACE"
        title="My Hub"
        description="Your applications, contributions and community partnerships in one place."
        action={
          <Link className="btn btn-secondary" href="/creators/luna-chen">
            <Avatar name="Luna Chen" size={24} />
            Creator profile
            <ArrowRight size={15} aria-hidden="true" />
          </Link>
        }
      />
      <div className="stats-grid">
        <StatTile
          label="Approved works"
          value={ownWorks.length}
          detail="Each contribution is listed below"
          icon={<FileCheck2 size={18} />}
        />
        <StatTile
          label="Partner products"
          value={partnerProducts.length}
          detail="Based on shared contribution records"
          icon={<Handshake size={18} />}
        />
        <StatTile
          label="Content reward estimates"
          value={money(estimatedContentReward)}
          detail="Pending settlement — not paid"
          icon={<Gift size={18} />}
        />
        <StatTile
          label="Session applications"
          value={ownApplications.length}
          detail="Simulated pending review, not accepted"
          icon={<Send size={18} />}
        />
      </div>
      <SnapshotNotice />
      <section className="panel section-gap">
        <PanelHeader
          title="This session’s applications"
          description="Only applications you simulated in this session. Identity switching preserves them; refreshing clears them."
          action={<Badge tone="amber">{ownApplications.length} pending</Badge>}
        />
        {ownApplications.length ? (
          <div className="section-stack">
            {ownApplications.map((application) => {
              const plan = plans.find((item) => item.id === application.plan);
              if (!plan) return null;
              const product = findProduct(plan.product);
              return (
                <article
                  className="application-record"
                  key={application.user + application.plan}
                >
                  <div className="record-header">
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
                    <Badge tone="amber">Simulated · pending review</Badge>
                  </div>
                  <details className="application-details">
                    <summary>View your submitted application details</summary>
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
                      Read only. Nothing was sent; this demo does not review or
                      accept applications.
                    </p>
                  </details>
                </article>
              );
            })}
          </div>
        ) : (
          <EmptyState
            title="No applications this session"
            description="Try a Nova ambassador application. It stays separate from your preloaded history and does not grant acceptance or a reward."
            action={
              <Link
                className="btn btn-primary"
                href="/opportunities/nova-community-sprint-2w"
              >
                Explore Nova’s two-week plan
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            }
          />
        )}
      </section>
      <section className="section-gap">
        <PanelHeader
          title="Preloaded cooperation history"
          description="Historical accepted records are independent from this session’s simulated applications. All records are read only."
        />
        <div className="card-list historical-list">
          {history.map((record) => {
            const product = findProduct(record.productId);
            const plan = plans.find((item) => item.id === record.planId);
            return (
              <article className="panel historical-card" key={record.id}>
                <div className="record-header">
                  <ProductMark id={product.id} size={44} />
                  <div>
                    <Link
                      className="text-link"
                      href={"/opportunities/" + record.planId}
                    >
                      {product.name} · {plan?.name || "Community Ambassador"}
                    </Link>
                    <p className="muted">
                      {plan?.duration} · Preloaded historical cycle
                    </p>
                  </div>
                  <Badge tone="green">Historical · {record.status}</Badge>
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
                <div className="reward-line">
                  <div>
                    <strong>{money(record.rewardUsd)} cycle reward</strong>
                    <p className="muted">
                      Pending full-cycle fulfillment — not earned or paid
                    </p>
                  </div>
                  <Badge tone="amber">{record.rewardStatus}</Badge>
                </div>
                <Link
                  className="text-link"
                  href={"/opportunities/" + record.planId}
                >
                  View historical plan
                  <ArrowRight size={15} aria-hidden="true" />
                </Link>
              </article>
            );
          })}
        </div>
      </section>
      <section className="panel section-gap">
        <PanelHeader
          title="My submissions & contribution rewards"
          description="All four approved Luna works, linked to their products and stable read-only references. Cash estimates are separate from the unearned ambassador cycle reward."
          action={<Badge tone="green">{ownWorks.length} approved works</Badge>}
        />
        <WorkRecords items={ownWorks} showProduct />
        <p className="page-footnote">
          Nova’s content challenge uses a single {money(CAMPAIGN_POOL)} shared
          pool across all qualifying creators. Luna’s allocated estimate is only
          her share, not the whole pool. Other historical views are not included
          in this campaign allocation.
        </p>
      </section>
      <section className="panel section-gap">
        <PanelHeader
          title="Partner products"
          description="Products connected through your platform contributions. These records are not a contribution score or ranking."
        />
        <div className="partner-product-list">
          {partnerProducts.map((product) => (
            <Link
              className="partner-product-card"
              key={product.id}
              href={"/products/" + product.id}
            >
              <ProductMark id={product.id} size={38} />
              <div>
                <strong>{product.name}</strong>
                <span className="muted">{product.field}</span>
              </div>
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
