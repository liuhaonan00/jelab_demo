import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Info, NotebookPen } from "lucide-react";
import { products, findProduct } from "../../../lib/data";
import { Avatar, Badge, PageHeader, ProductMark } from "../../../components/UI";

export const getStaticPaths = () => ({
  paths: products.map((product) => ({ params: { id: product.id } })),
  fallback: false,
});
export const getStaticProps = ({ params }: { params: { id: string } }) => ({
  props: { id: params.id },
});

export default function Write({ id }: { id: string }) {
  const product = findProduct(id);
  const [viewpoint, setViewpoint] = useState("");

  // Local, disposable input: navigating away unmounts this page; changing product resets it too.
  useEffect(() => setViewpoint(""), [id]);

  return (
    <div className="page-content narrow-content write-viewpoint-page">
      <Link className="back-link" href={`/products/${id}#discussion`}>
        <ArrowLeft size={16} />
        Back to {product.name}
      </Link>
      <PageHeader
        title="Write a viewpoint"
        description="Share a specific product observation. This editor is a temporary demo draft."
        action={<Badge tone="neutral">Draft only</Badge>}
      />
      <form
        className="panel viewpoint-form"
        onSubmit={(event) => event.preventDefault()}
      >
        <div className="form-context">
          <div className="prefilled-field">
            <ProductMark id={id} size={40} />
            <label>
              <span className="muted">Product</span>
              <input aria-label="Product" readOnly value={product.name} />
            </label>
          </div>
          <div className="prefilled-field">
            <Avatar name="Luna Chen" size={40} />
            <label>
              <span className="muted">Author</span>
              <input aria-label="Author" readOnly value="Luna Chen" />
            </label>
          </div>
        </div>
        <label className="form-field" htmlFor="viewpoint">
          <span>Your viewpoint</span>
          <textarea
            id="viewpoint"
            rows={9}
            value={viewpoint}
            onChange={(event) => setViewpoint(event.target.value)}
            placeholder="What worked, what felt unclear, or what would you change?"
            aria-describedby="draft-boundary"
          />
        </label>
        <div className="form-note muted">
          <NotebookPen size={16} aria-hidden="true" />
          <span>
            {viewpoint.length.toLocaleString("en-US")} characters · Not saved
          </span>
        </div>
        <div className="demo-notice" id="draft-boundary">
          <Info size={18} aria-hidden="true" />
          <div>
            <strong>Demo temporarily unavailable</strong>
            <p>
              You can type here, but submission is disabled. Nothing is
              published or saved. Leaving this page discards your draft.
            </p>
          </div>
        </div>
        <div className="form-actions">
          <Link
            className="btn btn-secondary"
            href={`/products/${id}#discussion`}
          >
            Discard & return
          </Link>
          <button type="submit" className="btn btn-primary" disabled>
            Demo temporarily unavailable
          </button>
        </div>
      </form>
    </div>
  );
}
