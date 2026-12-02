import Head from "next/head";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Star,
  MessageSquare,
  NotebookPen,
  Info,
} from "lucide-react";
import {
  products,
  findProduct,
  findCreator,
  notes,
  plans,
  period,
  share,
  total,
  peers,
  snapshot,
  sortViewpoints,
  type ViewpointOrder,
  type Note,
} from "../../../lib/data";
import { useSession } from "../../../components/Session";
import { ViewpointSort } from "../../../components/IndexTools";
import { AmbassadorList, ContentChallenge } from "../../../components/OpportunityListings";
import { SnapshotLabel } from "../../../components/Programs";
import layout from "../../../styles/Discover.module.css";
import styles from "../../../styles/ProductDetail.module.css";
import { MindshareChart } from "../../../components/Charts";
import {
  Avatar,
  Badge,
  Dialog,
  EmptyState,
  PanelHeader,
  ProductMark,
  TabBar,
  ViewpointLikes,
} from "../../../components/UI";

export const getStaticPaths = () => ({
  paths: products.map((product) => ({ params: { id: product.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});

const sections = ["overview", "discussion", "mindshare", "opportunities"];
const percentage = (value: number) => `${Number(value.toFixed(1))}%`;
const dateLabel = (timestamp: string) =>
  new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export default function ProductPage({ id }: { id: string }) {
  const product = findProduct(id);
  const { role } = useSession();
  const router = useRouter();
  const productNotes = notes.filter((note) => note.product === id);
  const authors = Array.from(new Set(productNotes.map((note) => note.author)));
  const productPlans = plans.filter((plan) => plan.product === id);
  const opportunityCount = productPlans.length +
    (id === "nova-wallet" ? 1 : 0);
  const [active, setActive] = useState("overview");
  const [source, setSource] = useState("all");
  const [author, setAuthor] = useState("all");
  const [order, setOrder] = useState<ViewpointOrder>("latest");
  const [reference, setReference] = useState<Note | null>(null);
  const [pendingNote, setPendingNote] = useState<string | null>(null);
  const [highlightedNote, setHighlightedNote] = useState<string | null>(null);
  const visibleNotes = productNotes.filter(
    (note) =>
      (source === "all" || note.source === source) &&
      (author === "all" || note.author === author),
  );

  useEffect(() => {
    // Next's initial hash scroll can run before a hidden tab is mounted. Restore it after rendering.
    function syncLocation() {
      const hash = window.location.hash.slice(1);
      if (hash.startsWith("note-")) {
        const noteId = hash.slice(5);
        setActive("discussion");
        setSource("all");
        setAuthor("all");
        setHighlightedNote(noteId);
        setPendingNote(
          notes.some((note) => note.product === id && note.id === noteId)
            ? noteId
            : null,
        );
      } else {
        setActive(sections.includes(hash) ? hash : "overview");
        setPendingNote(null);
        setHighlightedNote(null);
      }
    }
    setSource("all");
    setAuthor("all");
    setReference(null);
    syncLocation();
    router.events.on("hashChangeComplete", syncLocation);
    router.events.on("routeChangeComplete", syncLocation);
    window.addEventListener("hashchange", syncLocation);
    return () => {
      router.events.off("hashChangeComplete", syncLocation);
      router.events.off("routeChangeComplete", syncLocation);
      window.removeEventListener("hashchange", syncLocation);
    };
  }, [id, router.events]);

  useEffect(() => {
    if (active !== "discussion" || !pendingNote) return;
    const frame = window.requestAnimationFrame(() => {
      const target = document.getElementById(`note-${pendingNote}`);
      if (target) {
        target.scrollIntoView({ block: "start", behavior: "instant" });
        target.focus({ preventScroll: true });
        setPendingNote(null);
      }
    });
    return () => window.cancelAnimationFrame(frame);
  }, [active, pendingNote, source, author, id]);

  function changeTab(value: string) {
    setActive(value);
    setPendingNote(null);
    setHighlightedNote(null);
    void router.replace(`/products/${id}#${value}`, undefined, {
      shallow: true,
      scroll: false,
    });
  }

  function openNote(noteId: string) {
    setSource("all");
    setAuthor("all");
    setActive("discussion");
    setHighlightedNote(noteId);
    setPendingNote(noteId);
  }

  const writeAction =
    role === "luna-chen" ? (
      <Link className="btn btn-primary" href={`/products/${id}/write`}>
        <NotebookPen size={16} />
        Write a viewpoint
      </Link>
    ) : undefined;

  return (
    <article className={`page-content ${layout.page} ${styles.page}`}>
      <Head><title>{product.name} · Product Discovery</title></Head>
      <Link href="/" className="back-link">
        <ArrowLeft size={15} /> Product Discovery
      </Link>
      <header className={styles.header}>
        <ProductMark id={id} size={60} previewName={product.name} />
        <div>
          <p className={styles.meta}>{product.brand} · {product.field}</p>
          <h1>{product.name}</h1>
          <p>{product.summary}</p>
        </div>
        {writeAction}
      </header>
      <TabBar
        tabs={[
          { value: "overview", label: "Overview" },
          {
            value: "discussion",
            label: "Discussion",
            count: productNotes.length,
          },
          { value: "mindshare", label: "Mindshare" },
          {
            value: "opportunities",
            label: "Opportunities",
            count: opportunityCount,
          },
        ]}
        value={active}
        onChange={changeTab}
        label="Product sections"
      />

      {active === "overview" && (
        <section
          id="overview"
          className={layout.columns}
          aria-label="Product overview"
        >
          <div>
            <section className={styles.section}>
              <h2>Product details</h2>
              <dl className={styles.facts}>
                <div><dt>Features</dt><dd>{product.features.join(" · ")}</dd></div>
                <div><dt>Released</dt><dd>{dateLabel(`${product.date}T00:00:00Z`)}</dd></div>
                <div><dt>Demo website</dt><dd>{id}.example <small>(fictional)</small></dd></div>
              </dl>
            </section>
            <section className={styles.section}>
              <PanelHeader title="Viewpoints" action={
                productNotes.length > 0 && <button className="text-link" onClick={() => changeTab("discussion")}>
                  All discussion <ArrowRight size={15} />
                </button>
              } />
              {sortViewpoints(productNotes).slice(0, 2).map((note) => (
                <div className={styles.viewpoint} key={note.id}>
                  <blockquote><Link href={`/products/${id}#note-${note.id}`} scroll={false}
                    onClick={() => openNote(note.id)}>“{note.text}”</Link></blockquote>
                  <div className={layout.byline}>
                    <Link href={`/creators/${note.author}`}>
                      <Avatar id={note.author} size={24} />{findCreator(note.author).name}
                    </Link>
                    <span>{note.source === "External X" ? "External X · Mock" : note.source}</span>
                    <span>{note.relationship}</span>
                    <ViewpointLikes count={note.likeCount} />
                  </div>
                  {note.timestamp.startsWith(snapshot.campaignResultDate) &&
                    <small className={styles.meta}>{snapshot.campaignResultLabel}</small>}
                </div>
              ))}
              {!productNotes.length && <p className={styles.meta}>No viewpoints yet.</p>}
            </section>
          </div>
          <aside className={layout.rail}>
            <section className={styles.section}>
              <h2>Weekly Mindshare</h2>
              <p className={styles.meta}>{period}</p>
              <div className={styles.share}>
                <strong>{percentage(share(product))}</strong>
                <span>{product.change > 0 ? "+" : ""}{product.change} pp vs last week</span>
              </div>
              <p className={styles.meta}>{product.count.toLocaleString("en-US")} of {total(product).toLocaleString("en-US")} valid X discussions across the three {product.field} products.</p>
              <h3 className={styles.peerHeading}>Also in {product.field}</h3>
              {peers(product).filter((peer) => peer.id !== id).map((peer) => (
                <Link key={peer.id} className={layout.voice} href={`/products/${peer.id}`}>
                  <ProductMark id={peer.id} size={28} /><strong>{peer.name}</strong>
                  <span>{percentage(share(peer))}</span><ArrowUpRight size={14} />
                </Link>
              ))}
              <button className={layout.more} onClick={() => changeTab("mindshare")}>
                Compare trends <ArrowRight size={15} />
              </button>
            </section>
            <div className={styles.picks}><Star size={15} />{product.votes.toLocaleString("en-US")} community picks</div>
          </aside>
        </section>
      )}

      {active === "discussion" && (
        <section
          id="discussion"
          className={styles.panel}
          aria-label="Product discussion"
        >
          <PanelHeader
            title="Viewpoints"
          />
          <div className="toolbar discussion-toolbar">
            <label className="filter-label">
              <span>Source</span>
              <select
                className="filter-select"
                aria-label="Filter viewpoints by source"
                value={source}
                onChange={(event) => setSource(event.target.value)}
              >
                <option value="all">All sources</option>
                <option value="Platform opinion">Platform opinions</option>
                <option value="External X">External X examples</option>
              </select>
            </label>
            <label className="filter-label">
              <span>Author</span>
              <select
                className="filter-select"
                aria-label="Filter viewpoints by author"
                value={author}
                onChange={(event) => setAuthor(event.target.value)}
              >
                <option value="all">All authors</option>
                {authors.map((authorId) => (
                  <option value={authorId} key={authorId}>
                    {findCreator(authorId).name}
                  </option>
                ))}
              </select>
            </label>
            <ViewpointSort value={order} onChange={setOrder} />
            <span className="muted filter-result-count">
              {visibleNotes.length} of {productNotes.length} viewpoints
            </span>
          </div>
          <div className="card-list">
            {sortViewpoints(visibleNotes, order).map((note) => (
              <article
                className={`note-card${highlightedNote === note.id ? " is-target" : ""}`}
                key={note.id}
                id={`note-${note.id}`}
                tabIndex={-1}
              >
                <div className="note-meta">
                  <Link
                    className="note-author"
                    href={`/creators/${note.author}`}
                  >
                    <Avatar id={note.author} size={36} />
                    <strong>{findCreator(note.author).name}</strong>
                  </Link>
                  <time className="muted" dateTime={note.timestamp}>
                    {dateLabel(note.timestamp)}
                  </time>
                </div>
                <blockquote>“{note.text}”</blockquote>
                <div className="note-disclosures">
                  <div>
                    <span className="muted">Source</span>
                    <Badge
                      tone={note.source === "External X" ? "blue" : "green"}
                    >
                      {note.source === "External X"
                        ? "External X · Mock"
                        : "Platform opinion"}
                    </Badge>
                  </div>
                  <div>
                    <span className="muted">Relationship</span>
                    <Badge tone="neutral">{note.relationship}</Badge>
                  </div>
                  <ViewpointLikes count={note.likeCount} />
                </div>
                <p className="note-description muted">
                  {note.sourceDescription}
                </p>
                <div className="note-footer">
                  <Link className="text-link" href={`/creators/${note.author}`}>
                    Creator profile
                    <ArrowUpRight size={14} />
                  </Link>
                  <Link
                    className="text-link"
                    href={`/products/${id}#note-${note.id}`}
                    scroll={false}
                    onClick={() => openNote(note.id)}
                  >
                    <MessageSquare size={14} />
                    Viewpoint link
                  </Link>
                  {note.source === "External X" && (
                    <button
                      type="button"
                      className="btn btn-secondary btn-small"
                      onClick={() => setReference(note)}
                    >
                      View mock reference
                    </button>
                  )}
                </div>
              </article>
            ))}
          </div>
          {!visibleNotes.length && (
            <EmptyState
              title="No viewpoints match"
              description="Try a different source or author."
              action={
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => {
                    setSource("all");
                    setAuthor("all");
                  }}
                >
                  Clear filters
                </button>
              }
            />
          )}
        </section>
      )}

      {active === "mindshare" && (
        <section
          id="mindshare"
          className={styles.panel}
          aria-label="Product Mindshare"
        >
          <PanelHeader
            title={`${product.field} Mindshare`}
            description={`Weekly share · ${product.count.toLocaleString("en-US")} of ${total(product).toLocaleString("en-US")} valid X discussions · ${percentage(share(product))}`}
          />
          <MindshareChart product={product} />
        </section>
      )}

      {active === "opportunities" && (
        <section
          id="opportunities"
          className={styles.panel}
          aria-label="Product opportunities"
        >
          <PanelHeader title="Opportunities" action={opportunityCount > 0 && <SnapshotLabel />} />
          {opportunityCount > 0 ? (
            <>
              {id === "nova-wallet" && <section className={styles.programGroup}>
                <h3>Content Rewards</h3>
                <ContentChallenge />
              </section>}
              {productPlans.length > 0 && <section className={styles.programGroup}>
                <h3>Ambassador Programs</h3>
                <AmbassadorList items={productPlans} />
              </section>}
            </>
          ) : (
            <EmptyState
              title="No opportunities yet"
              description="Browse ambassador programs for other products."
              action={
                <Link className="btn btn-secondary" href="/opportunities/ambassador-programs">
                  Explore ambassador programs
                  <ArrowRight size={15} />
                </Link>
              }
            />
          )}
        </section>
      )}

      <Dialog
        open={reference !== null}
        onClose={() => setReference(null)}
        title="Fictional X reference"
      >
        {reference && (
          <div className="reference-dialog">
            <Badge tone="blue">Read-only mock · Not a real X post</Badge>
            <div className="note-meta section-gap">
              <Avatar id={reference.author} size={36} />
              <strong>{findCreator(reference.author).name}</strong>
              <time className="muted" dateTime={reference.timestamp}>
                {dateLabel(reference.timestamp)}
              </time>
            </div>
            <blockquote>“{reference.text}”</blockquote>
            <dl className="detail-facts">
              <div>
                <dt>Source</dt>
                <dd>External X-style example</dd>
              </div>
              <div>
                <dt>Relationship</dt>
                <dd>{reference.relationship}</dd>
              </div>
              <div>
                <dt>Demo reference</dt>
                <dd>
                  <code>{reference.reference}</code>
                </dd>
              </div>
            </dl>
            <p>{reference.sourceDescription}</p>
            <div className="demo-notice">
              <Info size={18} aria-hidden="true" />
              <p>
                This fictional reference has no real post, external URL or
                endorsement. It cannot be reposted, liked or edited.
              </p>
            </div>
          </div>
        )}
      </Dialog>
    </article>
  );
}
