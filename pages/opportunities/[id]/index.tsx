import Link from "next/link";
import { ambassadorPrograms, contentRewards } from "../../../components/OpportunityNavigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  Check,
  Clock3,
  FileText,
  Gift,
  Info,
  Users,
} from "lucide-react";
import {
  campaignId,
  findProduct,
  money,
  plans,
  works,
  type Plan,
} from "../../../lib/data";
import {
  CAMPAIGN_POOL,
  isApprovedWork,
  SnapshotNotice,
  usePlanState,
  WorkRecords,
} from "../../../components/Programs";
import { useSession } from "../../../components/Session";
import {
  Badge,
  PageHeader,
  PanelHeader,
  ProductMark,
  ProgressBar,
  StatTile,
} from "../../../components/UI";

export const getStaticPaths = () => ({
  paths: [campaignId, ...plans.map((plan) => plan.id)].map((id) => ({
    params: { id },
  })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});

function PlanDetail({ plan }: { plan: Plan }) {
  const { role } = useSession();
  const { status, application, cooperation, historical } = usePlanState(plan);
  const product = findProduct(plan.product);
  const canApply =
    role === "luna-chen" &&
    plan.product === "nova-wallet" &&
    !historical &&
    !application;
  return (
    <>
      <div className="detail-hero">
        <ProductMark id={product.id} size={60} previewName={product.name} />
        <div>
          <div className="card-meta">
            <Link className="text-link" href={"/products/" + product.id}>
              {product.name}
            </Link>
            <Badge tone="purple">Ambassador</Badge>
            <Badge>{product.field}</Badge>
          </div>
          <PageHeader
            title={plan.name}
            description="A structured community partnership with clear cycle commitments."
          />
        </div>
      </div>
      <SnapshotNotice />
      <div className="stats-grid section-gap">
        <StatTile
          label="Cycle reward"
          value={money(plan.reward)}
          detail="Per ambassador, after cycle fulfillment"
          icon={<Gift size={18} />}
        />
        <StatTile
          label="Plan duration"
          value={plan.duration}
          detail="Independent commitments for this cycle"
          icon={<CalendarDays size={18} />}
        />
        <StatTile
          label="Estimated time"
          value="2–4 h / week"
          detail="Content, events and community support"
          icon={<Clock3 size={18} />}
        />
      </div>
      <div className="two-column section-gap">
        <div className="section-stack">
          <section className="panel">
            <PanelHeader
              title="What you’ll deliver"
              description="The complete KPI set for this cycle. New applications are not automatically accepted."
            />
            <div className="task-list">
              <div className="task-item">
                <FileText size={20} aria-hidden="true" />
                <div>
                  <h3>{plan.posts} original posts</h3>
                  <p>
                    Create helpful product experiences, practical guides or
                    community updates.
                  </p>
                </div>
              </div>
              <div className="task-item">
                <CalendarDays size={20} aria-hidden="true" />
                <div>
                  <h3>
                    {plan.events} community{" "}
                    {plan.events === 1 ? "event" : "events"}
                  </h3>
                  <p>
                    Host a product walkthrough, Q&amp;A or community learning
                    session.
                  </p>
                </div>
              </div>
              <div className="task-item">
                <Users size={20} aria-hidden="true" />
                <div>
                  <h3>{plan.users} eligible new users</h3>
                  <p>
                    Introduce new users to the product through useful,
                    transparent outreach.
                  </p>
                </div>
              </div>
            </div>
          </section>
          <section className="panel">
            <PanelHeader title="Eligibility & expectations" />
            <ul className="check-list">
              <li>
                <Check size={16} aria-hidden="true" />
                <span>
                  Registered community contributors with relevant product
                  interest.
                </span>
              </li>
              <li>
                <Check size={16} aria-hidden="true" />
                <span>
                  Ability to communicate clearly and deliver the full cycle
                  commitments.
                </span>
              </li>
              <li>
                <Check size={16} aria-hidden="true" />
                <span>
                  Plan for 2–4 hours per week. KOL status and Inner Circle
                  membership are not prerequisites.
                </span>
              </li>
            </ul>
            <p className="muted">
              The intended program requires brand review and verification before
              a cycle reward is payable. This demo does not perform either step.
            </p>
          </section>
          {cooperation && (
            <section className="panel">
              <PanelHeader
                title="Your historical cycle"
                description="Preloaded accepted cooperation — read only, not a new application."
                action={<Badge tone="green">Historical · accepted</Badge>}
              />
              <ProgressBar
                value={cooperation.contentCompleted}
                max={cooperation.contentTarget}
                label="Content delivered"
              />
              <ProgressBar
                value={cooperation.eventsCompleted}
                max={cooperation.eventsTarget}
                label="Events completed"
              />
              <ProgressBar
                value={cooperation.usersCompleted}
                max={cooperation.usersTarget}
                label="Eligible new users"
              />
              <div className="reward-line">
                <strong>{money(cooperation.rewardUsd)} cycle reward</strong>
                <Badge tone="amber">{cooperation.rewardStatus}</Badge>
              </div>
              <p className="muted">
                Not yet earned or paid. No history editing, review or settlement
                is available.
              </p>
            </section>
          )}
        </div>
        <aside className="section-stack">
          <section className="panel application-panel">
            <PanelHeader title="Your application" />
            {status ? (
              <>
                <Badge tone={historical ? "green" : "amber"}>{status}</Badge>
                <p>
                  {historical
                    ? "You already have a preloaded accepted record for this plan. You cannot apply again."
                    : "Your simulated application is saved for this session. Nothing was sent and no acceptance or reward has been granted."}
                </p>
                <Link className="btn btn-primary" href="/hub">
                  View in My Hub
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
              </>
            ) : canApply ? (
              <>
                <p>
                  Tell Nova Labs about yourself, why this plan fits and the time
                  you can commit.
                </p>
                <Link
                  className="btn btn-primary"
                  href={"/opportunities/" + plan.id + "/apply"}
                >
                  Simulate application
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <p className="page-footnote">
                  Nothing is sent. Pending review is simulated, not a real
                  recruitment status.
                </p>
              </>
            ) : plan.product === "orbit" ? (
              <>
                <Badge>Read-only historical plan</Badge>
                <p>
                  This Orbit cycle is a historical sample. It is not open for
                  new demo applications.
                </p>
              </>
            ) : (
              <>
                <p>
                  Switch to <strong>Luna Chen</strong> in the identity menu to
                  try a simulated application.
                </p>
                <Badge>Available to Luna Chen in demo</Badge>
              </>
            )}
          </section>
          <div className="notice">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>Session-only simulation</strong>
              <p>
                Identity switching preserves applications. Refreshing clears
                them. No real submission, automatic review or acceptance takes
                place.
              </p>
            </div>
          </div>
        </aside>
      </div>
    </>
  );
}

function Campaign() {
  const approved = works.filter(isApprovedWork);
  const eligibleViews = approved.reduce((sum, work) => sum + work.views, 0);
  const pending = works.filter((work) =>
    work.status.toLowerCase().includes("pending"),
  ).length;
  const notApproved = works.length - approved.length - pending;
  return (
    <>
      <div className="detail-hero">
        <ProductMark id="nova-wallet" size={60} previewName="Nova Wallet" />
        <div>
          <div className="card-meta">
            <Link className="text-link" href="/products/nova-wallet">
              Nova Wallet
            </Link>
            <Badge tone="blue">Content Rewards</Badge>
            <Badge>Finance</Badge>
          </div>
          <PageHeader
            title="YouTube tutorial challenge"
            description="Original experiences and tutorials, rewarded by qualifying views."
          />
        </div>
      </div>
      <SnapshotNotice />
      <div className="stats-grid section-gap">
        <StatTile
          label="Shared reward pool"
          value={money(CAMPAIGN_POOL)}
          detail="One campaign pool, not a per-person reward"
          icon={<Gift size={18} />}
        />
        <StatTile
          label="Preloaded works"
          value={works.length}
          detail={`${approved.length} approved · ${pending} pending · ${notApproved} not approved`}
          icon={<FileText size={18} />}
        />
        <StatTile
          label="Qualifying views"
          value={eligibleViews.toLocaleString("en-US")}
          detail="Only approved works enter the allocation"
          icon={<Users size={18} />}
        />
      </div>
      <div className="two-column section-gap">
        <section className="panel">
          <PanelHeader
            title="Campaign rules"
            description="Open to registered users — no KOL or Inner Circle requirement."
          />
          <ul className="check-list">
            <li>
              <Check size={16} aria-hidden="true" />
              <span>
                Publish an original Nova Wallet product experience or tutorial
                on YouTube.
              </span>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <span>
                Campaign window: Dec 17, 00:00 – Dec 30, 23:59, 2026, Beijing
                time (UTC+8).
              </span>
            </li>
            <li>
              <Check size={16} aria-hidden="true" />
              <span>
                Approved works share the fixed {money(CAMPAIGN_POOL)} pool in
                proportion to qualifying views.
              </span>
            </li>
          </ul>
          <div className="notice">
            <Info size={18} aria-hidden="true" />
            <div>
              <strong>Read-only, closed in the future snapshot</strong>
              <p>
                Snapshot taken Dec 31, 2026 at 12:00 Beijing time. No actual
                submission, review, settlement or payment is available.
              </p>
            </div>
          </div>
        </section>
        <section className="panel">
          <PanelHeader title="How rewards are allocated" />
          <div className="allocation-formula">
            Qualifying views ÷ {eligibleViews.toLocaleString("en-US")} ×{" "}
            {money(CAMPAIGN_POOL)}
          </div>
          <p>
            Each approved work receives its proportional estimate from the{" "}
            <strong>same shared pool</strong>. Pending and unapproved works have
            no allocation in this snapshot.
          </p>
          <Badge tone="amber">Estimates only · pending settlement</Badge>
          <p className="page-footnote">
            Reward estimates are not earnings already received.
          </p>
        </section>
      </div>
      <section className="panel section-gap">
        <PanelHeader
          title="Works & reward estimates"
          description="All five preloaded entries. Open a title for its read-only example reference; creator names link to their profiles."
          action={
            <Badge>
              {approved.length} approved / {works.length} works
            </Badge>
          }
        />
        <WorkRecords items={works} />
      </section>
    </>
  );
}

export default function Opportunity({ id }: { id: string }) {
  const plan = plans.find((item) => item.id === id);
  const section = id === campaignId ? contentRewards : ambassadorPrograms;
  return (
    <article className="page-content">
      <Link className="back-link" href={section.href}>
        <ArrowLeft size={16} aria-hidden="true" />
        {section.label}
      </Link>
      {id === campaignId ? (
        <Campaign />
      ) : plan ? (
        <PlanDetail plan={plan} />
      ) : null}
    </article>
  );
}
