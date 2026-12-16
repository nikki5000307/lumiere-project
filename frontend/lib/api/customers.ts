import { apiRequest } from "@/lib/api/client";
import type { CustomerSignupInput, CustomerSignupResponse } from "@/types";

export function registerCustomer(input: CustomerSignupInput) {
  return apiRequest<CustomerSignupResponse>("/api/customers", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
