"use client";

import { useRef, useState, type FormEvent } from "react";
import Icon from "@/components/ui/Icon";
import { cn } from "@/lib/utils";
import { ApiError } from "@/lib/api/client";
import { submitContactInquiry } from "@/lib/api/contact";
import { useToast } from "@/components/ui/Toast";
import WhatsAppButton from "@/components/ui/WhatsAppButton";
import CustomizationFields from "@/components/contact/CustomizationFields";
import type { CustomizationDetails } from "@/types";

const INPUT_CLS =
  "w-full px-4 py-3 rounded-full bg-surface-container-lowest text-on-surface text-sm font-body placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-shadow";

const QUERY_TYPES = [
  { value: "", label: "Select query type" },
  { value: "general", label: "General Inquiry" },
  { value: "order-status", label: "Order Status" },
  { value: "shipping", label: "Shipping & Delivery" },
  { value: "product-info", label: "Product Information" },
  { value: "custom-candles", label: "Customized Candles" },
  { value: "bulk-orders", label: "Bulk / Corporate Orders" },
  { value: "returns", label: "Returns & Refunds" },
  { value: "other", label: "Other" },
];

const EMPTY_CUSTOM: CustomizationDetails = {
  candleType: "",
  fragrance: "",
  color: "",
  sizeOrQuantity: "",
  customText: "",
  occasion: "",
  budgetRange: "",
  deliveryDate: "",
};

