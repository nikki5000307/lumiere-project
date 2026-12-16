import { apiRequest } from "@/lib/api/client";
import type { CustomOrderInput, CustomOrderResponse } from "@/types";

export function createCustomOrder(input: CustomOrderInput) {
  return apiRequest<CustomOrderResponse>("/api/custom-orders", {
    method: "POST",
    body: JSON.stringify(input),
  });
}
