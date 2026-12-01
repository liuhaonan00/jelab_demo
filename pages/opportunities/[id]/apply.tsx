import Link from "next/link";
import { type FormEvent } from "react";
import { plans, findProduct } from "../../../lib/data";
import { useSession } from "../../../components/Session";
import { usePlanState } from "../../../components/Programs";
export const getStaticPaths = () => ({
  paths: plans
    .filter((p) => p.product !== "orbit")
    .map((p) => ({ params: { id: p.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});
export default function Apply({ id }: { id: string }) {
  const p = plans.find((p) => p.id === id)!,
    { role, apply } = useSession(),
    { application } = usePlanState(p);
  function submit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const read = (key: string) => String(data.get(key) ?? "").trim();
    for (const key of ["introduction", "reason", "time"]) {
      if (!read(key)) {
        const input = e.currentTarget.elements.namedItem(
          key,
        ) as HTMLInputElement;
        input.setCustomValidity("Please enter a response.");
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
    <div className="wrap page narrow">
      <Link className="back" href={"/opportunities/" + id}>
        {findProduct(p.product).name} · {p.name}
      </Link>
      <h1>{application ? "Application received" : "Ambassador application"}</h1>
      {application ? (
        <div role="status">
          <p className="lead">Simulated · pending review</p>
          <p>Nothing was sent. Your application will clear when you refresh.</p>
          <Link className="action" href="/hub">
            View my application
          </Link>
        </div>
      ) : (
        <form
          onSubmit={submit}
          onInput={(e) => (e.target as HTMLInputElement).setCustomValidity("")}
        >
          <p>Luna Chen · {p.duration}</p>
          <label>
            Introduce yourself
            <textarea name="introduction" required rows={3} />
          </label>
          <label>
            Why this plan?
            <textarea name="reason" required rows={3} />
          </label>
          <label>
            Time you can commit
            <input name="time" required />
          </label>
          <label>
            Relevant work or link (optional)
            <input name="work" />
          </label>
          <button className="action">Simulate application</button>
        </form>
      )}
    </div>
  );
}
