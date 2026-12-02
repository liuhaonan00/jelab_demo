import Link from "next/link";
import { useRouter } from "next/router";
import {
  createContext,
  useContext,
  useEffect,
  useRef,
  useState,
  type ReactNode,
} from "react";
import {
  Compass,
  Users,
  CircleUserRound,
  Package,
  ArrowUpRight,
  ChevronDown,
  Check,
  Menu,
  X,
  FlaskConical,
} from "lucide-react";
import { ambassadorPrograms, contentRewards, OpportunityLinks } from "./OpportunityNavigation";
import { campaignId } from "../lib/data";
import { Avatar } from "./UI";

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
  apply: (application: Application) => void;
  switchRole: (role: Role) => void;
};
const Context = createContext<Session | null>(null);
export function useSession() {
  return useContext(Context)!;
}
const identities: { id: Role; name: string; description: string }[] = [
  { id: "visitor", name: "Visitor", description: "Explore the platform" },
  { id: "luna-chen", name: "Luna Chen", description: "Joined creator" },
  { id: "nova-labs", name: "Nova Labs", description: "Brand workspace" },
];
const personalRoutes: Record<string, Role> = {
  "/hub": "luna-chen",
  "/my-products": "nova-labs",
  "/products/[id]/write": "luna-chen",
  "/opportunities/[id]/apply": "luna-chen",
};
function BrandLink({ onClick }: { onClick?: () => void }) {
  return (
    <Link href="/" className="brand-wordmark" aria-label="Marketing Tools Demo home" onClick={onClick}>
      <img src="/favicon.svg" width={30} height={30} alt="" />
      <span>Marketing Tools <small>Demo</small></span>
    </Link>
  );
}

