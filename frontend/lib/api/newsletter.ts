import { apiRequest } from "@/lib/api/client";
import type { NewsletterResponse } from "@/types";

export function subscribeToNewsletter(email: string) {
  return apiRequest<NewsletterResponse>("/api/newsletter", {
    method: "POST",
    body: JSON.stringify({ email, source: "glow-club" }),
  });
}