export default function ContactForm() {
  const toast = useToast();
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [queryType, setQueryType] = useState("");
  const [subject, setSubject] = useState("");
  const [message, setMessage] = useState("");
  const [customization, setCustomization] = useState<CustomizationDetails>(EMPTY_CUSTOM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState<{ referenceId: string; whatsappMsg: string } | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  // State updates are async, so a ref is what reliably blocks a second click.
  const sending = useRef(false);

  const isCustom = queryType === "custom-candles";

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!name.trim()) errs.name = "Name is required.";
    if (!email.trim()) errs.email = "Email is required.";
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) errs.email = "Please enter a valid email.";
    const tel = phone.trim();
    if (tel && (!/^\+?[\d\s()-]+$/.test(tel) || tel.replace(/\D/g, "").length < 7))
      errs.phone = "Please enter a valid phone number.";
    if (!queryType) errs.queryType = "Please select a query type.";
    if (!subject.trim()) errs.subject = "Subject is required.";
    if (!message.trim()) errs.message = "Message is required.";
    setFieldErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (sending.current || !validate()) return;
    sending.current = true;
    setSubmitting(true);
    try {
      const res = await submitContactInquiry({
        name: name.trim(),
        email: email.trim().toLowerCase(),
        phone: phone.trim(),
        queryType,
        subject: subject.trim(),
        message: message.trim(),
        customizationDetails: isCustom ? customization : undefined,
      });
      toast.success(res.message);
      const whatsappMsg = isCustom
        ? `Hello Lumière! I just submitted a customization request (Ref: ${res.referenceId}). Details:\n- Type: ${customization.candleType}\n- Fragrance: ${customization.fragrance}\n- Color: ${customization.color}\n- Quantity: ${customization.sizeOrQuantity}\n- Occasion: ${customization.occasion}\n- Budget: ${customization.budgetRange}`
        : `Hello Lumière! I submitted an inquiry (Ref: ${res.referenceId}) and wanted to follow up.`;
      setSubmitted({ referenceId: res.referenceId, whatsappMsg });
      setName(""); setEmail(""); setPhone(""); setQueryType(""); setSubject(""); setMessage(""); setCustomization(EMPTY_CUSTOM);
      setFieldErrors({});
    } catch (err) {
      if (err instanceof ApiError && err.fieldErrors) setFieldErrors(err.fieldErrors);
      toast.error(err instanceof ApiError ? err.message : "Something went wrong. Please try again.");
    } finally {
      sending.current = false;
      setSubmitting(false);
    }
  }

  if (submitted) {
    return (
      <div className="flex flex-col items-center gap-6 rounded-2xl bg-surface-container-lowest p-10 text-center shadow-lg">
        <div className="flex h-16 w-16 items-center justify-center rounded-full bg-secondary-fixed">
          <Icon name="check_circle" filled className="text-secondary text-[32px]" />
        </div>
        <h3 className="font-headline font-extrabold text-xl text-on-surface">Thank You!</h3>
        <p className="text-sm text-on-surface-variant max-w-sm leading-relaxed">
          Your inquiry has been submitted successfully. Your reference ID is{" "}
          <span className="font-label font-bold text-primary">{submitted.referenceId}</span>.
          We&apos;ll get back to you as soon as possible.
        </p>
        <div className="flex flex-col sm:flex-row gap-3">
          <WhatsAppButton message={submitted.whatsappMsg} label="Follow Up on WhatsApp" />
          <button
            type="button"
            onClick={() => setSubmitted(null)}
            className="inline-flex items-center gap-2 rounded-full bg-surface-container-low px-7 py-3.5 font-label font-bold text-xs tracking-wider uppercase text-on-surface hover:bg-surface-container transition-colors"
          >
            <Icon name="edit" className="text-[16px]" />
            New Inquiry
          </button>
        </div>
      </div>
    );
  }

  return (
    <form className="flex flex-col gap-5 rounded-2xl bg-surface-container-lowest p-8 shadow-lg" onSubmit={handleSubmit} noValidate>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-name" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">Full Name *</label>
          <input id="contact-name" type="text" maxLength={100} autoComplete="name" value={name} onChange={(e) => { setName(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.name; return n; }); }} className={cn(INPUT_CLS, fieldErrors.name && "ring-2 ring-error")} placeholder="Your name" />
          {fieldErrors.name && <span className="text-xs text-error pl-4">{fieldErrors.name}</span>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-email" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">Email Address *</label>
          <input id="contact-email" type="email" maxLength={254} autoComplete="email" value={email} onChange={(e) => { setEmail(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.email; return n; }); }} className={cn(INPUT_CLS, fieldErrors.email && "ring-2 ring-error")} placeholder="you@example.com" />
          {fieldErrors.email && <span className="text-xs text-error pl-4">{fieldErrors.email}</span>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-phone" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">Phone Number</label>
          <input id="contact-phone" type="tel" maxLength={20} autoComplete="tel" value={phone} onChange={(e) => { setPhone(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.phone; return n; }); }} className={cn(INPUT_CLS, fieldErrors.phone && "ring-2 ring-error")} placeholder="+91 98765 43210" />
          {fieldErrors.phone && <span className="text-xs text-error pl-4">{fieldErrors.phone}</span>}
        </div>
        <div className="flex flex-col gap-1.5">
          <label htmlFor="contact-query" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">Query Type *</label>
          <select id="contact-query" value={queryType} onChange={(e) => { setQueryType(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.queryType; return n; }); }} className={cn(INPUT_CLS, "appearance-none", fieldErrors.queryType && "ring-2 ring-error")}>
            {QUERY_TYPES.map(({ value, label }) => <option key={value} value={value} disabled={value === ""}>{label}</option>)}
          </select>
          {fieldErrors.queryType && <span className="text-xs text-error pl-4">{fieldErrors.queryType}</span>}
        </div>
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-subject" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">Subject *</label>
        <input id="contact-subject" type="text" maxLength={200} value={subject} onChange={(e) => { setSubject(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.subject; return n; }); }} className={cn(INPUT_CLS, fieldErrors.subject && "ring-2 ring-error")} placeholder="Brief subject" />
        {fieldErrors.subject && <span className="text-xs text-error pl-4">{fieldErrors.subject}</span>}
      </div>

      <div className="flex flex-col gap-1.5">
        <label htmlFor="contact-message" className="font-label text-xs uppercase tracking-wider text-on-surface-variant font-bold">Message *</label>
        <textarea id="contact-message" rows={5} maxLength={5000} value={message} onChange={(e) => { setMessage(e.target.value); setFieldErrors((p) => { const n = { ...p }; delete n.message; return n; }); }} className={cn("w-full px-4 py-3 rounded-2xl bg-surface-container-lowest text-on-surface text-sm font-body placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary shadow-sm transition-shadow resize-none", fieldErrors.message && "ring-2 ring-error")} placeholder="Tell us how we can help…" />
        {fieldErrors.message && <span className="text-xs text-error pl-4">{fieldErrors.message}</span>}
        <span className="text-xs text-on-surface-variant/50 text-right">{message.length}/5000</span>
      </div>

      {isCustom && <CustomizationFields details={customization} onChange={setCustomization} />}

      <button type="submit" disabled={submitting} className="mt-2 w-full sm:w-auto sm:self-start rounded-full bg-primary-container hover:bg-primary text-on-primary font-label font-bold text-sm tracking-wider uppercase px-10 py-3.5 shadow-[0_3px_0_#b32057] active:shadow-none active:translate-y-1 transition-all disabled:opacity-70">
        {submitting ? "Sending…" : "Send Message"}
      </button>
    </form>
  );
}
