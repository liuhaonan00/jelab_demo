import Link from "next/link";
import { useEffect, useRef, type FormEvent } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  Clock3,
  Info,
} from "lucide-react";
import { plans, findProduct, money } from "../../../lib/data";
import { useSession } from "../../../components/Session";
import { SnapshotNotice, usePlanState } from "../../../components/Programs";
import {
  Badge,
  PageHeader,
  PanelHeader,
  ProductMark,
} from "../../../components/UI";

export const getStaticPaths = () => ({
  paths: plans
    .filter((plan) => plan.product !== "orbit")
    .map((plan) => ({ params: { id: plan.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});

export default function Apply({ id }: { id: string }) {
  const plan = plans.find((item) => item.id === id)!;
  const product = findProduct(plan.product);
  const { role, apply } = useSession();
  const { application, historical } = usePlanState(plan);
  const successRef = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (application) successRef.current?.focus();
  }, [application]);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (
      role !== "luna-chen" ||
      application ||
      historical ||
      plan.product !== "nova-wallet"
    )
      return;
    const data = new FormData(event.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    for (const key of ["introduction", "reason", "time"]) {
      if (!read(key)) {
        const input = event.currentTarget.elements.namedItem(key) as
          | HTMLInputElement
          | HTMLTextAreaElement;
        input.setCustomValidity("Please enter a response, not just spaces.");
        input.reportValidity();
        return;
      }
    }
    apply({
      plan: id,
      user: role,
      introduction: read("introduction"),
      reason: read("reason"),
      time: read("time"),
      work: read("work"),
    });
  }

  return (
    <div className="page-content">
      <Link className="back-link" href={"/opportunities/" + id}>
        <ArrowLeft size={16} aria-hidden="true" />
        Back to {plan.name}
      </Link>
      <PageHeader
        eyebrow="AMBASSADOR PROGRAM"
        title={
          application
            ? "Application saved for this session"
            : "Apply to collaborate"
        }
        description={
          application
            ? "Your simulated application is pending review. It has not been sent to the brand."
            : "Tell Nova Labs what you can bring to this community."
        }
      />
      <SnapshotNotice />
      <div className="apply-layout section-gap">
        <div>
          {application ? (
            <div
              className="panel application-success"
              ref={successRef}
              tabIndex={-1}
            >
              <div
                className="notice notice-success"
                role="status"
                aria-live="polite"
              >
                <CheckCircle2 size={28} aria-hidden="true" />
                <div>
                  <strong>Simulated application saved</strong>
                  <p>
                    Pending review — no real application was sent, and you have
                    not been accepted. No reward has been earned.
                  </p>
                </div>
              </div>
              <div className="section-gap">
                <Badge tone="amber">Simulated · pending review</Badge>
                <p>
                  You can review the saved details in My Hub. Switching
                  identities preserves this application; refreshing clears it.
                </p>
              </div>
              <dl className="detail-list">
                <dt>Introduction</dt>
                <dd>{application.introduction}</dd>
                <dt>Why this plan</dt>
                <dd>{application.reason}</dd>
                <dt>Available time</dt>
                <dd>{application.time}</dd>
                {application.work && (
                  <>
                    <dt>Relevant work / experience</dt>
                    <dd>{application.work}</dd>
                  </>
                )}
              </dl>
              <div className="button-row">
                <Link className="btn btn-primary" href="/hub">
                  Go to My Hub
                  <ArrowRight size={16} aria-hidden="true" />
                </Link>
                <Link
                  className="btn btn-secondary"
                  href={"/opportunities/" + id}
                >
                  View plan status
                </Link>
              </div>
            </div>
          ) : role === "luna-chen" && !historical ? (
            <form
              className="panel"
              onSubmit={submit}
              onInput={(event) => {
                const target = event.target;
                if (
                  target instanceof HTMLInputElement ||
                  target instanceof HTMLTextAreaElement
                )
                  target.setCustomValidity("");
              }}
            >
              <PanelHeader
                title="Your application"
                description="Applying as Luna Chen. Required fields are marked with an asterisk."
              />
              <div className="form-grid">
                <div className="form-field">
                  <label htmlFor="introduction">
                    Introduce yourself <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="introduction"
                    name="introduction"
                    required
                    rows={4}
                    placeholder="Your interests, background and connection to this product…"
                  />
                  <small>
                    Share the experience you would bring to the community.
                  </small>
                </div>
                <div className="form-field">
                  <label htmlFor="reason">
                    Why this plan? <span aria-hidden="true">*</span>
                  </label>
                  <textarea
                    id="reason"
                    name="reason"
                    required
                    rows={4}
                    placeholder="Why Nova Wallet, and what would you like to contribute?"
                  />
                </div>
                <div className="form-field">
                  <label htmlFor="time">
                    Time you can commit <span aria-hidden="true">*</span>
                  </label>
                  <input
                    id="time"
                    name="time"
                    required
                    placeholder="For example: 3 hours per week, evenings and weekends"
                  />
                  <small>
                    Expected commitment: 2–4 hours per week for {plan.duration}.
                  </small>
                </div>
                <div className="form-field">
                  <label htmlFor="work">
                    Relevant work or experience{" "}
                    <span className="muted">(optional)</span>
                  </label>
                  <textarea
                    id="work"
                    name="work"
                    rows={3}
                    placeholder="A portfolio reference, content example or relevant community experience"
                  />
                  <small>
                    A link is optional and will be displayed as read-only text,
                    not verified.
                  </small>
                </div>
              </div>
              <div className="notice section-gap">
                <Info size={18} aria-hidden="true" />
                <div>
                  <strong>Simulate application — nothing is sent</strong>
                  <p>
                    Saved only in this browser session. No review, acceptance,
                    recruitment or payment is triggered.
                  </p>
                </div>
              </div>
              <button className="btn btn-primary" type="submit">
                Simulate application
                <ArrowRight size={16} aria-hidden="true" />
              </button>
            </form>
          ) : (
            <div className="panel">
              <PanelHeader
                title="Application unavailable"
                description="Only Luna Chen can simulate a new Nova application. Historical accepted plans cannot be applied to again."
              />
              <Link className="btn btn-secondary" href={"/opportunities/" + id}>
                View plan
              </Link>
            </div>
          )}
        </div>
        <aside className="panel apply-summary">
          <div className="program-card-head">
            <ProductMark id={product.id} size={44} />
            <div>
              <strong>{product.name}</strong>
              <p className="muted">{product.field}</p>
            </div>
          </div>
          <h2>{plan.name}</h2>
          <Badge tone="purple">{plan.duration}</Badge>
          <div className="program-reward">
            <strong>{money(plan.reward)}</strong>
            <span>per ambassador / fulfilled cycle</span>
          </div>
          <dl className="detail-list">
            <dt>Original content</dt>
            <dd>{plan.posts} posts</dd>
            <dt>Community events</dt>
            <dd>{plan.events}</dd>
            <dt>Eligible new users</dt>
            <dd>{plan.users}</dd>
          </dl>
          <p className="card-meta">
            <Clock3 size={16} aria-hidden="true" />
            2–4 hours per week
          </p>
          <p className="page-footnote">
            An application is not an acceptance. Intended rewards depend on
            completing and verifying the full cycle.
          </p>
        </aside>
      </div>
    </div>
  );
}
