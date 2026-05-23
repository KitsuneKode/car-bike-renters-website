import type { SiteSettings, Vehicle } from "../../utils/db";
import { PremiumConversionDesign } from "./PremiumConversionDesign";

type Props = {
  vehicles: Vehicle[];
  settings: SiteSettings;
  onBookClick: (vehicle: Vehicle) => void;
  onContactSubmit: (inquiry: { name: string; phone: string; email?: string; message: string }) => void;
};

export default function RoutePlannerDesign(props: Props) {
  return <PremiumConversionDesign {...props} variantId="planner" />;
}
