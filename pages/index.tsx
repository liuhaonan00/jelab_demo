import Head from "next/head";
import Link from "next/link";
import { useState } from "react";
import {
  ArrowRight,
  ArrowUpRight,
  TrendingUp,
  Package,
  Users,
  BriefcaseBusiness,
  Star,
  CalendarDays,
} from "lucide-react";
import {
  products,
  creators,
  notes,
  share,
  period,
  plans,
  type Field,
} from "../lib/data";
import { FieldPicker, Search } from "../components/IndexTools";
import {
  Avatar,
  Badge,
  EmptyState,
  PageHeader,
  PanelHeader,
  ProductMark,
  StatTile,
} from "../components/UI";
import { MindshareChart } from "../components/Charts";
export default function Discover() {
  const [field, setField] = useState<Field>("Productivity");
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState("Trending");
  const group = products.filter((product) => product.field === field);
  const featured = group.find((product) => product.rank === 1) || group[0];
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
            ? share(b) - share(a)
            : a.rank - b.rank,
    );
  const voices = creators
    .filter((creator) => creator.field === field)
    .sort((a, b) => b.score - a.score);
  return (
    <div className="page-content">
      <Head>
        <title>Discover · Marketing Tools Demo</title>
      </Head>
      <PageHeader
        title="Discover"
        description="Great products. Informed perspectives. Your next opportunity."
        action={
          <span className="date-chip">
            <CalendarDays size={14} />
            Nov 24–30, 2026
          </span>
        }
      />
      <div className="stats-grid discovery-stats">
        <StatTile
          label="Curated products"
          value={products.length.toString().padStart(2, "0")}
          detail="Across 3 product fields"
          icon={<Package size={18} />}
        />
        <StatTile
          label="Featured voices"
          value={creators.length.toString().padStart(2, "0")}
          detail="Influence meets contribution"
          icon={<Users size={18} />}
        />
        <StatTile
          label="Community plans"
          value={plans.length.toString().padStart(2, "0")}
          detail="2 weeks to 3 months"
          icon={<BriefcaseBusiness size={18} />}
        />
      </div>
      <div className="discovery-layout">
        <div className="discovery-main">
          <section className="featured-product">
            <div className="featured-copy">
              <span className="featured-label">
                <Star size={13} /> FEATURED IN {field.toUpperCase()}
              </span>
              <div className="featured-title">
                <ProductMark id={featured.id} size={52} />
                <h2>{featured.name}</h2>
              </div>
              <p>{featured.summary}</p>
              <Link href={`/products/${featured.id}`} className="featured-link">
                Explore product <ArrowUpRight size={17} />
              </Link>
            </div>
            <div className="featured-signal">
              <span className="featured-orbit-ring" />
              <span className="signal-label">SHARE OF CONVERSATION</span>
              <strong>
                {share(featured)}
                <small>%</small>
              </strong>
              <span className="signal-change">
                <TrendingUp size={16} />+{featured.change} pp this week
              </span>
              <span className="signal-caption">
                {field} · Illustrative X data
              </span>
            </div>
          </section>
          <section className="panel product-index">
            <PanelHeader
              title="This week’s products"
              description="Discover what’s moving in your field."
              action={<Badge>{visible.length} products</Badge>}
            />
            <div className="toolbar">
              <FieldPicker value={field} onChange={setField} />
              <div className="toolbar-controls">
                <Search what="products" value={query} onChange={setQuery} />
                <select
                  className="filter-select"
                  aria-label="Product order"
                  value={sort}
                  onChange={(event) => setSort(event.target.value)}
                >
                  {[
                    "Trending",
                    "Latest release",
                    "Community picks",
                    "Mindshare",
                  ].map((label) => (
                    <option key={label}>{label}</option>
                  ))}
                </select>
              </div>
            </div>
            <div className="product-table-head">
              <span>{sort === "Trending" ? "HOT" : "ORDER"}</span>
              <span>PRODUCT</span>
              <span>MINDSHARE</span>
              <span>{sort === "Latest release" ? "RELEASED" : "PICKS"}</span>
              <span />
            </div>
            <div className="product-list">
              {visible.map((product, index) => {
                const note = notes.find((note) => note.product === product.id);
                const author = creators.find(
                  (creator) => creator.id === note?.author,
                );
                return (
                  <Link
                    href={`/products/${product.id}`}
                    key={product.id}
                    className="product-list-row"
                  >
                    <span className="list-rank">
                      {String(
                        sort === "Trending" ? product.rank : index + 1,
                      ).padStart(2, "0")}
                    </span>
                    <div className="product-row-copy">
                      <ProductMark id={product.id} size={44} />
                      <div>
                        <strong>
                          {product.name}
                          <Badge>{product.field}</Badge>
                        </strong>
                        <p>{product.summary}</p>
                        {author && (
                          <span className="product-voice">
                            <Avatar name={author.name} size={18} />
                            Discussed by {author.name}
                          </span>
                        )}
                      </div>
                    </div>
                    <div className="row-mindshare">
                      <strong>{share(product)}%</strong>
                      <span
                        className={
                          product.change < 0
                            ? "negative"
                            : product.change > 0
                              ? "positive"
                              : "muted"
                        }
                      >
                        {product.change > 0 ? "+" : ""}
                        {product.change} pp
                      </span>
                    </div>
                    <span className="row-picks">
                      {sort === "Latest release" ? (
                        product.date
                      ) : (
                        <>
                          <Star size={13} />
                          {product.votes}
                        </>
                      )}
                    </span>
                    <ArrowUpRight size={17} className="row-arrow" />
                  </Link>
                );
              })}
            </div>
            {!visible.length && (
              <EmptyState
                title="No products found"
                description={`Try a different search in ${field}.`}
                action={
                  <button
                    className="btn btn-secondary"
                    onClick={() => setQuery("")}
                  >
                    Clear search
                  </button>
                }
              />
            )}
            <div className="table-footnote">
              Fixed demo ranking · {period} · Recommendation counts are
              read-only
            </div>
          </section>
          <div className="contribution-banner">
            <div>
              <Badge tone="green">MAKE AN IMPACT</Badge>
              <h3>From discovering to contributing.</h3>
              <p>Turn a useful perspective into a community collaboration.</p>
            </div>
            <Link className="btn btn-secondary" href="/opportunities">
              Explore opportunities <ArrowRight size={16} />
            </Link>
          </div>
        </div>
        <aside className="discovery-rail">
          <section className="panel pulse-panel">
            <PanelHeader
              title="Market pulse"
              action={<span className="live-label">DEMO</span>}
            />
            <div className="pulse-intro">
              <span>{field} conversation share</span>
              <strong>
                {share(featured)}%<small>{featured.name} leads</small>
              </strong>
            </div>
            <MindshareChart product={featured} compact />
            <div className="pulse-summary">
              {group.map((product) => (
                <Link key={product.id} href={`/products/${product.id}`}>
                  <span>
                    <ProductMark id={product.id} size={24} />
                    {product.name}
                  </span>
                  <strong>{share(product)}%</strong>
                </Link>
              ))}
            </div>
            <p className="scope-note">
              X discussions within this 3-product comparison set. Not
              whole-market share.
            </p>
          </section>
          <section className="panel voices-panel">
            <PanelHeader
              title="Voices to watch"
              action={
                <Link
                  className="icon-link"
                  aria-label="Explore creators"
                  href="/creators"
                >
                  <ArrowUpRight size={17} />
                </Link>
              }
            />
            {voices.map((creator) => (
              <Link
                href={`/creators/${creator.id}`}
                key={creator.id}
                className="voice-mini"
              >
                <Avatar name={creator.name} size={38} />
                <div>
                  <strong>{creator.name}</strong>
                  <span>
                    {creator.inner ? "Inner Circle" : "Emerging voice"}
                  </span>
                </div>
                <strong className="voice-score">
                  {creator.score}
                  <small>/100</small>
                </strong>
              </Link>
            ))}
            <Link href="/creators" className="rail-link">
              Explore all creators <ArrowRight size={14} />
            </Link>
          </section>
          <section className="rail-note">
            <span className="small-icon">
              <BriefcaseBusiness size={20} />
            </span>
            <h3>Two ways to contribute.</h3>
            <p>
              Short-term content rewards or longer-term community partnerships.
            </p>
            <Link href="/opportunities">
              Find your fit <ArrowUpRight size={15} />
            </Link>
          </section>
        </aside>
      </div>
    </div>
  );
}
