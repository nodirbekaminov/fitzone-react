export interface Membership {
  planId: string;
  planName: string;
  price: number;
  currency: 'USD';
  status: 'ACTIVE';
  startedAt: string;
  expiresAt: string;
  paymentMethod: 'TEST';
  paymentReference: string;
}
