import { Lock } from "lucide-react";
import { perks } from "@/lib/perks";
import type { StoreSettings } from "@/lib/settings";

/** Under a buy or pay button: the three worries people have at that moment, answered in one muted line. */
export function BuyReassurance({ settings, online, className = "" }: { settings: Pick<StoreSettings, "codEnabled" | "returnWindowDays" | "dispatchDays" | "codFee" | "codMaxOrder">; online: boolean; className?: string }) {
  const p = perks(settings);
  const bits = [
    online ? "Secure payment" : null,
    p.cod ? "Cash on delivery" : null,
    p.shippingShort,
    settings.returnWindowDays > 0 ? "Free return pickup" : null,
  ].filter(Boolean) as string[];
  return (
    <p className={`text-center text-xs text-ink-soft ${className}`} data-testid="reassurance">
      <Lock size={12} aria-hidden className="mr-1 inline align-[-1px]" />{bits.join(" · ")}
    </p>
  );
}
