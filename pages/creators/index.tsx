import { useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight,
  Search,
  Users,
  ShieldCheck,
  CircleCheck,
} from "lucide-react";
import { creators, fields, type Field } from "../../lib/data";
import {
  Avatar,
  Badge,
  EmptyState,
  PageHeader,
  PanelHeader,
  StatTile,
  TabBar,
} from "../../components/UI";

const count = (value: number) => value.toLocaleString("en-US");

export default function Creators() {
  const [field, setField] = useState<Field>("Productivity");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const ranked = creators
    .filter((creator) => creator.field === field)
    .sort((a, b) => b.score - a.score);
  const visible = ranked.filter(
    (creator) =>
      creator.name.toLowerCase().includes(query.trim().toLowerCase()) &&
      (status === "all" || creator.joined === (status === "joined")),
  );

  function resetFilters() {
    setQuery("");
    setStatus("all");
  }

  return (
    <div className="page-content">
      <PageHeader
        title="Creators"
        eyebrow="People & perspectives"
        description="Find the voices shaping products in your field. External influence and platform contributions stay separate."
      />
      <TabBar
        tabs={fields.map((value) => ({
          value,
          label: value,
          count: creators.filter((creator) => creator.field === value).length,
        }))}
        value={field}
        onChange={(value) => setField(value as Field)}
        label="Creator field"
      />
      <div className="stats-grid section-gap creator-index-stats">
        <StatTile
          label="Field voices"
          value={ranked.length}
          detail={field}
          icon={<Users size={16} />}
        />
        <StatTile
          label="Inner Circle"
          value={ranked.filter((creator) => creator.inner).length}
          detail="Core voices in this field"
          icon={<ShieldCheck size={16} />}
        />
        <StatTile
          label="Joined JE Labs"
          value={ranked.filter((creator) => creator.joined).length}
          detail="With a platform profile"
          icon={<CircleCheck size={16} />}
        />
      </div>
      <div className="two-column section-gap creator-directory-layout">
        <section className="panel">
          <PanelHeader
            title={`${field} creators`}
            description={`Ranked by illustrative external field influence · ${visible.length} of ${ranked.length} shown`}
          />
          <div className="toolbar">
            <label className="search-control">
              <Search size={17} aria-hidden="true" />
              <input
                type="search"
                aria-label="Search creators"
                placeholder="Search creators…"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
              />
            </label>
            <select
              className="filter-select"
              aria-label="JE Labs membership"
              value={status}
              onChange={(event) => setStatus(event.target.value)}
            >
              <option value="all">All membership</option>
              <option value="joined">Joined JE Labs</option>
              <option value="external">Not joined</option>
            </select>
          </div>
          <div className="data-table creator-directory">
            <div className="table-row creator-table-head" aria-hidden="true">
              <span>Rank</span>
              <span>Creator</span>
              <span>Field score</span>
              <span>Smart Followers</span>
              <span>Inner Circle</span>
              <span>Membership</span>
              <span />
            </div>
            {visible.map((creator) => (
              <Link
                className="table-row creator-table-row"
                key={creator.id}
                href={`/creators/${creator.id}`}
                aria-label={`${creator.name}, rank ${ranked.indexOf(creator) + 1}, ${creator.score} out of 100 in ${field}`}
              >
                <span className="rank">
                  {String(ranked.indexOf(creator) + 1).padStart(2, "0")}
                </span>
                <span className="creator-identity">
                  <Avatar name={creator.name} size={40} />
                  <span>
                    <strong>{creator.name}</strong>
                    <small className="muted">
                      {count(creator.followers)} followers
                    </small>
                  </span>
                </span>
                <span className="creator-score" data-label="Field score">
                  <strong>{creator.score}</strong>
                  <small className="muted"> / 100</small>
                </span>
                <span className="creator-smart" data-label="Smart Followers">
                  {count(creator.smart)}
                </span>
                <span data-label="Inner Circle">
                  {creator.inner ? (
                    <Badge tone="purple">Inner Circle</Badge>
                  ) : (
                    <span className="muted">—</span>
                  )}
                </span>
                <span data-label="Membership">
                  <Badge tone={creator.joined ? "green" : "neutral"}>
                    {creator.joined ? "Joined" : "Not joined"}
                  </Badge>
                </span>
                <ArrowUpRight
                  className="row-arrow"
                  size={17}
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
          {!visible.length && (
            <EmptyState
              title="No matching creators"
              description="Try another name or membership filter."
              action={
                <button
                  type="button"
                  className="btn btn-secondary"
                  onClick={resetFilters}
                >
                  Clear filters
                </button>
              }
            />
          )}
        </section>
        <aside className="panel sidebar-panel creator-methodology">
          <PanelHeader title="Read the signals" />
          <div className="definition-list">
            <div>
              <h3>Field influence</h3>
              <p>
                A demo score out of 100, ranked only within the selected field.
                It is not a platform contribution score.
              </p>
            </div>
            <div>
              <h3>Smart Followers</h3>
              <p>
                Relevant field accounts among the creator’s external followers.
              </p>
            </div>
            <div>
              <h3>Inner Circle</h3>
              <p>
                An illustrative marker for a core voice in the field, not a paid
                badge or endorsement.
              </p>
            </div>
            <div>
              <h3>Joined JE Labs</h3>
              <p>
                Platform membership. Visit a profile to see qualified works,
                product collaborations and recorded tasks.
              </p>
            </div>
          </div>
          <p className="muted">
            Fictional people and metrics · Dec 1, 2026 snapshot. No live account
            data.
          </p>
        </aside>
      </div>
    </div>
  );
}
