import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, CalendarDays, ChevronDown } from "lucide-react";
import { creators, findProduct, notes, type Field } from "../../lib/data";
import { FieldPicker, Search } from "../../components/IndexTools";
import { Avatar, EmptyState, InnerCircleBadge, PageHeader } from "../../components/UI";
import layout from "../../styles/Discover.module.css";
import styles from "../../styles/Creators.module.css";

const count = (value: number) => value.toLocaleString("en-US");

export default function Creators() {
  const [field, setField] = useState<Field>("Productivity");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const ranked = creators
    .filter((creator) => creator.field === field)
    .sort((a, b) => b.score - a.score);
  const visible = ranked.filter(
    (creator) =>
      creator.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (status === "all" || creator.joined === (status === "joined")),
  );

  function resetFilters() {
    setQuery("");
    setStatus("all");
  }

  return (
    <div className={`page-content ${layout.page}`}>
      <Head><title>Creators · Marketing Tools Demo</title></Head>
      <PageHeader title="Creators" action={
        <span className="date-chip"><CalendarDays size={14} />Dec 1, 2026</span>
      } />
      <div className={layout.toolbar}>
        <FieldPicker value={field} onChange={setField} label="Creator field" />
        <div className={layout.controls}>
          <Search what="creators" value={query} onChange={setQuery} />
          <select className="filter-select" aria-label="Creator type"
            value={status} onChange={(event) => setStatus(event.target.value)}>
            <option value="all">All creators</option>
            <option value="joined">Platform creators</option>
            <option value="external">External creators</option>
          </select>
        </div>
      </div>

      <section className={styles.directory} aria-labelledby="directory-heading">
        <header className={styles.header}>
          <div>
            <h2 id="directory-heading">
              {field} creators <span aria-live="polite">{visible.length} of {ranked.length}</span>
            </h2>
            <p>Ranked by external influence within {field}.</p>
          </div>
          <details className={styles.guide}>
            <summary>About these metrics <ChevronDown size={15} /></summary>
            <dl>
              <dt>Field influence</dt><dd>A demo score out of 100 for creators in the same field.</dd>
              <dt>Smart Followers</dt><dd>Followers who belong to the Inner Circle in this creator’s field.</dd>
              <dt>Inner Circle</dt><dd>Marks a core voice in this field. Both platform and external creators can carry this label.</dd>
              <dt>Creator type</dt><dd>Platform creators have joined the JE Labs creator platform. External creators appear here through their public product discussions.</dd>
            </dl>
          </details>
        </header>

        {visible.length > 0 ? (
          <table className={styles.table}>
            <caption className="sr-only">Creator rankings within {field}</caption>
            <thead>
              <tr>
                <th scope="col">Rank</th><th scope="col">Creator</th>
                <th scope="col">Field influence</th><th scope="col">Smart Followers</th>
                <th scope="col">Creator type</th>
              </tr>
            </thead>
            <tbody>
              {visible.map((creator) => {
                const note = notes.find((item) =>
                  item.author === creator.id && findProduct(item.product).field === field
                );
                return (
                  <tr key={creator.id}>
                    <td className={styles.rank}>{String(ranked.indexOf(creator) + 1).padStart(2, "0")}</td>
                    <td className={styles.identity}>
                      <Link href={`/creators/${creator.id}`} className={styles.person}>
                        <Avatar id={creator.id} size={44} />
                        <span>
                          <span className={styles.nameLine}>
                            <strong>{creator.name}</strong>
                            {creator.inner && <InnerCircleBadge />}
                          </span>
                          <small>{count(creator.followers)} followers</small>
                        </span>
                      </Link>
                      {note && (
                        <div className={styles.viewpoint}>
                          <Link href={`/products/${note.product}#note-${note.id}`}>
                            {findProduct(note.product).name} · {note.topic}
                            <ArrowUpRight size={14} aria-hidden="true" />
                          </Link>
                          <p>
                            <span><span className="sr-only">Source: </span>{note.source === "External X" ? "External X · Mock" : note.source}</span>
                            <span><span className="sr-only">Relationship: </span>{note.relationship}</span>
                          </p>
                        </div>
                      )}
                    </td>
                    <td className={styles.metric} data-label="Field influence">
                      <strong className={styles.score}>{creator.score}</strong><small> / 100</small>
                    </td>
                    <td className={styles.metric} data-label="Smart Followers">{count(creator.smart)}</td>
                    <td className={styles.membership} data-label="Creator type">
                      {creator.joined ? "Platform creator" : "External creator"}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        ) : (
          <EmptyState title="No matching creators" description={`Try another name or creator type in ${field}.`}
            action={<button type="button" className="btn btn-secondary" onClick={resetFilters}>Clear filters</button>}
          />
        )}
        <p className={styles.footnote}>Demo snapshot · Fictional creators and metrics.</p>
      </section>
    </div>
  );
}
