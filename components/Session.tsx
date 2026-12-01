import Link from "next/link";
import { useRouter } from "next/router";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

export type Role = "visitor" | "luna-chen" | "nova-labs";
export type Application = {
  plan: string;
  user: Role;
  introduction: string;
  reason: string;
  time: string;
  work: string;
};
type Session = {
  role: Role;
  applications: Application[];
  apply: (a: Application) => void;
};
const Context = createContext<Session | null>(null);
export function useSession() {
  return useContext(Context)!;
}
const personalRoutes: Record<string, Role> = {
  "/hub": "luna-chen",
  "/my-products": "nova-labs",
  "/products/[id]/write": "luna-chen",
  "/opportunities/[id]/apply": "luna-chen",
};
export function Shell({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("visitor");
  const [applications, setApplications] = useState<Application[]>([]);
  const router = useRouter();
  const allowed =
    !personalRoutes[router.pathname] ||
    personalRoutes[router.pathname] === role;
  useEffect(() => {
    if (router.isReady && !allowed) void router.replace("/");
  }, [allowed, router.isReady, router.pathname]);
  function apply(a: Application) {
    if (role !== "luna-chen" || a.user !== role) return;
    setApplications((old) =>
      old.some((item) => item.user === a.user && item.plan === a.plan)
        ? old
        : [...old, a],
    );
  }
  const current = router.pathname;
  return (
    <Context.Provider value={{ role, applications, apply }}>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header className="mast">
        <div className="mast-inner">
          <Link className="wordmark" href="/" aria-label="JE Labs home">
            JE<span className="brand-slash">/</span>Labs
          </Link>
          <nav aria-label="Main navigation">
            {(
              [
                [
                  "Discover",
                  "/",
                  current === "/" || current.startsWith("/products"),
                ],
                ["Creators", "/creators", current.startsWith("/creators")],
                [
                  "Opportunities",
                  "/opportunities",
                  current.startsWith("/opportunities"),
                ],
              ] as const
            ).map(([label, href, active]) => (
              <Link
                key={href}
                href={href}
                aria-current={active ? "page" : undefined}
              >
                {label}
              </Link>
            ))}
            {role === "luna-chen" && (
              <Link
                href="/hub"
                aria-current={current === "/hub" ? "page" : undefined}
              >
                My Hub
              </Link>
            )}
            {role === "nova-labs" && (
              <Link
                href="/my-products"
                aria-current={current === "/my-products" ? "page" : undefined}
              >
                My products
              </Link>
            )}
          </nav>
          <label className="role">
            <span className="avatar" aria-hidden="true">
              {role === "visitor" ? "V" : role === "luna-chen" ? "LC" : "NL"}
            </span>
            <select
              aria-label="Demo identity"
              value={role}
              onChange={(e) => setRole(e.target.value as Role)}
            >
              <option value="visitor">Visitor</option>
              <option value="luna-chen">Luna Chen · Creator</option>
              <option value="nova-labs">Nova Labs · Brand</option>
            </select>
          </label>
        </div>
      </header>
      <main id="main">{allowed && children}</main>
      <footer className="foot">
        <Link className="wordmark" href="/">
          JE<span className="brand-slash">/</span>Labs
        </Link>
        <span>Demo edition · Fictional products and data</span>
      </footer>
    </Context.Provider>
  );
}
