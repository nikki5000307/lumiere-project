import { apiRequest } from "@/lib/api/client";
import type { AuthResponse, Customer, CustomerLoginInput, CustomerSignupInput } from "@/types";

export function signupCustomer(input: CustomerSignupInput) {
  return apiRequest<AuthResponse>("/api/customers/signup", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function loginCustomer(input: CustomerLoginInput) {
  return apiRequest<AuthResponse>("/api/customers/login", {
    method: "POST",
    body: JSON.stringify(input),
  });
}

export function fetchCurrentCustomer(token: string) {
  return apiRequest<{ customer: Customer }>("/api/customers/me", {
    headers: { Authorization: `Bearer ${token}` },
  });
}