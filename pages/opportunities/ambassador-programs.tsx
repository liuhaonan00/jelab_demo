import { OpportunityDirectory } from "../../components/OpportunityDirectory";
import { AmbassadorList } from "../../components/OpportunityListings";
import { ambassadorPrograms } from "../../components/OpportunityNavigation";
import { findProduct, plans } from "../../lib/data";

export default function AmbassadorPrograms() {
  return (
    <OpportunityDirectory section={ambassadorPrograms}>
      {(field) => {
        const visible = plans.filter((plan) => field === "All fields" || findProduct(plan.product).field === field);
        return visible.length > 0 && <AmbassadorList items={visible} />;
      }}
    </OpportunityDirectory>
  );
}
