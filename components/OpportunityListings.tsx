import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import { isApprovedWork, usePlanState } from "./Programs";
import { useSession } from "./Session";
import { ProductMark } from "./UI";
import { campaignWindow, type ContentCampaign, findProduct, money, works, type Plan } from "../lib/data";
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

export function ContentChallenge({ campaign }: { campaign: ContentCampaign }) {
  const product = findProduct(campaign.product);
  const entries = works.filter((work) => work.campaignId === campaign.id);
  const approved = entries.filter(isApprovedWork);
  const views = approved.reduce((sum, work) => sum + work.views, 0);
  const open = campaign.status === "open";
  return (
    <section className={styles.challenge}>
      <div>
        <div className={styles.program}>
          <ProductMark id={product.id} size={48} />
          <div>
            <span className={styles.meta}>{product.name} · {product.field}</span>
            <h2>{campaign.title}</h2>
          </div>
        </div>
        <p>{campaign.brief}</p>
        <small>{campaignWindow(campaign)} · Open to all registered users</small>
        <Link href={`/opportunities/${campaign.id}`} className="btn btn-secondary">
          {open ? "View challenge brief" : "View challenge results"} <ArrowRight size={16} />
        </Link>
      </div>
      <div className={styles.allocation}>
        <h3>{money(campaign.poolUsd)} shared pool</h3>
        <p>Allocated by qualifying views across approved works.</p>
        {!open && <small>{approved.length} of {entries.length} works approved · {views.toLocaleString("en-US")} qualifying views</small>}
        <strong className={open ? styles.open : undefined}>{open ? "Open" : "Closed · pending settlement"}</strong>
        <small>{open ? "Results after the challenge closes" : "Estimated rewards · unpaid"}</small>
      </div>
    </section>
  );
}
