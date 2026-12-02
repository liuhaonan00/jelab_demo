import Head from "next/head";
import Link from "next/link";
import { useState, type ReactNode } from "react";
import { ArrowRight, CalendarDays } from "lucide-react";
import { ambassadorPrograms, contentRewards, OpportunityLinks } from "./OpportunityNavigation";
import { useSession } from "./Session";
import { EmptyState, PageHeader } from "./UI";
import { fields, snapshot } from "../lib/data";
import layout from "../styles/Discover.module.css";
import styles from "../styles/Opportunities.module.css";

const snapshotDate = new Date(snapshot.campaignResultDate).toLocaleDateString("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export function OpportunityDirectory({ section, children }: {
  section: typeof ambassadorPrograms | typeof contentRewards;
  children: (field: string) => ReactNode;
}) {
  const { role } = useSession();
  const [field, setField] = useState("All fields");
  return (
    <div className={`page-content ${layout.page}`}>
      <Head><title>{section.label} · Marketing Tools Demo</title></Head>
      <PageHeader title={section.label} action={role === "luna-chen" &&
        <Link className="btn btn-secondary" href="/hub">My Hub <ArrowRight size={16} /></Link>
      } />
      <nav className={styles.mobileLinks} aria-label="Opportunity pages">
        <OpportunityLinks active={section.href} />
      </nav>
      <div className={styles.directory}>
        <div className={styles.header}>
          <span className={styles.snapshot}><CalendarDays size={14} />Future demo snapshot · {snapshotDate}</span>
          <select className="filter-select" aria-label="Filter opportunities by field"
            value={field} onChange={(event) => setField(event.target.value)}>
            <option>All fields</option>
            {fields.map((item) => <option key={item}>{item}</option>)}
          </select>
        </div>
        {children(field) || <EmptyState title="No matches in this field" description="Choose another field to see available programs."
          action={<button className="btn btn-secondary" onClick={() => setField("All fields")}>Reset filter</button>} />}
      </div>
    </div>
  );
}
