import Link from "next/link";
import { Gift, Handshake } from "lucide-react";

export const contentRewards = {
  label: "Content Rewards", href: "/opportunities/content-rewards", icon: Gift,
};
export const ambassadorPrograms = {
  label: "Ambassador Programs", href: "/opportunities/ambassador-programs", icon: Handshake,
};
export function OpportunityLinks({ active, detail = false, onNavigate }: {
  active?: string;
  detail?: boolean;
  onNavigate?: () => void;
}) {
  return (
    <>
      {[contentRewards, ambassadorPrograms].map(({ label, href, icon: Icon }) => (
        <Link href={href} key={href} onClick={onNavigate}
          aria-current={active === href ? (detail ? "location" : "page") : undefined}
          className={active === href ? "is-active" : undefined}>
          <Icon size={16} strokeWidth={1.7} aria-hidden="true" />
          {label}
        </Link>
      ))}
    </>
  );
}
