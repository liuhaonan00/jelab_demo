import Head from "next/head";
import Link from "next/link";
import {
  ArrowUpRight,
  MessageSquare,
  TrendingUp,
  BriefcaseBusiness,
} from "lucide-react";
import {
  getBrandProducts,
  notes,
  creators,
  plans,
  share,
  total,
} from "../lib/data";
import { useSession } from "../components/Session";
import {
  Avatar,
  Badge,
  PageHeader,
  PanelHeader,
  ProductMark,
  StatTile,
} from "../components/UI";
import { MindshareChart } from "../components/Charts";
import { Programs } from "../components/Programs";
export default function MyProducts() {
  const { role } = useSession();
  const own = getBrandProducts(role);
  return (
    <div className="page-content">
      <Head>
        <title>My products · Marketing Tools Demo</title>
      </Head>
      <PageHeader
        title="My products"
        description="Your products, the conversations around them, and the people behind those conversations."
        action={<Badge tone="green">Nova Labs workspace</Badge>}
      />
      {own.map((product) => {
        const productNotes = notes.filter(
          (note) => note.product === product.id,
        );
        const authors = [...new Set(productNotes.map((note) => note.author))];
        const linkedCount =
          plans.filter((plan) => plan.product === product.id).length +
          (product.id === "nova-wallet" ? 1 : 0);
        return (
          <div key={product.id}>
            <section className="panel brand-product">
              <div className="brand-product-top">
                <div className="product-identity">
                  <ProductMark id={product.id} size={64} />
                  <div>
                    <div className="inline-meta">
                      <Badge>{product.field}</Badge>
                      <span>YOUR PRODUCT</span>
                    </div>
                    <h2>{product.name}</h2>
                    <p>{product.summary}</p>
                  </div>
                </div>
                <Link
                  className="btn btn-primary"
                  href={`/products/${product.id}`}
                >
                  View product <ArrowUpRight size={16} />
                </Link>
              </div>
              <div className="brand-product-meta">
                <span>{product.brand}</span>
                <span>{product.features.join(" · ")}</span>
              </div>
            </section>
            <div className="stats-grid section-gap">
              <StatTile
                label="Conversation share"
                value={`${share(product)}%`}
                detail={
                  <span className="positive">
                    +{product.change} pp vs last week
                  </span>
                }
                icon={<TrendingUp size={18} />}
              />
              <StatTile
                label="Qualifying X discussions"
                value={product.count.toLocaleString("en-US")}
                detail={`Out of ${total(product).toLocaleString("en-US")} in this comparison set`}
                icon={<MessageSquare size={18} />}
              />
              <StatTile
                label="Connected voices"
                value={authors.length}
                detail={`${linkedCount} linked collaboration opportunities`}
                icon={<BriefcaseBusiness size={18} />}
              />
            </div>
            <div className="two-column brand-insights">
              <section className="panel">
                <PanelHeader
                  title={`${product.field} mindshare`}
                  description="A shared view of this week’s conversation."
                />
                <MindshareChart product={product} />
                <p className="scope-note">
                  Nov 24–30, 2026 · Same 3-product comparison set · Illustrative
                  X discussions, not whole-market share.
                </p>
              </section>
              <section className="panel">
                <PanelHeader
                  title="Who’s talking"
                  action={
                    <Link
                      className="text-link"
                      href={`/products/${product.id}/#discussion`}
                    >
                      View all <ArrowUpRight size={14} />
                    </Link>
                  }
                />
                <div className="brand-notes">
                  {productNotes.map((note) => {
                    const creator = creators.find(
                      (creator) => creator.id === note.author,
                    )!;
                    return (
                      <Link
                        className="brand-note"
                        key={note.id}
                        href={`/products/${product.id}/#note-${note.id}`}
                      >
                        <div>
                          <Avatar name={creator.name} size={32} />
                          <strong>{creator.name}</strong>
                          <Badge
                            tone={
                              note.source === "External X" ? "blue" : "green"
                            }
                          >
                            {note.source === "External X"
                              ? "X example"
                              : "Platform"}
                          </Badge>
                        </div>
                        <p>{note.text}</p>
                        <small>{note.relationship}</small>
                      </Link>
                    );
                  })}
                </div>
              </section>
            </div>
            <section className="panel section-gap">
              <PanelHeader
                title="Your collaboration opportunities"
                description="Preloaded plans and campaigns linked to this product. No management backend."
              />
              <Programs product={product.id} />
            </section>
          </div>
        );
      })}
    </div>
  );
}
