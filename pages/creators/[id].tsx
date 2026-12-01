import Link from "next/link";
import { creators, findCreator, findProduct, notes } from "../../lib/data";
export const getStaticPaths = () => ({
  paths: creators.map((c) => ({ params: { id: c.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});
export default function Profile({ id }: { id: string }) {
  const c = findCreator(id),
    rank =
      creators.filter(
        (other) => other.field === c.field && other.score > c.score,
      ).length + 1;
  return (
    <article className="wrap page">
      <Link className="back" href="/creators">
        Creators
      </Link>
      <h1>{c.name}</h1>
      <p className="lead">
        {c.field} · {c.joined ? "Joined creator" : "External creator"}
      </p>
      <section className="spread">
        <h2>External influence</h2>
        <div>
          <div className="number">
            {c.score}
            <small> / 100</small>
          </div>
          <p>
            #{rank} in {c.field} · Dec 1, 2026
          </p>
          <dl>
            <dt>Total followers</dt>
            <dd>{c.followers.toLocaleString("en-US")}</dd>
            <dt>Smart Followers</dt>
            <dd>{c.smart.toLocaleString("en-US")}</dd>
            <dt>Inner Circle</dt>
            <dd>{c.inner ? "Member" : "No"}</dd>
          </dl>
          <p className="muted">
            Smart Followers count relevant field accounts. Inner Circle marks a
            core voice in this field. Both are illustrative external signals.
          </p>
        </div>
      </section>
      <section className="spread">
        <h2>Platform contributions</h2>
        <div>
          {c.joined ? (
            <dl>
              <dt>Approved works</dt>
              <dd>{c.works}</dd>
              <dt>Partner products</dt>
              <dd>{c.partners}</dd>
              <dt>Content tasks delivered</dt>
              <dd>{c.tasks}</dd>
            </dl>
          ) : (
            <p>No platform cooperation on record.</p>
          )}
        </div>
      </section>
      <section className="spread">
        <h2>Product notes</h2>
        <div>
          {notes
            .filter((n) => n.author === id)
            .map((n) => (
              <Link
                className="entry"
                key={n.id}
                href={"/products/" + n.product + "/#note-" + n.id}
              >
                <small>
                  {findProduct(n.product).name} · {n.source} · {n.relationship}
                </small>
                <p>{n.text}</p>
              </Link>
            ))}
        </div>
      </section>
    </article>
  );
}
