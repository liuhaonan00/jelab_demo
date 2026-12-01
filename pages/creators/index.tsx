import { useState } from "react";
import Link from "next/link";
import { creators, type Field } from "../../lib/data";
import { FieldPicker, Search } from "../../components/IndexTools";
export default function Creators() {
  const [field, setField] = useState<Field>("Productivity"),
    [q, setQ] = useState(""),
    [status, setStatus] = useState("All creators");
  const ranked = creators
    .filter((c) => c.field === field)
    .sort((a, b) => b.score - a.score);
  const visible = ranked.filter(
    (c) =>
      c.name.toLowerCase().includes(q.trim().toLowerCase()) &&
      (status === "All creators" || c.joined === (status === "Joined")),
  );
  return (
    <div className="wrap page">
      <div className="kicker">Creator index</div>
      <h1>Creators</h1>
      <div className="tools">
        <FieldPicker value={field} onChange={setField} />
        <div className="control-group">
          <Search what="creators" value={q} onChange={setQ} />
          <select
            aria-label="Membership"
            value={status}
            onChange={(e) => setStatus(e.target.value)}
          >
            {["All creators", "Joined", "Not joined"].map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
        </div>
      </div>
      <div className="index-head creator-row">
        <span>Rank</span>
        <span>Creator</span>
        <span>Influence / 100</span>
        <span>Membership</span>
      </div>
      {visible.map((c) => (
        <Link
          className="index-row creator-row"
          key={c.id}
          href={"/creators/" + c.id}
        >
          <span className="rank">0{ranked.indexOf(c) + 1}</span>
          <span>
            <strong>{c.name}</strong>
            {c.inner && <small>Inner Circle</small>}
          </span>
          <span>{c.score}</span>
          <span>{c.joined ? "Joined" : "Not joined"}</span>
        </Link>
      ))}
      {!visible.length && <p>No matching creators.</p>}
    </div>
  );
}
