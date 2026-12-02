import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  CalendarDays,
  Clock3,
  FileText,
} from "lucide-react";
import {
  campaignId,
  findProduct,
  historicalCooperations,
  money,
  plans,
  snapshot,
  works,
  type Plan,
  type PlatformWork,
} from "../lib/data";
import { useSession } from "./Session";
import { Avatar, Badge, Dialog, EmptyState, ProductMark } from "./UI";

export const CAMPAIGN_POOL = snapshot.campaignPoolUsd;
export const SNAPSHOT_DATE = new Date(
  `${snapshot.campaignResultDate}T00:00:00Z`,
).toLocaleDateString("en-US", { timeZone: "UTC" });
export const isApprovedWork = (work: PlatformWork) =>
  work.status.toLowerCase() === "approved";

export function SnapshotLabel() {
  return (
    <span className="snapshot-label">
      <CalendarDays size={13} aria-hidden="true" />
      Future snapshot · {SNAPSHOT_DATE}
    </span>
  );
}

export function usePlanState(plan: Plan) {
  const { role, applications } = useSession();
  const application = applications.find(
    (item) => item.user === role && item.plan === plan.id,
  );
  const cooperation = historicalCooperations.find(
    (item) => item.userId === role && item.planId === plan.id,
  );
  const historical = Boolean(cooperation);
  return {
    application,
    cooperation,
    historical,
    status: historical
      ? "Historical · accepted"
      : application
        ? "Pending review"
        : "",
  };
}

export function PlanEntry({ plan }: { plan: Plan }) {
  const { status, historical } = usePlanState(plan);
  const product = findProduct(plan.product);
  return (
    <Link className="program-card" href={"/opportunities/" + plan.id}>
      <div className="program-card-head">
        <ProductMark id={product.id} size={42} />
        <div className="program-card-product">
          <strong>{product.name}</strong>
          <span>{product.field}</span>
        </div>
        <Badge tone="purple">Ambassador</Badge>
      </div>
      <h3>{plan.name}</h3>
      <p className="muted">
        Build useful content and grow a product community.
      </p>
      <div className="card-meta">
        <span>
          <Clock3 size={14} aria-hidden="true" />
          {plan.duration}
        </span>
        <span>2–4 hours / week</span>
      </div>
      <div className="program-kpis">
        <span>{plan.posts} posts</span>
        <span>
          {plan.events} {plan.events === 1 ? "event" : "events"}
        </span>
        <span>{plan.users} new users</span>
      </div>
      <div className="program-reward">
        <strong>{money(plan.reward)}</strong>
        <span>per ambassador / complete cycle</span>
      </div>
      {status ? (
        <Badge tone={historical ? "green" : "amber"}>{status}</Badge>
      ) : (
        <Badge>
          {plan.product === "orbit"
            ? "Read-only historical plan"
            : "Applications open"}
        </Badge>
      )}
      <div className="card-footer">
        <SnapshotLabel />
        <ArrowRight size={17} aria-hidden="true" />
      </div>
    </Link>
  );
}

export function CampaignEntry() {
  const product = findProduct("nova-wallet");
  const approved = works.filter(isApprovedWork);
  return (
    <Link className="program-card" href={"/opportunities/" + campaignId}>
      <div className="program-card-head">
        <ProductMark id={product.id} size={42} />
        <div className="program-card-product">
          <strong>{product.name}</strong>
          <span>{product.field}</span>
        </div>
        <Badge tone="blue">Content Rewards</Badge>
      </div>
      <h3>YouTube tutorial challenge</h3>
      <p className="muted">Share an original product experience or tutorial.</p>
      <div className="card-meta">
        <span>
          <CalendarDays size={14} aria-hidden="true" />
          Dec 17–30, 2026
        </span>
        <span>YouTube</span>
      </div>
      <div className="program-kpis">
        <span>{works.length} works</span>
        <span>{approved.length} approved</span>
        <span>
          {approved
            .reduce((sum, work) => sum + work.views, 0)
            .toLocaleString("en-US")}{" "}
          eligible views
        </span>
      </div>
      <div className="program-reward">
        <strong>{money(CAMPAIGN_POOL)}</strong>
        <span>shared pool — not per creator</span>
      </div>
      <Badge tone="amber">Closed in snapshot · pending settlement</Badge>
      <div className="card-footer">
        <SnapshotLabel />
        <ArrowRight size={17} aria-hidden="true" />
      </div>
    </Link>
  );
}

export function Programs({ product }: { product?: string }) {
  const available = plans.filter(
    (plan) => !product || plan.product === product,
  );
  const hasCampaign = !product || product === "nova-wallet";
  return (
    <div className="card-list program-list">
      {hasCampaign && <CampaignEntry />}
      {available.map((plan) => (
        <PlanEntry key={plan.id} plan={plan} />
      ))}
      {!hasCampaign && !available.length && (
        <EmptyState
          title="No programs yet"
          description="This product has no active opportunities."
        />
      )}
    </div>
  );
}

