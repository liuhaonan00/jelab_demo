import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  Gift,
  Handshake,
  Layers3,
  SlidersHorizontal,
} from "lucide-react";
import {
  CAMPAIGN_POOL,
  CampaignEntry,
  PlanEntry,
  SnapshotNotice,
} from "../../components/Programs";
import { useSession } from "../../components/Session";
import { EmptyState, PageHeader, StatTile, TabBar } from "../../components/UI";
import { fields, findProduct, money, plans } from "../../lib/data";

export default function Opportunities() {
  const [type, setType] = useState("All");
  const [field, setField] = useState("All fields");
  const { role } = useSession();
  const visiblePlans = plans.filter(
    (plan) =>
      type !== "Content Rewards" &&
      (field === "All fields" || findProduct(plan.product).field === field),
  );
  const showCampaign =
    type !== "Ambassador" &&
    (field === "All fields" || findProduct("nova-wallet").field === field);
  const resultCount = visiblePlans.length + Number(showCampaign);
  return (
    <div className="page-content">
      <PageHeader
        eyebrow="COLLABORATE"
        title="Opportunities"
        description="Create useful content. Build lasting product communities."
        action={
          role === "luna-chen" ? (
            <Link className="btn btn-secondary" href="/hub">
              My Hub
              <ArrowRight size={16} aria-hidden="true" />
            </Link>
          ) : undefined
        }
      />
      <div className="stats-grid">
        <StatTile
          label="Content reward pool"
          value={money(CAMPAIGN_POOL)}
          detail="Shared across qualifying works, not per creator"
          icon={<Gift size={18} />}
        />
        <StatTile
          label="Ambassador plans"
          value={plans.length}
          detail="2 weeks, 1 month and 3 months"
          icon={<Handshake size={18} />}
        />
        <StatTile
          label="Participating products"
          value={new Set(plans.map((plan) => plan.product)).size}
          detail="Nova Wallet and Orbit"
          icon={<Layers3 size={18} />}
        />
      </div>
      <SnapshotNotice />
      <section className="section-gap" aria-label="Available demo programs">
        <div className="toolbar">
          <TabBar
            tabs={[
              { value: "All", label: "All", count: plans.length + 1 },
              { value: "Content Rewards", label: "Content Rewards", count: 1 },
              { value: "Ambassador", label: "Ambassador", count: plans.length },
            ]}
            value={type}
            onChange={setType}
            label="Opportunity type"
          />
          <label className="filter-label">
            <SlidersHorizontal size={16} aria-hidden="true" />
            <span>Field</span>
            <select
              className="filter-select"
              value={field}
              onChange={(event) => setField(event.target.value)}
              aria-label="Filter opportunities by field"
            >
              <option>All fields</option>
              {fields.map((item) => (
                <option key={item}>{item}</option>
              ))}
            </select>
          </label>
        </div>
        <p className="results-count">
          {resultCount} {resultCount === 1 ? "program" : "programs"} · Each card
          shows its cycle, commitments and reward basis.
        </p>
        {resultCount ? (
          <div className="card-list program-list">
            {showCampaign && <CampaignEntry />}
            {visiblePlans.map((plan) => (
              <PlanEntry key={plan.id} plan={plan} />
            ))}
          </div>
        ) : (
          <div className="panel">
            <EmptyState
              title="No programs in this field"
              description="Try another field or view all opportunities."
              action={
                <button
                  className="btn btn-secondary"
                  onClick={() => {
                    setField("All fields");
                    setType("All");
                  }}
                >
                  Reset filters
                </button>
              }
            />
          </div>
        )}
      </section>
      <p className="page-footnote">
        Demo only. Registered users can take part in content rewards; KOL status
        and Inner Circle membership are not required. Ambassador applications
        are simulated for Luna Chen.
      </p>
    </div>
  );
}
