import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect } from "react";
import { ambassadorPrograms } from "../../components/OpportunityNavigation";

export default function OpportunitiesRedirect() {
  const router = useRouter();
  useEffect(() => {
    if (router.isReady) void router.replace(ambassadorPrograms.href);
  }, [router.isReady, router]);
  return <div className="page-content"><Link href={ambassadorPrograms.href}>{ambassadorPrograms.label}</Link></div>;
}
