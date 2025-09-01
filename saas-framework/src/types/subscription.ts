import { SubscriptionTier } from "@/lib/types";

export interface Subscription {
  id: string;
  user_id: string;
  tier: SubscriptionTier;
  status: "active" | "inactive" | "canceled";
  start_date: string;
  end_date: string | null;
}
