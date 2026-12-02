import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { ArrowRight, ArrowUpRight, CalendarDays, ChevronDown, Star } from "lucide-react";
import { creators, findCreator, inBenchmark, notes, period, products, share, total, type Field, type Product } from "../lib/data";
import { FieldPicker, Search } from "../components/IndexTools";
import { Avatar, EmptyState, PageHeader, ProductMark } from "../components/UI";
import { MindshareChart } from "../components/Charts";
import styles from "../styles/Discover.module.css";

// Benchmarked products share a denominator. Other products follow in trending order.
function benchmarkCount(product: Product) {
  return inBenchmark(product) ? product.count : -1;
}

export default function Discover() {
  const [field, setField] = useState<Field>("Productivity");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Trending");
  const group = products.filter((product) => product.field === field);
  const byShare = group.filter(inBenchmark).sort((a, b) => b.count - a.count);
  const visible = group
    .filter((product) =>
      `${product.name} ${product.summary}`
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
    )
    .sort((a, b) =>
      sort === "Latest release"
        ? b.date.localeCompare(a.date)
        : sort === "Community picks"
          ? b.votes - a.votes
          : sort === "Mindshare"
            ? benchmarkCount(b) - benchmarkCount(a) || a.rank - b.rank
            : a.rank - b.rank,
    );
  const voices = creators
    .filter((creator) => creator.field === field)
    .sort((a, b) => b.score - a.score);
  return (
    <div className={`page-content ${styles.page}`}>
      <Head>
        <title>Product Discovery · Marketing Tools Demo</title>
      </Head>
      <PageHeader title="Product Discovery" action={
        <span className="date-chip"><CalendarDays size={14} />{period}</span>
      } />
      <div className={styles.toolbar}>
        <FieldPicker value={field} onChange={setField} />
        <div className={styles.controls}>
          <Search what="products" value={query} onChange={setQuery} />
          <select className="filter-select" aria-label="Product order" value={sort}
            onChange={(event) => setSort(event.target.value)}>
            {["Trending", "Latest release", "Community picks", "Mindshare"].map((option) =>
              <option key={option}>{option}</option>
            )}
          </select>
        </div>
      </div>

      <div className={styles.columns}>
        <section aria-labelledby="discovery-products">
          <h2 id="discovery-products" className={styles.heading}>This week’s products</h2>
          <ol className={styles.list}>
            {visible.map((product, index) => {
              const note = index === 0 && notes.find((item) => item.product === product.id);
              return (
                <li className={styles.entry} key={product.id}>
                  <Link href={`/products/${product.id}`} className={styles.product}>
                    <span className={styles.rank}>
                      {sort === "Mindshare" && !inBenchmark(product) ? "—" : String(sort === "Trending" ? product.rank : index + 1).padStart(2, "0")}
                    </span>
                    <ProductMark id={product.id} size={54} />
                    <div>
                      <h3>{product.name}</h3>
                      <p>{product.summary}</p>
                      <span className={styles.meta}>
                        {sort === "Mindshare" ? (inBenchmark(product) ? `${share(product)}% of benchmark discussions` : "Outside this week’s benchmark") : sort === "Latest release" ? `Released ${product.date}` : (
                          <><Star size={13} /> {product.votes} community picks</>
                        )}
                      </span>
                    </div>
                    <ArrowUpRight size={18} className={styles.arrow} />
                  </Link>
                  {note && (
                    <div className={styles.perspective}>
                      <blockquote>
                        <Link href={`/products/${product.id}#note-${note.id}`}>“{note.text}”</Link>
                      </blockquote>
                      <div className={styles.byline}>
                        <Link href={`/creators/${note.author}`}>
                          <Avatar id={note.author} size={22} />{findCreator(note.author).name}
                        </Link>
                        <span>{note.source === "External X" ? "External X · Mock" : note.source}</span>
                        <span>{note.relationship}</span>
                      </div>
                    </div>
                  )}
                </li>
              );
            })}
          </ol>
          {!visible.length && <EmptyState title="No products found"
            description={`Try another name in ${field}.`}
            action={<button className="btn btn-secondary" onClick={() => setQuery("")}>Clear search</button>}
          />}
        </section>

        <aside className={styles.rail} aria-labelledby="market-pulse">
          <h2 id="market-pulse" className={styles.heading}>Market pulse</h2>
          <section className={styles.railSection}>
            <h3>Weekly discussion share</h3>
            <div className={styles.shares}>
              {byShare.map((product) => (
                <Link href={`/products/${product.id}#mindshare`} key={product.id}>
                  <span>{product.name}</span>
                  <span className={styles.track} aria-hidden="true">
                    <span style={{ width: `${share(product)}%` }} />
                  </span>
                  <strong>{share(product)}%</strong>
                </Link>
              ))}
            </div>
            <p className={styles.caption}>
              {total(byShare[0]).toLocaleString("en-US")} valid X discussions across {byShare.length} benchmark products in {field}. {period} · Demo data.
            </p>
            <details className={styles.trends}>
              <summary>7-day trends <ChevronDown size={15} /></summary>
              <MindshareChart product={byShare[0]} compact />
            </details>
          </section>
          <section className={styles.railSection}>
            <h3>Creators in {field}</h3>
            <p className={styles.caption}>By external field influence</p>
            {voices.map((creator) => (
              <Link className={styles.voice} href={`/creators/${creator.id}`} key={creator.id}>
                <Avatar id={creator.id} size={32} />
                <strong>{creator.name}</strong><span>{creator.score}/100</span>
              </Link>
            ))}
            <Link href="/creators" className={styles.more}>All creators <ArrowRight size={14} /></Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
