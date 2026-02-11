export interface PaymentRequest {
    date: string;
    articles: { first: string; second: number; third: number }[];
    totalPaid: number;
  }
  