import { useEffect, useRef, type ReactNode } from "react";
import {
  ArrowUpRight,
  Orbit,
  Layers3,
  ListTodo,
  Sparkles,
  Bot,
  NotebookPen,
  Wallet,
  CreditCard,
  ChartNoAxesCombined,
  X,
  SearchX,
  type LucideIcon,
} from "lucide-react";

const marks: Record<
  string,
  { icon: LucideIcon; color: string; background: string }
> = {
  orbit: { icon: Orbit, color: "#336e53", background: "#edf4ed" },
  flowdesk: { icon: Layers3, color: "#65558c", background: "#f0edf6" },
  tasknest: { icon: ListTodo, color: "#ae7139", background: "#faf0e5" },
  promptforge: { icon: Sparkles, color: "#745ab6", background: "#f1edfa" },
  agentdock: { icon: Bot, color: "#44768b", background: "#eaf3f7" },
  synthnote: { icon: NotebookPen, color: "#aa6578", background: "#faeef2" },
  "nova-wallet": { icon: Wallet, color: "#28776b", background: "#e8f4ef" },
  atlaspay: { icon: CreditCard, color: "#526daf", background: "#eef1fa" },
  yieldscope: {
    icon: ChartNoAxesCombined,
    color: "#a97732",
    background: "#fbf3e7",
  },
};
export function ProductMark({
  id,
  size = 48,
  className = "",
}: {
  id: string;
  size?: number;
  className?: string;
}) {
  const item = marks[id] || marks.orbit;
  const Icon = item.icon;
  return (
    <span
      className={`product-mark ${className}`}
      style={{
        width: size,
        height: size,
        color: item.color,
        background: item.background,
      }}
      aria-hidden="true"
    >
      <Icon size={Math.round(size * 0.46)} strokeWidth={1.65} />
    </span>
  );
}
export function Avatar({
  name,
  size = 36,
  className = "",
}: {
  name: string;
  size?: number;
  className?: string;
}) {
  const initials = name
    .split(" ")
    .map((word) => word[0])
    .slice(0, 2)
    .join("");
  return (
    <span
      className={`person-avatar ${className}`}
      style={{ width: size, height: size, fontSize: Math.round(size * 0.31) }}
      aria-hidden="true"
    >
      {initials}
    </span>
  );
}
export function Badge({
  children,
  tone = "neutral",
}: {
  children: ReactNode;
  tone?: "neutral" | "green" | "blue" | "amber" | "purple";
}) {
  return <span className={`badge badge-${tone}`}>{children}</span>;
}
export function PageHeader({
  title,
  description,
  eyebrow,
  action,
}: {
  title: string;
  description?: string;
  eyebrow?: string;
  action?: ReactNode;
}) {
  return (
    <div className="page-heading">
      <div>
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {description && <p>{description}</p>}
      </div>
      {action && <div className="heading-action">{action}</div>}
    </div>
  );
}
export function PanelHeader({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="panel-heading">
      <div>
        <h2>{title}</h2>
        {description && <p>{description}</p>}
      </div>
      {action}
    </div>
  );
}
export function StatTile({
  label,
  value,
  detail,
  icon,
  className = "",
}: {
  label: string;
  value: ReactNode;
  detail?: ReactNode;
  icon?: ReactNode;
  className?: string;
}) {
  return (
    <div className={`stat-tile ${className}`}>
      <div className="stat-label">
        {label}
        {icon}
      </div>
      <div className="stat-value">{value}</div>
      {detail && <div className="stat-detail">{detail}</div>}
    </div>
  );
}
export function ProgressBar({
  value,
  max,
  label,
  suffix = "",
}: {
  value: number;
  max: number;
  label?: string;
  suffix?: string;
}) {
  const percent = max ? Math.max(0, Math.min(100, (value / max) * 100)) : 0;
  return (
    <div className="progress-item">
      <div className="progress-label">
        <span>{label}</span>
        <strong>
          {value}{" "}
          <span>
            / {max}
            {suffix}
          </span>
        </strong>
      </div>
      <div
        className="progress-track"
        role="progressbar"
        aria-label={label}
        aria-valuenow={value}
        aria-valuemin={0}
        aria-valuemax={max}
      >
        <span style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}
export function EmptyState({
  title,
  description,
  action,
}: {
  title: string;
  description?: string;
  action?: ReactNode;
}) {
  return (
    <div className="empty-state">
      <SearchX size={28} strokeWidth={1.5} />
      <h3>{title}</h3>
      {description && <p>{description}</p>}
      {action}
    </div>
  );
}
export function TabBar({
  tabs,
  value,
  onChange,
  label = "Sections",
}: {
  tabs: { value: string; label: string; count?: number }[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  return (
    <div className="tab-bar" role="tablist" aria-label={label}>
      {tabs.map((tab) => (
        <button
          key={tab.value}
          role="tab"
          aria-selected={value === tab.value}
          className={value === tab.value ? "active" : ""}
          onClick={() => onChange(tab.value)}
        >
          {tab.label}
          {tab.count !== undefined && (
            <span className="tab-count">{tab.count}</span>
          )}
        </button>
      ))}
    </div>
  );
}
export function Dialog({
  open,
  onClose,
  title,
  children,
}: {
  open: boolean;
  onClose: () => void;
  title: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);
  return (
    <dialog
      ref={ref}
      className="modal"
      onCancel={onClose}
      onClick={(event) => {
        if (event.target === ref.current) onClose();
      }}
    >
      <div className="modal-header">
        <h2>{title}</h2>
        <button
          className="icon-button"
          aria-label="Close dialog"
          onClick={onClose}
        >
          <X size={20} />
        </button>
      </div>
      <div className="modal-body">{children}</div>
    </dialog>
  );
}
export function ExternalArrow() {
  return <ArrowUpRight size={16} strokeWidth={1.7} aria-hidden="true" />;
}
