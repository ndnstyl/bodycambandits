export interface User {
  id: string;
  email: string;
  name: string | null;
  avatar_url: string | null;
}

export enum SubscriptionTier {
  FREE = "free",
  PRO = "pro",
  ENTERPRISE = "enterprise",
}

export interface Feature {
  name: string;
  description: string;
  tier_required: SubscriptionTier;
}

export interface ApiResponse<T> {
  data: T | null;
  error: string | null;
}
