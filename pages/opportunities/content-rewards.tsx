import { OpportunityDirectory } from "../../components/OpportunityDirectory";
import { ContentChallenge } from "../../components/OpportunityListings";
import { contentRewards } from "../../components/OpportunityNavigation";
import { contentCampaigns, findProduct } from "../../lib/data";

export default function ContentRewards() {
  return (
    <OpportunityDirectory section={contentRewards}>
      {(field) => {
        const visible = contentCampaigns.filter((campaign) =>
          field === "All fields" || findProduct(campaign.product).field === field,
        );
        return visible.length > 0 && visible.map((campaign) =>
          <ContentChallenge key={campaign.id} campaign={campaign} />,
        );
      }}
    </OpportunityDirectory>
  );
}
