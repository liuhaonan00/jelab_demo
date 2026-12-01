import Link from "next/link";
import { campaignId, findProduct, plans, money, type Plan } from "../lib/data";
import { useSession } from "./Session";
export function usePlanState(plan: Plan) {
  const { role, applications } = useSession();
  const application = applications.find(
    (a) => a.user === role && a.plan === plan.id,
  );
  const historical = role === "luna-chen" && plan.id === "orbit-community-3m";
  return {
    application,
    historical,
    status: application
      ? "Simulated · pending review"
      : historical
        ? "Historical · accepted"
        : "",
  };
}
export function PlanEntry({ plan }: { plan: Plan }) {
  const { status } = usePlanState(plan);
  return (
    <Link className="entry" href={"/opportunities/" + plan.id}>
      <small>{findProduct(plan.product).name} · Community</small>
      <strong>{plan.name}</strong>
      <span>
        {plan.duration} · {money(plan.reward)} per ambassador
      </span>
      {status && <em>{status}</em>}
    </Link>
  );
}
export function CampaignEntry() {
  return (
    <Link className="entry" href={"/opportunities/" + campaignId}>
      <small>Nova Wallet · Content Rewards</small>
      <strong>YouTube tutorial challenge</strong>
      <span>$1,000 shared pool · Results pending settlement</span>
    </Link>
  );
}
export function Programs({ product }: { product?: string }) {
  const available = plans.filter((p) => !product || p.product === product);
  return (
    <>
      {(!product || product === "nova-wallet") && <CampaignEntry />}
      {available.map((p) => (
        <PlanEntry key={p.id} plan={p} />
      ))}
      {!available.length && (
        <p className="muted">No open programs for this product.</p>
      )}
    </>
  );
}
