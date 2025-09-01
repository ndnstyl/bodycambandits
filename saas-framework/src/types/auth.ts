import { User } from "@/lib/types";

export interface AuthResponse {
  user: User;
  access_token: string;
}
