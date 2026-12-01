import Link from "next/link";
import { useState } from "react";
import { findProduct, products, share, period, type Field } from "../lib/data";
import { FieldPicker, Search } from "../components/IndexTools";
export default function Discover() {
  const [feature, setFeature] = useState("nova-wallet"),
    [field, setField] = useState<Field>("Productivity"),
    [q, setQ] = useState(""),
    [sort, setSort] = useState("Trending");
  const lead = findProduct(feature);
  const results = products
    .filter(
      (p) =>
        p.field === field &&
        (p.name + " " + p.summary)
          .toLowerCase()
          .includes(q.trim().toLowerCase()),
    )
    .sort((a, b) => {
      if (sort === "Latest release") return b.date.localeCompare(a.date);
      if (sort === "Community picks") return b.votes - a.votes;
      if (sort === "Mindshare") return share(b) - share(a);
      return a.rank - b.rank;
    });
  return (
    <div className="wrap">
      <div className="edition">
        <span>Product discovery</span>
        <time dateTime="2026-12-01">December 1, 2026</time>
      </div>
      <section className="feature">
        <div className="cover-copy">
          <div className="kicker">
            Featured profile <span>/</span> {lead.field}
          </div>
          <h1>{lead.name}</h1>
          <p>{lead.summary}</p>
          <Link className="action" href={"/products/" + lead.id}>
            Read profile <span aria-hidden="true">↗</span>
          </Link>
        </div>
        <div className="print">
          <img
            src={"/" + lead.id + ".jpg"}
            alt={
              lead.id === "orbit"
                ? "Ink print of an open weekly planner"
                : "Ink print of a wallet with an unfurling receipt"
            }
          />
        </div>
      </section>
      <div className="cover-foot">
        <span>Featured profiles</span>
        <div>
          {["nova-wallet", "orbit"].map((id) => (
            <button
              key={id}
              aria-pressed={feature === id}
              onClick={() => setFeature(id)}
            >
              {findProduct(id).name}
            </button>
          ))}
        </div>
      </div>
      <section className="catalog" id="index">
        <div className="section-title">
          <h2>Product index</h2>
          <span>{period}</span>
        </div>
        <div className="tools">
          <FieldPicker value={field} onChange={setField} />
          <div className="control-group">
            <Search value={q} onChange={setQ} what="products" />
            <select
              aria-label="Product order"
              value={sort}
              onChange={(e) => setSort(e.target.value)}
            >
              {[
                "Trending",
                "Latest release",
                "Community picks",
                "Mindshare",
              ].map((s) => (
                <option key={s}>{s}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="index-head product-row">
          <span>Hot rank</span>
          <span>Product</span>
          <span>Mindshare</span>
          <span>{sort === "Latest release" ? "Released" : "Picks"}</span>
        </div>
        {results.map((p) => (
          <Link
            className="index-row product-row"
            key={p.id}
            href={"/products/" + p.id}
          >
            <span className="rank">{String(p.rank).padStart(2, "0")}</span>
            <span>
              <strong>{p.name}</strong>
              <small>{p.summary}</small>
            </span>
            <span>{share(p)}%</span>
            <span
              data-label={
                sort === "Latest release" ? "Released · " : "Community picks · "
              }
            >
              {sort === "Latest release" ? p.date : p.votes}
            </span>
          </Link>
        ))}
        {!results.length && <p>No matching products in {field}.</p>}
      </section>
    </div>
  );
}
