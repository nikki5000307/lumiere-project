import type { CustomizationDetails } from "@/types";
import { cn } from "@/lib/utils";

const INPUT_CLS =
  "w-full px-4 py-3 rounded-full bg-surface-container-low text-on-surface text-sm font-body placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow";

const OCCASIONS = ["", "Birthday", "Wedding", "Anniversary", "Corporate Gifting", "Housewarming", "Festival", "Other"];
const BUDGETS = ["", "Under ₹500", "₹500 – ₹1,000", "₹1,000 – ₹2,500", "₹2,500 – ₹5,000", "Above ₹5,000"];

interface Props {
  details: CustomizationDetails;
  onChange: (details: CustomizationDetails) => void;
}

export default function CustomizationFields({ details, onChange }: Props) {
  const set = <K extends keyof CustomizationDetails>(key: K, value: CustomizationDetails[K]) =>
    onChange({ ...details, [key]: value });

  return (
    <div className="flex flex-col gap-4 rounded-2xl bg-primary-fixed/20 p-5">
      <p className="font-label text-xs uppercase tracking-wider text-primary font-bold">
        Customization Details
      </p>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <input className={INPUT_CLS} maxLength={100} placeholder="Candle type / product" value={details.candleType} onChange={(e) => set("candleType", e.target.value)} />
        <input className={INPUT_CLS} maxLength={100} placeholder="Preferred fragrance" value={details.fragrance} onChange={(e) => set("fragrance", e.target.value)} />
        <input className={INPUT_CLS} maxLength={100} placeholder="Preferred color" value={details.color} onChange={(e) => set("color", e.target.value)} />
        <input className={INPUT_CLS} maxLength={100} placeholder="Size or quantity" value={details.sizeOrQuantity} onChange={(e) => set("sizeOrQuantity", e.target.value)} />
        <select className={cn(INPUT_CLS, "appearance-none")} value={details.occasion} onChange={(e) => set("occasion", e.target.value)}>
          <option value="" disabled>Occasion</option>
          {OCCASIONS.filter(Boolean).map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
        <select className={cn(INPUT_CLS, "appearance-none")} value={details.budgetRange} onChange={(e) => set("budgetRange", e.target.value)}>
          <option value="" disabled>Budget range</option>
          {BUDGETS.filter(Boolean).map((b) => <option key={b} value={b}>{b}</option>)}
        </select>
        <input className={INPUT_CLS} type="date" placeholder="Delivery date" value={details.deliveryDate} onChange={(e) => set("deliveryDate", e.target.value)} />
      </div>
      <textarea
        className="w-full px-4 py-3 rounded-2xl bg-surface-container-low text-on-surface text-sm font-body placeholder:text-on-surface-variant/50 focus:outline-none focus:ring-2 focus:ring-primary transition-shadow resize-none"
        rows={3}
        maxLength={500}
        placeholder="Custom text, name, or message to print on the candle…"
        value={details.customText}
        onChange={(e) => set("customText", e.target.value)}
      />
    </div>
  );
}
