import { OpportunityDirectory } from "../../components/OpportunityDirectory";
import { ContentChallenge } from "../../components/OpportunityListings";
import { contentRewards } from "../../components/OpportunityNavigation";
import { findProduct } from "../../lib/data";

export default function ContentRewards() {
  return (
    <OpportunityDirectory section={contentRewards}>
      {(field) => (field === "All fields" || field === findProduct("nova-wallet").field) && <ContentChallenge />}
    </OpportunityDirectory>
  );
}
