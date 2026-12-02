import {
  Search as SearchIcon,
  X,
  Layers3,
  Sparkles,
  Landmark,
} from "lucide-react";
import { useRouter } from "next/router";
import { fields, type Field, type ViewpointOrder } from "../lib/data";
export const fieldIcons = { Productivity: Layers3, AI: Sparkles, Finance: Landmark };
export function useDirectoryField() {
  const router = useRouter();
  const field = fields.find((item) => item === router.query.field) ?? "Productivity";
  function setField(next: Field) {
    void router.replace({ pathname: router.pathname, query: { ...router.query, field: next } },
      undefined, { shallow: true, scroll: false });
  }
  return { field, setField };
}

export function FieldPicker({
  value,
  onChange,
  label = "Product field",
}: {
  label?: string;
  value: Field;
  onChange: (field: Field) => void;
}) {
  return (
    <div className="field-picker" role="group" aria-label={label}>
      {fields.map((field) => {
        const Icon = fieldIcons[field];
        return (
          <button
            key={field}
            className={value === field ? "selected" : ""}
            aria-pressed={value === field}
            onClick={() => onChange(field)}
          >
            <Icon size={15} strokeWidth={1.7} />
            {field}
          </button>
        );
      })}
    </div>
  );
}
export function ViewpointSort({ value, onChange }: {
  value: ViewpointOrder;
  onChange: (order: ViewpointOrder) => void;
}) {
  return (
    <label className="filter-label">
      Sort by
      <select className="filter-select" value={value}
        onChange={(event) => onChange(event.target.value as ViewpointOrder)}>
        <option value="latest">Latest first</option>
        <option value="likes">Most liked</option>
      </select>
    </label>
  );
}

export function Search({
  value,
  onChange,
  what,
}: {
  value: string;
  onChange: (query: string) => void;
  what: string;
}) {
  return (
    <div className="search-control">
      <SearchIcon size={16} strokeWidth={1.7} />
      <input
        type="search"
        aria-label={`Search ${what}`}
        placeholder={`Search ${what}...`}
        value={value}
        onChange={(event) => onChange(event.target.value)}
      />
      {value && (
        <button aria-label="Clear search" onClick={() => onChange("")}>
          <X size={14} />
        </button>
      )}
    </div>
  );
}
