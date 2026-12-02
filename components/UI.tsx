import { snapshot } from "../lib/data";
import { useEffect, useRef, useState, type ReactNode } from "react";
import { ArrowUpRight, Expand, Heart, Orbit, SearchX, X, type LucideIcon } from "lucide-react";

type ThumbnailProps = {
  id: string;
  size?: number;
  className?: string;
  previewName?: string;
};

function Thumbnail({
  id,
  group,
  size,
  className,
  previewName,
}: ThumbnailProps & { group: "people" | "products"; size: number }) {
  const [open, setOpen] = useState(false);
  const base = `/art/${group}/${id}`;
  const shape = group === "people" ? "person-avatar" : "product-mark";
  const classes = `${shape} ${className ?? ""}`;
  const thumbnail = `${base}-thumb.webp`;
  if (!previewName) {
    return <img className={classes} src={thumbnail} width={size} height={size} alt="" />;
  }
  const label = `Enlarge ${previewName} image`;
  return (
    <>
      <button
        type="button"
        className={`${classes} image-trigger`}
        style={{ width: size, height: size }}
        aria-haspopup="dialog"
        aria-label={label}
        title={label}
        onClick={() => setOpen(true)}
      >
        <img src={thumbnail} alt="" />
        <Expand size={17} aria-hidden="true" />
      </button>
      <Dialog open={open} onClose={() => setOpen(false)} title={previewName}>
        {open && (
          <img
            className="art-preview"
            src={`${base}.webp`}
            alt={`Illustration of ${previewName}`}
          />
        )}
      </Dialog>
    </>
  );
}

export function ProductMark({ size = 48, ...props }: ThumbnailProps) {
  return <Thumbnail {...props} group="products" size={size} />;
}

export function Avatar({ size = 36, ...props }: ThumbnailProps) {
  return <Thumbnail {...props} group="people" size={size} />;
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
const viewpointDate = new Intl.DateTimeFormat("en-US", {
  month: "short", day: "numeric", year: "numeric", timeZone: "UTC",
});

export function ViewpointDate({ timestamp }: { timestamp: string }) {
  return (
    <span className="viewpoint-date">
      <time dateTime={timestamp}>{viewpointDate.format(new Date(timestamp))}</time>
      {timestamp.startsWith(snapshot.campaignResultDate) && <Badge tone="amber">Future snapshot</Badge>}
    </span>
  );
}

export function ViewpointLikes({ count }: { count: number }) {
  return (
    <small className="viewpoint-likes">
      <Heart size={14} strokeWidth={1.7} aria-hidden="true" />
      {count.toLocaleString("en-US")} {count === 1 ? "like" : "likes"}
    </small>
  );
}

export function InnerCircleBadge() {
  return (
    <span className="badge inner-circle-badge" title="Core voice in this field">
      <Orbit size={14} aria-hidden="true" />
      Inner Circle
    </span>
  );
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
  tabs: { value: string; label: string; count?: number; icon?: LucideIcon }[];
  value: string;
  onChange: (value: string) => void;
  label?: string;
}) {
  return (
    <div className="tab-bar" role="tablist" aria-label={label}>
      {tabs.map((tab, index) => (
        <button
          key={tab.value}
          type="button"
          role="tab"
          id={`${tab.value}-tab`}
          aria-controls={tab.value}
          tabIndex={value === tab.value ? 0 : -1}
          onKeyDown={(event) => {
            let next: number;
            switch (event.key) {
              case "ArrowRight": next = (index + 1) % tabs.length; break;
              case "ArrowLeft": next = (index + tabs.length - 1) % tabs.length; break;
              case "Home": next = 0; break;
              case "End": next = tabs.length - 1; break;
              default: return;
            }
            event.preventDefault();
            document.getElementById(`${tabs[next].value}-tab`)?.focus({ preventScroll: true });
            onChange(tabs[next].value);
          }}
          aria-selected={value === tab.value}
          className={value === tab.value ? "active" : ""}
          onClick={() => onChange(tab.value)}
        >
          {tab.icon && <tab.icon size={15} strokeWidth={1.7} aria-hidden="true" />}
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
      aria-label={title}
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
