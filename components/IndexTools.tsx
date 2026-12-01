import { fields, type Field } from "../lib/data";
export function FieldPicker({
  value,
  onChange,
}: {
  value: Field;
  onChange: (field: Field) => void;
}) {
  return (
    <div className="field-picker" aria-label="Field">
      {fields.map((field) => (
        <button
          key={field}
          aria-pressed={value === field}
          onClick={() => onChange(field)}
        >
          {field}
        </button>
      ))}
    </div>
  );
}
export function Search({
  value,
  onChange,
  what,
}: {
  value: string;
  onChange: (q: string) => void;
  what: string;
}) {
  return (
    <input
      className="search"
      type="search"
      aria-label={"Search " + what}
      placeholder={"Search " + what}
      value={value}
      onChange={(e) => onChange(e.target.value)}
    />
  );
}
