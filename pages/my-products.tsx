import Link from "next/link";
import { Programs } from "../components/Programs";
import { findProduct } from "../lib/data";
export default function MyProducts() {
  const p = findProduct("nova-wallet");
  return (
    <div className="wrap page">
      <div className="kicker">Nova Labs</div>
      <h1>My products</h1>
      <Link className="owned" href="/products/nova-wallet">
        <img src="/nova-wallet.jpg" alt="Nova Wallet" />
        <div>
          <small>Finance</small>
          <h2>{p.name}</h2>
          <p>{p.summary}</p>
          <strong>45% field mindshare · +5 pp</strong>
        </div>
      </Link>
      <section className="spread">
        <h2>Linked opportunities</h2>
        <div>
          <Programs product={p.id} />
        </div>
      </section>
    </div>
  );
}
