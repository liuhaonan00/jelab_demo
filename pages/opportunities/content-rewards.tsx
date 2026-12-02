import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { OpportunityDirectory } from "../../components/OpportunityDirectory";
import { contentRewards } from "../../components/OpportunityNavigation";
import { CAMPAIGN_POOL, isApprovedWork } from "../../components/Programs";
import { ProductMark } from "../../components/UI";
import { campaignId, findProduct, money, works } from "../../lib/data";
import styles from "../../styles/Opportunities.module.css";

const product = findProduct("nova-wallet");
const approved = works.filter(isApprovedWork);
const views = approved.reduce((sum, work) => sum + work.views, 0);

export default function ContentRewards() {
  return (
    <OpportunityDirectory section={contentRewards}>
      {(field) => (field === "All fields" || field === product.field) && (
        <section className={styles.challenge}>
          <div>
            <div className={styles.program}>
              <ProductMark id={product.id} size={48} />
              <div>
                <span className={styles.meta}>{product.name} · {product.field}</span>
                <h2>YouTube tutorial challenge</h2>
              </div>
            </div>
            <p>Publish an original Nova Wallet walkthrough on YouTube.</p>
            <small>Dec 17–30, 2026 · Open to all registered users</small>
            <Link href={`/opportunities/${campaignId}`} className="btn btn-secondary">
              View challenge results <ArrowRight size={16} />
            </Link>
          </div>
          <div className={styles.allocation}>
            <h3>{money(CAMPAIGN_POOL)} shared pool</h3>
            <p>Allocated by qualifying views across approved works.</p>
            <small>{approved.length} of {works.length} works approved · {views.toLocaleString("en-US")} qualifying views</small>
            <strong>Closed · pending settlement</strong>
            <small>Estimated rewards · unpaid</small>
          </div>
        </section>
      )}
    </OpportunityDirectory>
  );
}
