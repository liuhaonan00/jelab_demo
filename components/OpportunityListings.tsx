import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { CAMPAIGN_POOL, isApprovedWork, usePlanState } from "./Programs";
import { useSession } from "./Session";
import { ProductMark } from "./UI";
import { campaignId, findProduct, money, works, type Plan } from "../lib/data";
import styles from "../styles/Opportunities.module.css";

function AmbassadorRow({ plan }: { plan: Plan }) {
  const product = findProduct(plan.product);
  const { role } = useSession();
  const { application, cooperation } = usePlanState(plan);
  const historical = plan.product === "orbit";
  let status = "View plan";
  let statusDetail = "Luna can simulate an application";
  if (historical) {
    status = cooperation ? "Previously accepted" : "Historical plan";
    statusDetail = cooperation?.rewardStatus ?? "Read-only collaboration";
  } else if (application) {
    status = "Pending review";
    statusDetail = "Simulated application";
  } else if (role === "luna-chen") {
    status = "Open to apply";
    statusDetail = "Simulated application";
  }
  return (
    <li>
      <Link href={`/opportunities/${plan.id}`} className={styles.row}>
        <div className={styles.program}>
          <ProductMark id={product.id} size={42} />
          <div>
            <span className={styles.meta}>{product.name} · {product.field}</span>
            <h3>{plan.name}</h3>
          </div>
        </div>
        <div className={styles.cell}>
          <strong>{plan.posts} posts · {plan.events} {plan.events === 1 ? "event" : "events"} · {plan.users} new users</strong>
          <small>{plan.duration} · 2–4 hours/week</small>
        </div>
        <div className={styles.cell}>
          <strong className={styles.reward}>{money(plan.reward)} per ambassador</strong>
          <small>On completion of {plan.duration}</small>
        </div>
        <div className={styles.cell}>
          <strong className={historical ? styles.historical : application ? styles.pending : undefined}>{status}</strong>
          <small>{statusDetail}</small>
        </div>
        <ArrowUpRight size={17} aria-hidden="true" className={styles.arrow} />
      </Link>
    </li>
  );
}

export function AmbassadorList({ items }: { items: Plan[] }) {
  return (
    <>
      <div className={styles.labels} aria-hidden="true">
        <span>Program</span><span>Commitment</span><span>Reward</span><span>Status</span>
      </div>
      <ul className={styles.list} aria-label="Ambassador plans">
        {items.map((plan) => <AmbassadorRow key={plan.id} plan={plan} />)}
      </ul>
    </>
  );
}

const product = findProduct("nova-wallet");
const approved = works.filter(isApprovedWork);
const views = approved.reduce((sum, work) => sum + work.views, 0);

export function ContentChallenge() {
  return (
    <section className={styles.challenge}>
      <div>
        <div className={styles.program}>
          <ProductMark id={product.id} size={48} />
          <div>
            <span className={styles.meta}>{product.name} · {product.field}</span>
            <h2>YouTube tutorial challenge</h2>
          </div>
        </div>
        <p>Publish an original Nova Wallet walkthrough on YouTube.</p>
        <small>Dec 17–30, 2026 · Open to all registered users</small>
        <Link href={`/opportunities/${campaignId}`} className="btn btn-secondary">
          View challenge results <ArrowRight size={16} />
        </Link>
      </div>
      <div className={styles.allocation}>
        <h3>{money(CAMPAIGN_POOL)} shared pool</h3>
        <p>Allocated by qualifying views across approved works.</p>
        <small>{approved.length} of {works.length} works approved · {views.toLocaleString("en-US")} qualifying views</small>
        <strong>Closed · pending settlement</strong>
        <small>Estimated rewards · unpaid</small>
      </div>
    </section>
  );
}
