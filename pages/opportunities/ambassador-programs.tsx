import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { OpportunityDirectory } from "../../components/OpportunityDirectory";
import { ambassadorPrograms } from "../../components/OpportunityNavigation";
import { usePlanState } from "../../components/Programs";
import { useSession } from "../../components/Session";
import { ProductMark } from "../../components/UI";
import { findProduct, money, plans, type Plan } from "../../lib/data";
import styles from "../../styles/Opportunities.module.css";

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

export default function AmbassadorPrograms() {
  return (
    <OpportunityDirectory section={ambassadorPrograms}>
      {(field) => {
        const visible = plans.filter((plan) => field === "All fields" || findProduct(plan.product).field === field);
        return visible.length > 0 && (
          <>
            <div className={styles.labels} aria-hidden="true">
              <span>Program</span><span>Commitment</span><span>Reward</span><span>Status</span>
            </div>
            <ul className={styles.list} aria-label="Ambassador plans">
              {visible.map((plan) => <AmbassadorRow key={plan.id} plan={plan} />)}
            </ul>
          </>
        );
      }}
    </OpportunityDirectory>
  );
}
