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
  marketingConsent: boolean;
}

export interface CustomerSignupResponse {
  message: string;
  returning: boolean;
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
