import Head from "next/head";
import Link from "next/link";
import { ArrowRight, ArrowUpRight, ChevronDown, Gift, Handshake, LockKeyhole } from "lucide-react";
import { MindshareChart } from "../components/Charts";
import { useSession } from "../components/Session";
import { Avatar, PageHeader, ProductMark } from "../components/UI";
import {
  campaignId, findCreator, getBrandProducts, inBenchmark, money, notes, peers, period,
  plans, previousShare, share, snapshot, total, type Product,
} from "../lib/data";
import layout from "../styles/Discover.module.css";
import styles from "../styles/MyProducts.module.css";

const dateFormat = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

function BrandProduct({ product }: { product: Product }) {
  const productPath = `/products/${product.id}`;
  const viewpoints = notes.filter((note) => note.product === product.id);
  const authors = new Set(viewpoints.map((note) => note.author));
  const productPlans = plans.filter((plan) => plan.product === product.id);
  const hasCampaign = product.id === "nova-wallet";

  return (
    <article className={styles.sheet}>
      <header className={styles.product}>
        <ProductMark id={product.id} size={56} />
        <div>
          <span className={styles.meta}>{product.brand} · {product.field}</span>
          <h2>{product.name}</h2>
          <p>{product.summary}</p>
        </div>
        <Link className={styles.openProduct} href={productPath}>
          View product <ArrowUpRight size={15} aria-hidden="true" />
        </Link>
      </header>

      <div className={styles.columns}>
        <section className={styles.discussion}>
          <header className={styles.sectionHeading}>
            <h3>Who’s talking</h3>
            <span className={styles.meta}>{authors.size} creators · {viewpoints.length} viewpoints</span>
          </header>
          {viewpoints.map((note) => {
            const author = findCreator(note.author);
            const isResult = note.timestamp.startsWith(snapshot.campaignResultDate);
            return (
              <article className={styles.note} key={note.id}>
                <div className={styles.byline}>
                  <Link href={`/creators/${author.id}`} className={styles.person}>
                    <Avatar id={author.id} size={30} />{author.name}
                  </Link>
                  <time dateTime={note.timestamp} className={styles.meta}>
                    {isResult && "Future snapshot · "}{dateFormat.format(new Date(note.timestamp))}
                  </time>
                </div>
                <Link className={styles.quote} href={`${productPath}#note-${note.id}`}>
                  “{note.text}” <ArrowUpRight size={14} aria-hidden="true" />
                </Link>
                <dl className={styles.disclosures}>
                  <div><dt>Source</dt><dd>{note.source === "External X" ? "X · Mock" : note.source}</dd></div>
                  <div><dt>Relationship</dt><dd>{note.relationship}</dd></div>
                </dl>
              </article>
            );
          })}
          {viewpoints.length === 0 && <p className={styles.meta}>No viewpoints recorded.</p>}
          <Link className={styles.more} href={`${productPath}#discussion`}>
            View discussion <ArrowRight size={14} />
          </Link>
        </section>

        <aside className={styles.rail}>
          {inBenchmark(product) && <section>
            <header className={styles.sectionHeading}><h3>{product.field} mindshare</h3></header>
            <span className={styles.meta}>{period}</span>
            <div className={styles.figure}>
              <strong>{share(product)}%</strong>
              <span>{product.change > 0 ? "+" : ""}{product.change} pp from {previousShare(product)}% last week</span>
            </div>
            <p className={styles.scope}>
              {product.count.toLocaleString("en-US")} of {total(product).toLocaleString("en-US")} valid X discussions across the {peers(product).length} demo {product.field} products.
            </p>
            <details className={styles.trends}>
              <summary>7-day trends <ChevronDown size={15} /></summary>
              <MindshareChart product={product} compact />
              <Link className={styles.more} href={`${productPath}#mindshare`}>Full comparison <ArrowRight size={14} /></Link>
            </details>
          </section>}
          <section className={styles.programs}>
            <h3>Product opportunities</h3>
            <p className={styles.meta}>Future demo snapshot · {dateFormat.format(new Date(snapshot.campaignResultDate))}</p>
            {productPlans.map((plan) => (
              <Link key={plan.id} href={`/opportunities/${plan.id}`}>
                <Handshake size={17} aria-hidden="true" />
                <span><strong>{plan.name}</strong><small>{money(plan.reward)} per ambassador on completion · {plan.duration}</small></span>
                <ArrowUpRight size={14} aria-hidden="true" />
              </Link>
            ))}
            {hasCampaign && <Link href={`/opportunities/${campaignId}`}>
              <Gift size={17} aria-hidden="true" />
              <span><strong>YouTube tutorial challenge</strong><small>{money(snapshot.campaignPoolUsd)} shared pool · pending settlement</small></span>
              <ArrowUpRight size={14} aria-hidden="true" />
            </Link>}
            {!productPlans.length && !hasCampaign && <p className={styles.meta}>No linked programs.</p>}
          </section>
        </aside>
      </div>
    </article>
  );
}

export default function MyProducts() {
  const { role, switchRole } = useSession();
  return (
    <div className={`page-content ${layout.page}`}>
      <Head><title>My products · Marketing Tools Demo</title></Head>
      <PageHeader title="My products" />
      {role === "nova-labs" ? (
        getBrandProducts(role).map((product) => <BrandProduct key={product.id} product={product} />)
      ) : (
        <section className={`panel ${styles.accessNotice}`}>
          <h2><LockKeyhole size={18} aria-hidden="true" />Brand accounts only</h2>
          <p>Switch to the Nova Labs demo identity to see who’s discussing its products and explore its collaborations.</p>
          <button type="button" className="btn btn-primary" onClick={() => switchRole("nova-labs")}>
            Switch to Nova Labs <ArrowRight size={15} aria-hidden="true" />
          </button>
        </section>
      )}
    </div>
  );
}
