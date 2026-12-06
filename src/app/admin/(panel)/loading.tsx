import { Loader2 } from "lucide-react";

/**
 * Shown the moment an admin page is tapped, while it loads. Admin pages fetch fresh data on the server and
 * can take a few seconds on a phone; without this the tap looked like it did nothing.
 */
export default function Loading() {
  return (
    <div className="flex min-h-[50vh] items-center justify-center gap-2 text-sm font-medium text-ink-soft" role="status" aria-live="polite">
      <Loader2 size={18} className="animate-spin" aria-hidden /> Opening…
    </div>
  );
}
