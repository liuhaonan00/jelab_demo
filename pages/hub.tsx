import Link from "next/link";
import { useSession } from "../components/Session";
import { campaignId, plans, money } from "../lib/data";
export default function Hub() {
  const { role, applications } = useSession(),
    own = applications.filter((a) => a.user === role);
  return (
    <div className="wrap page">
      <div className="kicker">Luna Chen</div>
      <h1>My Hub</h1>
      <section className="spread">
        <h2>Session applications</h2>
        <div>
          {own.length ? (
            own.map((a) => (
              <details open key={a.plan}>
                <summary>
                  {plans.find((p) => p.id === a.plan)?.name}
                  <small>Simulated · pending review</small>
                </summary>
                <dl>
                  <dt>Introduction</dt>
                  <dd>{a.introduction}</dd>
                  <dt>Reason</dt>
                  <dd>{a.reason}</dd>
                  <dt>Available time</dt>
                  <dd>{a.time}</dd>
                  {a.work && (
                    <>
                      <dt>Relevant work</dt>
                      <dd>{a.work}</dd>
                    </>
                  )}
                </dl>
                <Link href={"/opportunities/" + a.plan}>View plan</Link>
              </details>
            ))
          ) : (
            <p>
              No applications this session.{" "}
              <Link href="/opportunities/nova-community-sprint-2w">
                View Nova’s two-week sprint
              </Link>
            </p>
          )}
        </div>
      </section>
      <section className="spread">
        <h2>Historical cooperation</h2>
        <div>
          <Link className="text-link" href="/opportunities/orbit-community-3m">
            Orbit Community Ambassador
          </Link>
          <p>Accepted · 3 months</p>
          <dl>
            <dt>Content</dt>
            <dd>10 / 12</dd>
            <dt>Events</dt>
            <dd>5 / 6</dd>
            <dt>Eligible new users</dt>
            <dd>72 / 90</dd>
          </dl>
          <p>{money(3000)} cycle reward · Pending fulfillment</p>
        </div>
      </section>
      <section className="spread">
        <h2>Submissions &amp; rewards</h2>
        <div>
          <Link className="text-link" href={"/opportunities/" + campaignId}>
            My first Nova transfer
          </Link>
          <p>Approved · YouTube · 5,000 qualifying views</p>
          <p>$500 estimated · Pending settlement</p>
          <small>Future snapshot · Dec 31, 2026</small>
        </div>
      </section>
      <section className="spread">
        <h2>Contributions</h2>
        <div>
          <p>
            4 approved works · 2 partner products · 10 / 12 content tasks
            delivered
          </p>
          <Link href="/creators/luna-chen">View creator profile</Link>
        </div>
      </section>
    </div>
  );
}
