export interface OrderItem {
  title: string;
  quantity: number;
  price: string;
  image: string;
}

export interface ShippingAddress {
  address1: string;
  city: string;
  province: string;
  country: string;
  zip: string;
}

export interface ShopifyOrder {
  id: string;
  name: string;
  email: string;
  status: 'fulfilled' | 'unfulfilled' | 'partially_fulfilled' | 'restocked' | 'voided';
  fulfillment_status: string;
  display_financial_status: string;
  total_price: string;
  currency_code: string;
  line_items: OrderItem[];
  shipping_address: ShippingAddress;
  tracking_url?: string;
  tracking_number?: string;
  created_at: string;
  updated_at: string;
}

export interface UserProfile {
  uid: string;
  email: string;
  preferredLanguage?: string;
  createdAt: string;
}

export interface AnalyticEvent {
  userId?: string;
  eventType: string;
  params: Record<string, any>;
  timestamp: string;
}
