import Link from "next/link";
import { useEffect, useState } from "react";
import {
  products,
  findProduct,
  findCreator,
  notes,
  period,
  share,
  total,
  peers,
  dailyCounts,
  illustrated,
  type Product,
} from "../../../lib/data";
import { useSession } from "../../../components/Session";
import { Programs } from "../../../components/Programs";
export const getStaticPaths = () => ({
  paths: products.map((p) => ({ params: { id: p.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});
const chapters = [
  ["notes", "Field notes"],
  ["mindshare", "Mindshare"],
  ["opportunities", "Opportunities"],
] as const;
function Mindshare({ p }: { p: Product }) {
  const counts = dailyCounts(p),
    group = peers(p);
  const daily = counts.map((count, i) =>
    Math.round(
      (count / group.reduce((sum, peer) => sum + dailyCounts(peer)[i], 0)) *
        100,
    ),
  );
  const points = daily.map((value, i) => [
    12 + i * 76,
    92 -
      ((value - Math.min(...daily)) * 68) /
        (Math.max(...daily) - Math.min(...daily) || 1),
  ]);
  return (
    <>
      <div className="number">
        {share(p)}%{" "}
        <small>
          {p.change > 0 ? "+" : ""}
          {p.change} pp vs last week
        </small>
      </div>
      <p>
        {p.count.toLocaleString("en-US")} of {total(p).toLocaleString("en-US")}{" "}
        qualifying X discussions across these three {p.field} products.
      </p>
      <figure className="trend">
        <figcaption>Daily share · {period}</figcaption>
        <svg
          viewBox="0 0 480 116"
          role="img"
          aria-label={
            "Daily share: " +
            daily.map((v, i) => "Nov " + (24 + i) + ", " + v + "%").join("; ")
          }
        >
          <polyline
            points={points.map((pt) => pt.join(",")).join(" ")}
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
          />
          {points.map(([x, y], i) => (
            <circle key={i} cx={x} cy={y} r="3" fill="currentColor">
              <title>
                Nov {24 + i}: {daily[i]}%
              </title>
            </circle>
          ))}
        </svg>
        <div className="axis">
          <span>Nov 24 · {daily[0]}%</span>
          <span>Nov 30 · {daily.at(-1)}%</span>
        </div>
      </figure>
      <dl>
        {group.map((other) => (
          <div className="peer" key={other.id}>
            <dt>{other.name}</dt>
            <dd>{share(other)}%</dd>
          </div>
        ))}
      </dl>
      <small>
        Prior week: Nov 17–23 · Same comparison set · Snapshot Dec 1, 12:00
        Beijing
      </small>
    </>
  );
}
export default function ProductPage({ id }: { id: string }) {
  const p = findProduct(id),
    { role } = useSession(),
    [active, setActive] = useState("notes");
  useEffect(() => {
    function update() {
      let next = "notes";
      for (const [key] of chapters) {
        const section = document.getElementById(key);
        if (section && section.getBoundingClientRect().top < innerHeight * 0.55)
          next = key;
      }
      setActive(next);
    }
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, [id]);
  return (
    <article>
      <section
        className={"profile-cover " + (illustrated(id) ? "illustrated" : "")}
      >
        <div className="wrap">
          <Link href="/" className="back">
            Product index
          </Link>
          <div className="feature">
            <div className="cover-copy">
              <div className="kicker">
                {p.field} <span>/</span> {p.brand}
              </div>
              <h1>{p.name}</h1>
              <p>{p.summary}</p>
              <small>{p.features.join(" · ")}</small>
              <small>Website · {p.id}.example (demo)</small>
              <p>
                <a className="text-link" href="#notes">
                  Read the field notes ↓
                </a>
              </p>
            </div>
            {illustrated(id) && (
              <div className="print">
                <img
                  src={"/" + id + ".jpg"}
                  alt={"Editorial ink illustration for " + p.name}
                />
              </div>
            )}
          </div>
        </div>
      </section>
      <div className="paper">
        <div className="wrap story">
          <aside>
            <strong>{p.name}</strong>
            <nav aria-label="Profile sections">
              {chapters.map(([key, label]) => (
                <a
                  key={key}
                  aria-current={active === key ? "location" : undefined}
                  href={"#" + key}
                >
                  {label}
                </a>
              ))}
            </nav>
          </aside>
          <div>
            <section id="notes" className="chapter">
              <h2>Field notes</h2>
              {notes
                .filter((n) => n.product === id)
                .map((n, i) => (
                  <div
                    className={"note " + (!i ? "first" : "")}
                    key={n.id}
                    id={"note-" + n.id}
                  >
                    <blockquote>“{n.text}”</blockquote>
                    <Link className="text-link" href={"/creators/" + n.author}>
                      {findCreator(n.author).name}
                    </Link>
                    <small>
                      {n.source} · {n.relationship}
                    </small>
                  </div>
                ))}
              {role === "luna-chen" && (
                <Link
                  className="action secondary"
                  href={"/products/" + id + "/write"}
                >
                  Write a viewpoint
                </Link>
              )}
            </section>
            <section id="mindshare" className="chapter">
              <h2>{p.field} mindshare</h2>
              <Mindshare p={p} />
            </section>
            <section id="opportunities" className="chapter">
              <h2>Opportunities</h2>
              <Programs product={id} />
            </section>
          </div>
        </div>
      </div>
    </article>
  );
}
