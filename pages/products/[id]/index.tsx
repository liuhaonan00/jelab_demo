import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  Check,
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
  type Note,
} from "../../../lib/data";
import { useSession } from "../../../components/Session";
import { Programs } from "../../../components/Programs";
import { MindshareChart } from "../../../components/Charts";
import {
  Avatar,
  Badge,
  Dialog,
  EmptyState,
  PanelHeader,
  ProductMark,
  StatTile,
  TabBar,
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
  const opportunityCount =
    plans.filter((plan) => plan.product === id).length +
    (id === "nova-wallet" ? 1 : 0);
  const [active, setActive] = useState("overview");
  const [source, setSource] = useState("all");
  const [author, setAuthor] = useState("all");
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
        target.scrollIntoView({ block: "start", behavior: "auto" });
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
    <article className="page-content product-detail-page">
      <Link href="/" className="back-link">
        <ArrowLeft size={16} />
        Discover products
      </Link>
      <header className="detail-hero">
        <div className="detail-identity">
          <ProductMark id={id} size={64} />
          <div>
            <div className="detail-badges">
              <Badge tone="neutral">{product.field}</Badge>
              <span className="muted">by {product.brand}</span>
            </div>
            <h1>{product.name}</h1>
            <p>{product.summary}</p>
          </div>
        </div>
        <div className="heading-action">{writeAction}</div>
      </header>
      <div className="stats-grid product-detail-stats">
        <StatTile
          label="Weekly Mindshare"
          value={percentage(share(product))}
          detail={
            <span
              className={
                product.change > 0
                  ? "positive"
                  : product.change < 0
                    ? "negative"
                    : "muted"
              }
            >
              {product.change > 0 ? "+" : ""}
              {product.change} pp vs last week
            </span>
          }
        />
        <StatTile
          label="Valid X discussions"
          value={product.count.toLocaleString("en-US")}
          detail={`of ${total(product).toLocaleString("en-US")} across 3 ${product.field} products`}
        />
        <StatTile
          label="Previous week share"
          value={percentage(share(product) - product.change)}
          detail="Nov 17–23 · Same comparison set"
        />
        <StatTile
          label="Community recommendations"
          value={product.votes.toLocaleString("en-US")}
          detail="Illustrative product recommendations"
        />
      </div>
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
          className="two-column section-gap product-overview"
          aria-label="Product overview"
        >
          <div className="card-list">
            <section className="panel">
              <PanelHeader
                title={`About ${product.name}`}
                description="A closer look at the product and what it does."
              />
              <p>{product.summary}</p>
              <div className="feature-grid">
                {product.features.map((feature) => (
                  <div className="product-feature" key={feature}>
                    <Check size={16} aria-hidden="true" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
              <dl className="detail-facts">
                <div>
                  <dt>Field</dt>
                  <dd>{product.field}</dd>
                </div>
                <div>
                  <dt>Brand</dt>
                  <dd>{product.brand}</dd>
                </div>
                <div>
                  <dt>Released</dt>
                  <dd>{dateLabel(`${product.date}T00:00:00Z`)}</dd>
                </div>
                <div>
                  <dt>Demo website</dt>
                  <dd>
                    {product.id}.example{" "}
                    <span className="muted">(fictional, not linked)</span>
                  </dd>
                </div>
              </dl>
            </section>
            <section className="panel">
              <PanelHeader
                title="Product perspectives"
                description="Specific observations, with source and relationship disclosed."
                action={
                  <button
                    type="button"
                    className="btn btn-secondary"
                    onClick={() => changeTab("discussion")}
                  >
                    All discussion
                    <ArrowRight size={15} />
                  </button>
                }
              />
              <div className="card-list">
                {productNotes.slice(0, 2).map((note) => (
                  <Link
                    key={note.id}
                    href={`/products/${id}#note-${note.id}`}
                    scroll={false}
                    onClick={() => openNote(note.id)}
                    className="note-preview"
                  >
                    <div className="note-meta">
                      <Avatar name={findCreator(note.author).name} size={32} />
                      <strong>{findCreator(note.author).name}</strong>
                      <Badge
                        tone={note.source === "External X" ? "blue" : "green"}
                      >
                        {note.source === "External X"
                          ? "External X · Mock"
                          : "Platform opinion"}
                      </Badge>
                    </div>
                    <p>“{note.text}”</p>
                    <div className="note-preview-footer">
                      <span className="muted">
                        Relationship: {note.relationship}
                      </span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </div>
                  </Link>
                ))}
                {!productNotes.length && (
                  <EmptyState
                    title="No viewpoints yet"
                    description="There are no preset perspectives for this demo product."
                  />
                )}
              </div>
            </section>
          </div>
          <aside className="card-list">
            <section className="panel sidebar-panel">
              <PanelHeader
                title="Compare in this field"
                description={`Weekly discussion share · ${period}`}
              />
              <div className="card-list">
                {peers(product)
                  .filter((peer) => peer.id !== id)
                  .map((peer) => (
                    <Link
                      className="related-product"
                      href={`/products/${peer.id}`}
                      key={peer.id}
                    >
                      <ProductMark id={peer.id} size={36} />
                      <span>
                        <strong>{peer.name}</strong>
                        <small className="muted">
                          {percentage(share(peer))} Mindshare
                        </small>
                      </span>
                      <ArrowUpRight size={16} aria-hidden="true" />
                    </Link>
                  ))}
              </div>
              <button
                type="button"
                className="btn btn-secondary full-width section-gap"
                onClick={() => changeTab("mindshare")}
              >
                Compare 7-day trends
                <ArrowRight size={15} />
              </button>
            </section>
            <section className="panel sidebar-panel">
              <PanelHeader title="Work with this product" />
              <p className="muted">
                {opportunityCount
                  ? `${opportunityCount} preset opportunities across content rewards and community collaboration.`
                  : "No preset collaboration opportunities for this product."}
              </p>
              {opportunityCount > 0 && (
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={() => changeTab("opportunities")}
                >
                  View opportunities
                  <ArrowRight size={15} />
                </button>
              )}
            </section>
            <div className="demo-notice">
              <Info size={17} aria-hidden="true" />
              <p>
                Fictional product, people and discussions. These examples are
                not endorsements or live metrics.
              </p>
            </div>
          </aside>
        </section>
      )}

      {active === "discussion" && (
        <section
          id="discussion"
          className="panel section-gap"
          aria-label="Product discussion"
        >
          <PanelHeader
            title="Discussion & viewpoints"
            description="Source tells you where a perspective appears. Relationship tells you whether it is linked to a collaboration."
            action={writeAction}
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
            <span className="muted filter-result-count">
              {visibleNotes.length} of {productNotes.length} viewpoints
            </span>
          </div>
          <div className="card-list">
            {visibleNotes.map((note) => (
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
                    <Avatar name={findCreator(note.author).name} size={36} />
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
          className="panel section-gap"
          aria-label="Product Mindshare"
        >
          <PanelHeader
            title={`${product.field} Mindshare`}
            description="A common percentage scale and fixed date window make all three products directly comparable."
            action={<Badge tone="neutral">7-day demo snapshot</Badge>}
          />
          <MindshareChart product={product} />
          <div className="demo-notice">
            <Info size={18} aria-hidden="true" />
            <p>
              Weekly share = {product.count.toLocaleString("en-US")} /{" "}
              {total(product).toLocaleString("en-US")} valid X discussions ={" "}
              <strong>{percentage(share(product))}</strong>. The change is
              measured in percentage points, not percent growth. Content views
              and rewards are excluded from this denominator.
            </p>
          </div>
        </section>
      )}

      {active === "opportunities" && (
        <section
          id="opportunities"
          className="panel section-gap"
          aria-label="Product opportunities"
        >
          <PanelHeader
            title="Collaboration opportunities"
            description="Short-term Content Rewards and longer-term Community plans are different types of collaboration."
          />
          {opportunityCount > 0 ? (
            <>
              <div className="card-list">
                <Programs product={id} />
              </div>
              {id === "nova-wallet" && (
                <p className="muted section-gap">
                  YouTube challenge: Dec 17–30 · USD{" "}
                  {snapshot.campaignPoolUsd.toLocaleString("en-US")} shared pool
                  · {snapshot.campaignResultLabel}. No submission, review,
                  settlement or payment is performed.
                </p>
              )}
            </>
          ) : (
            <EmptyState
              title="No preset opportunities"
              description="This demo product has a basic profile without a collaboration sample."
              action={
                <Link className="btn btn-secondary" href="/opportunities">
                  Explore opportunities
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
              <Avatar name={findCreator(reference.author).name} size={36} />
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
