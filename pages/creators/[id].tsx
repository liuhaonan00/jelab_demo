import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowUpRight,
  Award,
  FileCheck2,
  Handshake,
  Info,
  Users,
} from "lucide-react";
import {
  creators,
  findCreator,
  findProduct,
  notes,
  getCreatorWorks,
  getCreatorProducts,
  historicalCooperations,
  plans,
  money,
  snapshot,
  type PlatformWork,
} from "../../lib/data";
import {
  Avatar,
  Badge,
  Dialog,
  EmptyState,
  PanelHeader,
  ProductMark,
  ProgressBar,
  StatTile,
} from "../../components/UI";

export const getStaticPaths = () => ({
  paths: creators.map((creator) => ({ params: { id: creator.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});

const count = (value: number) => value.toLocaleString("en-US");
const dateLabel = (timestamp: string) =>
  new Date(timestamp).toLocaleDateString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  });

export default function Profile({ id }: { id: string }) {
  const creator = findCreator(id);
  const rank =
    creators.filter(
      (other) => other.field === creator.field && other.score > creator.score,
    ).length + 1;
  const qualifiedWorks = getCreatorWorks(id);
  const partnerProducts = getCreatorProducts(id);
  const creatorNotes = notes.filter((note) => note.author === id);
  const cooperations = historicalCooperations.filter(
    (record) => record.userId === id,
  );
  const [reference, setReference] = useState<PlatformWork | null>(null);
  const taskNumbers = creator.tasks
    .split("/")
    .map((value) => Number(value.trim()));

  useEffect(() => setReference(null), [id]);

  return (
    <article className="page-content creator-profile-page">
      <Link className="back-link" href="/creators">
        <ArrowLeft size={16} />
        All creators
      </Link>
      <header className="detail-hero creator-profile-hero">
        <div className="detail-identity">
          <Avatar id={creator.id} size={64} previewName={creator.name} />
          <div>
            <div className="detail-badges">
              <Badge tone="neutral">{creator.field}</Badge>
              <Badge tone={creator.joined ? "green" : "neutral"}>
                {creator.joined ? "Joined JE Labs" : "External creator"}
              </Badge>
              {creator.inner && <Badge tone="purple">Inner Circle</Badge>}
            </div>
            <h1>{creator.name}</h1>
            <p className="muted">
              Product perspectives, external influence and recorded platform
              work.
            </p>
          </div>
        </div>
        <a className="btn btn-secondary" href="#product-viewpoints">
          View product perspectives
          <ArrowUpRight size={16} />
        </a>
      </header>

      <section
        className="panel section-gap"
        aria-labelledby="external-influence-title"
      >
        <div className="panel-heading">
          <div>
            <h2 id="external-influence-title">External influence</h2>
            <p>
              Illustrative reputation in {creator.field}, independent of
              platform work.
            </p>
          </div>
          <Badge tone="neutral">Dec 1, 2026 snapshot</Badge>
        </div>
        <div className="stats-grid external-influence-stats">
          <StatTile
            label="Field influence"
            value={
              <>
                {creator.score}
                <small className="muted"> / 100</small>
              </>
            }
            detail={`#${rank} of 3 in ${creator.field}`}
            icon={<Award size={16} />}
          />
          <StatTile
            label="Total followers"
            value={count(creator.followers)}
            detail="Illustrative external audience"
            icon={<Users size={16} />}
          />
          <StatTile
            label="Smart Followers"
            value={count(creator.smart)}
            detail={`Relevant ${creator.field} accounts`}
          />
          <StatTile
            label="Inner Circle"
            value={creator.inner ? "Member" : "Not a member"}
            detail="Core voice marker, not paid membership"
          />
        </div>
        <p className="muted metric-explanation">
          The field score only compares external influence within{" "}
          {creator.field}. Smart Followers are relevant field accounts; Inner
          Circle marks a core field voice. These are fictional signals, not
          verified accounts or endorsements.
        </p>
      </section>

      <section
        className="section-gap"
        aria-labelledby="platform-contributions-title"
      >
        <div className="panel-heading">
          <div>
            <h2 id="platform-contributions-title">Platform contributions</h2>
            <p>
              Qualified work, product collaborations and delivery records. No
              combined score or contribution ranking.
            </p>
          </div>
          <Badge tone="neutral">Separate from influence</Badge>
        </div>
        {creator.joined ? (
          <>
            <div className="stats-grid contribution-stats">
              <StatTile
                label="Qualified works"
                value={qualifiedWorks.length}
                detail="Approved preset contributions"
                icon={<FileCheck2 size={16} />}
              />
              <StatTile
                label="Partner products"
                value={partnerProducts.length}
                detail="Recorded collaboration relationships"
                icon={<Handshake size={16} />}
              />
              <StatTile
                label="Content tasks delivered"
                value={creator.tasks}
                detail="Recorded progress, not points"
              />
            </div>
            <div className="two-column section-gap creator-contribution-layout">
              <section className="panel">
                <PanelHeader
                  title="Qualified works"
                  description="Read-only examples from current and historical collaborations."
                  action={
                    <Badge tone="green">
                      {qualifiedWorks.length} qualified
                    </Badge>
                  }
                />
                <div className="card-list work-list">
                  {qualifiedWorks.map((work) => (
                    <article
                      className="work-card"
                      key={work.id}
                      id={`work-${work.id}`}
                    >
                      <div className="work-card-top">
                        <Link
                          className="work-product"
                          href={`/products/${work.productId}`}
                        >
                          <ProductMark id={work.productId} size={32} />
                          <span>{findProduct(work.productId).name}</span>
                        </Link>
                        <Badge tone="green">Qualified</Badge>
                      </div>
                      <h3>{work.title}</h3>
                      <p className="muted">
                        {work.channel} · {count(work.views)}{" "}
                        {work.channel.includes("YouTube") ? "views" : "reads"}{" "}
                        (demo)
                      </p>
                      <div className="work-card-bottom">
                        <button
                          type="button"
                          className="btn btn-secondary btn-small"
                          onClick={() => setReference(work)}
                        >
                          View example reference
                        </button>
                        {work.campaignId && (
                          <Link
                            className="text-link"
                            href={`/opportunities/${work.campaignId}`}
                          >
                            Content Rewards
                            <ArrowUpRight size={14} />
                          </Link>
                        )}
                      </div>
                      {work.campaignId ? (
                        <div className="work-result-note">
                          <Badge tone="amber">
                            {snapshot.campaignResultLabel}
                          </Badge>
                          <span className="muted">
                            Estimated {money(work.reward)} from shared pool ·
                            Pending settlement
                          </span>
                        </div>
                      ) : (
                        <p className="muted work-history-label">
                          Historical example · Outside the current reward pool
                        </p>
                      )}
                    </article>
                  ))}
                </div>
                {!qualifiedWorks.length && (
                  <EmptyState
                    title="No qualified works"
                    description="No approved contributions are recorded for this creator."
                  />
                )}
              </section>
              <aside className="card-list">
                <section className="panel sidebar-panel">
                  <PanelHeader
                    title="Partner products"
                    description="Collaboration records, not every product mentioned in an opinion."
                  />
                  <div className="card-list">
                    {partnerProducts.map((product) => (
                      <Link
                        className="related-product"
                        key={product.id}
                        href={`/products/${product.id}`}
                      >
                        <ProductMark id={product.id} size={38} />
                        <span>
                          <strong>{product.name}</strong>
                          <small className="muted">{product.field}</small>
                        </span>
                        <ArrowUpRight size={16} aria-hidden="true" />
                      </Link>
                    ))}
                  </div>
                  {!partnerProducts.length && (
                    <p className="muted">
                      No product collaborations on record.
                    </p>
                  )}
                </section>
                <section className="panel sidebar-panel">
                  <PanelHeader
                    title="Recorded tasks"
                    description="Historical delivery, with no editing or status changes."
                  />
                  {cooperations.length ? (
                    cooperations.map((record) => {
                      const plan = plans.find(
                        (item) => item.id === record.planId,
                      );
                      return (
                        <div className="cooperation-record" key={record.id}>
                          <Link
                            className="text-link"
                            href={`/opportunities/${record.planId}`}
                          >
                            <strong>
                              {findProduct(record.productId).name} ·{" "}
                              {plan?.name || "Community plan"}
                            </strong>
                            <ArrowUpRight size={14} />
                          </Link>
                          <div className="detail-badges section-gap">
                            <Badge tone="green">Historical · Accepted</Badge>
                            <span className="muted">{plan?.duration}</span>
                          </div>
                          <div className="progress-list">
                            <ProgressBar
                              label="Content delivered"
                              value={record.contentCompleted}
                              max={record.contentTarget}
                            />
                            <ProgressBar
                              label="Community events"
                              value={record.eventsCompleted}
                              max={record.eventsTarget}
                            />
                            <ProgressBar
                              label="Valid new users"
                              value={record.usersCompleted}
                              max={record.usersTarget}
                            />
                          </div>
                          <p className="muted">
                            {money(record.rewardUsd)} per ambassador for the
                            full cycle · {record.rewardStatus}. No reward has
                            been paid.
                          </p>
                        </div>
                      );
                    })
                  ) : taskNumbers.length === 2 &&
                    taskNumbers.every(Number.isFinite) ? (
                    <>
                      <ProgressBar
                        label="Content tasks delivered"
                        value={taskNumbers[0]}
                        max={taskNumbers[1]}
                      />
                      <p className="muted">
                        Preset historical task summary. No task or reward status
                        can be changed in this demo.
                      </p>
                    </>
                  ) : (
                    <p className="muted">No task delivery record available.</p>
                  )}
                </section>
              </aside>
            </div>
          </>
        ) : (
          <div className="panel">
            <EmptyState
              title="No platform collaboration on record"
              description="This external creator has not joined JE Labs. Their illustrative influence and product perspectives can still be explored below."
            />
          </div>
        )}
      </section>

      <section
        id="product-viewpoints"
        className="panel section-gap creator-viewpoints"
        aria-label="Creator product viewpoints"
      >
        <PanelHeader
          title="Product perspectives"
          description="Open a specific viewpoint in the product’s Discussion tab. Sources and collaboration relationships are separate."
          action={
            <Badge tone="neutral">{creatorNotes.length} viewpoints</Badge>
          }
        />
        <div className="card-list">
          {creatorNotes.map((note) => (
            <Link
              className="note-card creator-note-link"
              key={note.id}
              href={`/products/${note.product}#note-${note.id}`}
              scroll={false}
            >
              <div className="note-meta">
                <ProductMark id={note.product} size={34} />
                <strong>{findProduct(note.product).name}</strong>
                <time className="muted" dateTime={note.timestamp}>
                  {dateLabel(note.timestamp)}
                </time>
                <ArrowUpRight
                  className="row-arrow"
                  size={17}
                  aria-hidden="true"
                />
              </div>
              <p>“{note.text}”</p>
              <div className="note-disclosures">
                <div>
                  <span className="muted">Source</span>
                  <Badge tone={note.source === "External X" ? "blue" : "green"}>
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
              <p className="note-description muted">{note.sourceDescription}</p>
              <span className="text-link">
                Read this viewpoint in Discussion
                <ArrowUpRight size={14} />
              </span>
            </Link>
          ))}
        </div>
        {!creatorNotes.length && (
          <EmptyState
            title="No preset perspectives"
            description="There are no linked product viewpoints for this creator."
          />
        )}
      </section>

      <Dialog
        open={reference !== null}
        onClose={() => setReference(null)}
        title="Example work reference"
      >
        {reference && (
          <div className="reference-dialog">
            <Badge tone="neutral">Read-only fictional work</Badge>
            <h3>{reference.title}</h3>
            <p>{reference.description}</p>
            <dl className="detail-facts">
              <div>
                <dt>Creator</dt>
                <dd>{creator.name}</dd>
              </div>
              <div>
                <dt>Product</dt>
                <dd>
                  <Link
                    className="text-link"
                    href={`/products/${reference.productId}`}
                  >
                    {findProduct(reference.productId).name}
                    <ArrowUpRight size={14} />
                  </Link>
                </dd>
              </div>
              <div>
                <dt>Channel</dt>
                <dd>{reference.channel}</dd>
              </div>
              <div>
                <dt>Demo reference</dt>
                <dd>
                  <code>{reference.reference}</code>
                </dd>
              </div>
              <div>
                <dt>Qualification</dt>
                <dd>{reference.status}</dd>
              </div>
            </dl>
            {reference.campaignId && (
              <p className="muted">
                {snapshot.campaignResultLabel} · Estimated{" "}
                {money(reference.reward)} · Pending settlement.
              </p>
            )}
            <div className="demo-notice">
              <Info size={18} aria-hidden="true" />
              <p>
                This is a preset example, not a real publication. There is no
                original article or video URL, and no submission or payment is
                performed.
              </p>
            </div>
          </div>
        )}
      </Dialog>
    </article>
  );
}
