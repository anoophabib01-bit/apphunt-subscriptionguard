export interface Subscription {
  id: string;
  user_id: string;
  service_name: string;
  amount: number;
  cycle: "monthly" | "yearly";
  status: "active" | "cancelled" | "trial";
  next_billing_date: string;
  category: string;
  created_at: string;
}

export interface SavingsLog {
  id: string;
  user_id: string;
  subscription_id: string;
  action: "cancelled" | "negotiated" | "flagged" | "downgraded";
  amount_saved: number;
  date: string;
}
