/** Shape of every JSON error the Express API returns. */
export interface ApiErrorBody {
  message: string;
  errors?: Record<string, string>;
}

export interface NewsletterResponse {
  message: string;
  alreadySubscribed: boolean;
}

export interface CustomOrderInput {
  shape: string;
  palette: string;
  scent: string;
}

export interface CustomOrderResponse {
  message: string;
  orderId: string;
}

export interface CustomerSignupInput {
  name: string;
  email: string;
  phone: string;
  password: string;
  marketingConsent: boolean;
}

export interface CustomerLoginInput {
  email: string;
  password: string;
}

export interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string;
  marketingConsent: boolean;
}

export interface AuthResponse {
  message: string;
  token: string;
  customer: Customer;
}

export interface CustomizationDetails {
  candleType: string;
  fragrance: string;
  color: string;
  sizeOrQuantity: string;
  customText: string;
  occasion: string;
  budgetRange: string;
  deliveryDate: string;
}

export interface ContactInquiryInput {
  name: string;
  email: string;
  phone: string;
  queryType: string;
  subject: string;
  message: string;
  customizationDetails?: CustomizationDetails;
}

export interface ContactInquiryResponse {
  message: string;
  referenceId: string;
}