function WorkBadge({ work }: { work: PlatformWork }) {
  return (
    <Badge
      tone={
        isApprovedWork(work)
          ? "green"
          : work.status.toLowerCase().includes("pending")
            ? "amber"
            : "neutral"
      }
    >
      {work.status}
    </Badge>
  );
}

const workMedia: Record<PlatformWork["format"], string> = {
  "YouTube tutorial": "no playable YouTube video is linked",
  "YouTube community post": "no published YouTube post is linked",
  article: "no published article is linked",
};

export function WorkReferenceNote({ work }: { work: PlatformWork }) {
  const source = work.campaignId ? "campaign results snapshot" : "historical contribution record";
  return <p className="page-footnote">Preset {work.format} · {workMedia[work.format]}. Metrics come from the {source}.</p>;
}

export function WorkRecords({
  items,
  showProduct = false,
}: {
  items: PlatformWork[];
  showProduct?: boolean;
}) {
  const [selected, setSelected] = useState<PlatformWork | null>(null);
  return (
    <>
      <div className="table-scroll">
        <table className="data-table works-table">
          <thead>
            <tr>
              <th scope="col">Work / creator</th>
              {showProduct && <th scope="col">Product</th>}
              <th scope="col">Status</th>
              <th scope="col">
                {showProduct ? "Recorded views" : "Qualifying views"}
              </th>
              <th scope="col">Reward</th>
            </tr>
          </thead>
          <tbody>
            {items.map((work) => (
              <tr className="table-row" key={work.id}>
                <td>
                  <button
                    className="work-title text-link"
                    onClick={() => setSelected(work)}
                  >
                    <FileText size={15} aria-hidden="true" />
                    {work.title}
                  </button>
                  <Link
                    className="work-author"
                    href={"/creators/" + work.authorId}
                  >
                    <Avatar id={work.authorId} size={22} />
                    {work.name}
                    <span>· {work.channel}</span>
                  </Link>
                </td>
                {showProduct && (
                  <td>
                    <Link
                      className="table-product"
                      href={"/products/" + work.productId}
                    >
                      <ProductMark id={work.productId} size={26} />
                      {findProduct(work.productId).name}
                    </Link>
                  </td>
                )}
                <td>
                  <WorkBadge work={work} />
                </td>
                <td>
                  {isApprovedWork(work)
                    ? work.views.toLocaleString("en-US")
                    : "—"}
                </td>
                <td>
                  {work.reward > 0 && isApprovedWork(work) ? (
                    <>
                      <strong>{money(work.reward)}</strong>
                      <small className="table-detail">
                        Estimated · pending settlement
                      </small>
                    </>
                  ) : (
                    <span className="muted">
                      {isApprovedWork(work)
                        ? "No separate cash reward"
                        : work.status.toLowerCase().includes("pending")
                          ? "Not allocated"
                          : "Not eligible"}
                    </span>
                  )}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <Dialog
        open={Boolean(selected)}
        onClose={() => setSelected(null)}
        title={selected?.title || "Work details"}
      >
        {selected && (
          <>
            <div className="work-dialog-meta">
              <Avatar id={selected.authorId} />
              <div>
                <Link
                  className="text-link"
                  href={"/creators/" + selected.authorId}
                >
                  {selected.name}
                </Link>
                <p className="muted">
                  {selected.channel} · {findProduct(selected.productId).name}
                </p>
              </div>
              <WorkBadge work={selected} />
            </div>
            <p>{selected.description}</p>
            <WorkReferenceNote work={selected} />
            <dl className="detail-list">
              <dt>Work ID</dt>
              <dd>{selected.id}</dd>
              <dt>
                {selected.campaignId
                  ? "Qualifying views"
                  : "Historical recorded views"}
              </dt>
              <dd>
                {isApprovedWork(selected)
                  ? selected.views.toLocaleString("en-US")
                  : "Not included in the qualifying view total"}
              </dd>
              <dt>Reward estimate</dt>
              <dd>
                {isApprovedWork(selected) && selected.reward > 0
                  ? `${money(selected.reward)} · pending settlement, not paid`
                  : "No allocated cash reward"}
              </dd>
            </dl>
            {!selected.campaignId && (
              <p className="page-footnote">
                Historical works are outside the current campaign’s
                qualifying view total and shared reward pool.
              </p>
            )}
            {selected.campaignId && (
              <Link
                className="btn btn-secondary"
                href={"/opportunities/" + selected.campaignId}
                onClick={() => setSelected(null)}
              >
                View related campaign
                <ArrowRight size={15} aria-hidden="true" />
              </Link>
            )}
          </>
        )}
      </Dialog>
    </>
  );
}