export function Shell({ children }: { children: ReactNode }) {
  const [role, setRole] = useState<Role>("visitor");
  const [applications, setApplications] = useState<Application[]>([]);
  const [identityOpen, setIdentityOpen] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const identityRef = useRef<HTMLDivElement>(null);
  const router = useRouter();
  const current = router.pathname;
  const allowed = !personalRoutes[current] || personalRoutes[current] === role;
  const identity = identities.find((item) => item.id === role)!;
  useEffect(() => {
    if (router.isReady && !allowed) void router.replace("/");
  }, [allowed, router.isReady, current]);
  useEffect(() => {
    setMobileOpen(false);
    setIdentityOpen(false);
  }, [router.asPath]);
  useEffect(() => {
    function outside(event: MouseEvent) {
      if (!identityRef.current?.contains(event.target as Node))
        setIdentityOpen(false);
    }
    function escape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setIdentityOpen(false);
        setMobileOpen(false);
      }
    }
    document.addEventListener("mousedown", outside);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("mousedown", outside);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  function switchRole(next: Role) {
    setRole(next);
    setIdentityOpen(false);
  }
  function apply(application: Application) {
    if (
      role !== "luna-chen" ||
      application.user !== role ||
      !["nova-community-sprint-2w", "nova-community-1m"].includes(
        application.plan,
      )
    )
      return;
    setApplications((old) =>
      old.some(
        (item) =>
          item.user === application.user && item.plan === application.plan,
      )
        ? old
        : [...old, application],
    );
  }
  const navigation = [
    {
      label: "Discover",
      href: "/",
      icon: Compass,
      active: current === "/" || current.startsWith("/products"),
    },
    {
      label: "Creators",
      href: "/creators",
      icon: Users,
      active: current.startsWith("/creators"),
    },
  ];
  const inOpportunities = current.startsWith("/opportunities");
  const section = current === contentRewards.href || router.query.id === campaignId
    ? contentRewards : ambassadorPrograms;
  const title =
    current === "/hub"
      ? "My Hub"
      : current === "/my-products"
        ? "My products"
        : inOpportunities ? section.label : navigation.find((item) => item.active)?.label || "Discover";
  return (
    <Context.Provider value={{ role, applications, apply, switchRole }}>
      <a className="skip-link" href="#main">
        Skip to content
      </a>
      {mobileOpen && (
        <button
          className="mobile-backdrop"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        />
      )}
      <aside className={`app-sidebar ${mobileOpen ? "is-open" : ""}`}>
        <div className="sidebar-brand">
          <BrandLink onClick={() => setMobileOpen(false)} />
        </div>
        <button
          className="icon-button close-mobile"
          aria-label="Close navigation"
          onClick={() => setMobileOpen(false)}
        >
          <X size={20} />
        </button>
        <div className="sidebar-section-label">EXPLORE</div>
        <nav className="side-navigation" aria-label="Main navigation">
          {navigation.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={item.active ? "is-active" : ""}
              aria-current={item.active ? "page" : undefined}
            >
              <item.icon size={19} strokeWidth={1.7} />
              <span>{item.label}</span>
              {item.active && <span className="nav-active-dot" />}
            </Link>
          ))}
          <div className="opportunity-nav-group" role="group" aria-labelledby="opportunity-nav-label">
            <div id="opportunity-nav-label" className="sidebar-section-label">Opportunities</div>
            <OpportunityLinks active={inOpportunities ? section.href : undefined}
              detail={current !== section.href} onNavigate={() => setMobileOpen(false)} />
          </div>
        </nav>
        {role !== "visitor" && (
          <>
            <div className="sidebar-section-label workspace-label">
              YOUR WORKSPACE
            </div>
            <nav className="side-navigation" aria-label="Personal workspace">
              {role === "luna-chen" ? (
                <Link
                  href="/hub"
                  className={current === "/hub" ? "is-active" : ""}
                  aria-current={current === "/hub" ? "page" : undefined}
                >
                  <CircleUserRound size={19} strokeWidth={1.7} />
                  <span>My Hub</span>
                  {applications.length > 0 && (
                    <span className="nav-count">
                      {applications.filter((a) => a.user === role).length}
                    </span>
                  )}
                </Link>
              ) : (
                <Link
                  href="/my-products"
                  className={current === "/my-products" ? "is-active" : ""}
                  aria-current={current === "/my-products" ? "page" : undefined}
                >
                  <Package size={19} strokeWidth={1.7} />
                  <span>My products</span>
                </Link>
              )}
            </nav>
          </>
        )}
        <div className="sidebar-bottom">
          <div className="demo-workspace">
            <FlaskConical size={18} strokeWidth={1.7} />
            <div>
              <strong>Demo workspace</strong>
              <span>Built around possibility.</span>
            </div>
          </div>
          <p>
            Illustrative products &amp; data.
            <br />
            No real transactions.
          </p>
          <Link href={ambassadorPrograms.href} className="sidebar-bottom-link">
            Explore ambassador programs <ArrowUpRight size={14} />
          </Link>
        </div>
      </aside>
      <div className="app-frame">
        <header className="app-topbar">
          <div className="topbar-left">
            <div className="mobile-brand"><BrandLink /></div>
            <span className="breadcrumb-root">Workspace</span>
            <span className="breadcrumb-slash">/</span>
            <strong>{title}</strong>
          </div>
          <div className="topbar-right">
            <button
              className="icon-button mobile-menu"
              aria-label="Open navigation"
              onClick={() => setMobileOpen(true)}
            >
              <Menu size={21} />
            </button>
            <div className="identity-control" ref={identityRef}>
              <button
                className="identity-trigger"
                aria-label={`Switch identity, currently ${identity.name}`}
                aria-expanded={identityOpen}
                aria-haspopup="menu"
                onClick={() => setIdentityOpen((value) => !value)}
              >
                <Avatar id={identity.id} size={32} />
                <span>
                  <strong>{identity.name}</strong>
                  <small>{identity.description}</small>
                </span>
                <ChevronDown size={15} />
              </button>
              {identityOpen && (
                <div
                  className="identity-menu"
                  role="menu"
                  aria-label="Switch demo identity"
                >
                  <div className="menu-label">SWITCH DEMO IDENTITY</div>
                  {identities.map((item) => (
                    <button
                      key={item.id}
                      role="menuitem"
                      onClick={() => switchRole(item.id)}
                    >
                      <Avatar id={item.id} size={34} />
                      <span>
                        <strong>{item.name}</strong>
                        <small>{item.description}</small>
                      </span>
                      {role === item.id && <Check size={16} />}
                    </button>
                  ))}
                  <p>Switch roles to explore each perspective.</p>
                </div>
              )}
            </div>
          </div>
        </header>
        <main id="main" className="app-main">
          {allowed && children}
        </main>
        <footer className="app-footer">
          <span>Marketing Tools Demo · Product discovery, connected.</span>
          <span>All names, scores and rewards are demo examples.</span>
        </footer>
      </div>
    </Context.Provider>
  );
}
