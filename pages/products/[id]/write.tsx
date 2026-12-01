import Link from "next/link";
import { products, findProduct } from "../../../lib/data";
export const getStaticPaths = () => ({
  paths: products.map((p) => ({ params: { id: p.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});
export default function Write({ id }: { id: string }) {
  return (
    <div className="wrap page narrow">
      <Link className="back" href={"/products/" + id}>
        {findProduct(id).name}
      </Link>
      <h1>Write a viewpoint</h1>
      <p>Luna Chen · {findProduct(id).name}</p>
      <label className="input-label">
        Your viewpoint
        <textarea rows={8} />
      </label>
      <button disabled>Submission unavailable in demo</button>
    </div>
  );
}
