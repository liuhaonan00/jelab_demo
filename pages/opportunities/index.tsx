import { useState } from "react";
import { CampaignEntry, PlanEntry } from "../../components/Programs";
import { plans } from "../../lib/data";
export default function Opportunities() {
  const [type, setType] = useState("All programs");
  return (
    <div className="wrap page">
      <h1>Opportunities</h1>
      <div className="field-picker">
        {["All programs", "Content Rewards", "Community"].map((t) => (
          <button key={t} aria-pressed={t === type} onClick={() => setType(t)}>
            {t}
          </button>
        ))}
      </div>
      <section className="program-index">
        {type !== "Community" && <CampaignEntry />}
        {type !== "Content Rewards" &&
          plans.map((p) => <PlanEntry key={p.id} plan={p} />)}
      </section>
    </div>
  );
}
