import { apiRequest } from "@/lib/api/client";
import type { ContactInquiryInput, ContactInquiryResponse } from "@/types";

export function submitContactInquiry(input: ContactInquiryInput) {
  return apiRequest<ContactInquiryResponse>("/api/contact", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
