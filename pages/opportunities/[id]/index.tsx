import Link from "next/link";
import {
  campaignId,
  findProduct,
  money,
  plans,
  works,
  type Plan,
} from "../../../lib/data";
import { usePlanState } from "../../../components/Programs";
import { useSession } from "../../../components/Session";
export const getStaticPaths = () => ({
  paths: [campaignId, ...plans.map((p) => p.id)].map((id) => ({
    params: { id },
  })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});
function PlanDetail({ p }: { p: Plan }) {
  const { role } = useSession(),
    { status } = usePlanState(p);
  return (
    <>
      <div className="kicker">
        <Link href={"/products/" + p.product}>
          {findProduct(p.product).name}
        </Link>{" "}
        / Community
      </div>
      <h1>{p.name}</h1>
      <p className="lead">
        {p.duration} · {money(p.reward)} per ambassador
      </p>
      <section className="spread">
        <h2>Cycle commitments</h2>
        <div>
          <dl>
            <dt>Original content</dt>
            <dd>{p.posts} posts</dd>
            <dt>Community events</dt>
            <dd>{p.events}</dd>
            <dt>Eligible new users</dt>
            <dd>{p.users}</dd>
          </dl>
          <p>
            Plan for 2–4 hours per week. Open to community contributors who can
            deliver the cycle commitments. The brand reviews applications and
            verifies completed work before payment.
          </p>
        </div>
      </section>
      <section className="spread">
        <h2>Application</h2>
        <div>
          {status ? (
            <>
              <p>{status}</p>
              <Link className="action" href="/hub">
                View in My Hub
              </Link>
            </>
          ) : role === "luna-chen" ? (
            <Link className="action" href={"/opportunities/" + p.id + "/apply"}>
              Apply to be an ambassador
            </Link>
          ) : (
            <p>Switch to Luna Chen in the identity menu to try applying.</p>
          )}
        </div>
      </section>
    </>
  );
}
function Campaign() {
  return (
    <>
      <div className="kicker">
        <Link href="/products/nova-wallet">Nova Wallet</Link> / Content Rewards
      </div>
      <h1>YouTube tutorial challenge</h1>
      <p className="lead">$1,000 shared pool · Pending settlement</p>
      <section className="spread">
        <h2>Campaign rules</h2>
        <div>
          <p>
            Registered users can enter an original product experience or
            tutorial published on YouTube. Eligible works share the pool in
            proportion to approved views.
          </p>
          <p>Dec 17, 00:00 – Dec 30, 23:59, 2026 · Beijing</p>
          <p className="accent">
            Future snapshot · Dec 31, 12:00 · Campaign closed
          </p>
        </div>
      </section>
      <section className="spread">
        <h2>Works &amp; rewards</h2>
        <div>
          <p>3 approved works · 10,000 qualifying views</p>
          {works.map((w) => (
            <details key={w.name}>
              <summary>
                {w.title}{" "}
                <small>
                  {w.name} · {w.status}
                </small>
              </summary>
              <p>
                Preloaded YouTube example.{" "}
                {w.reward
                  ? w.views.toLocaleString("en-US") +
                    " qualifying views · " +
                    money(w.reward) +
                    " estimated, pending settlement."
                  : "Excluded from the reward pool in this snapshot."}
              </p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
export default function Opportunity({ id }: { id: string }) {
  return (
    <article className="wrap page">
      <Link className="back" href="/opportunities">
        Opportunities
      </Link>
      {id === campaignId ? (
        <Campaign />
      ) : (
        <PlanDetail p={plans.find((p) => p.id === id)!} />
      )}
    </article>
  );
}
