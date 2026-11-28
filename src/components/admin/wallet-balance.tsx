"use client";
import { useEffect, useRef, useState } from "react";
import { Wallet } from "lucide-react";
import { walletAction } from "@/app/admin/actions";
import { money } from "@/lib/format";

/** Delhivery doesn't let other apps add money, so topping up happens on Delhivery One's own page. */
const TOP_UP_URL = "https://one.delhivery.com/";

/**
 * The Delhivery wallet balance, with a Top up button. Delhivery's own page opens in a new tab; when the
 * owner comes back to this tab the balance is checked again by itself, so there's nothing to refresh.
 * `need` is what the next shipment costs (paise), when known.
 */
export function WalletBalance({ balance: initial, need, compact }: { balance: number | null; need?: number | null; compact?: boolean }) {
  const [balance, setBalance] = useState(initial);
  const [busy, setBusy] = useState(false);
  const [note, setNote] = useState("");
  const toppingUp = useRef<number | null>(null);

  const recheck = async () => {
    setBusy(true);
    const before = toppingUp.current ?? balance;
    const r = await walletAction();
    setBusy(false);
    if (r.balance == null) { setNote("Couldn't check the balance just now. Try Check again in a minute."); return; }
    setBalance(r.balance);
    if (toppingUp.current != null) {
      if (before != null && r.balance > before) { setNote(`Money added: ${money(r.balance - before)}. Thank you!`); toppingUp.current = null; }
      else setNote("No new money yet. Delhivery can take a minute to show it; it will check again when you come back.");
    } else setNote("");
  };

  // After Top up, check again each time the owner returns to this tab, until the money shows.
  const recheckRef = useRef(recheck);
  useEffect(() => { recheckRef.current = recheck; });
  useEffect(() => {
    const back = () => { if (document.visibilityState === "visible" && toppingUp.current != null) recheckRef.current(); };
    document.addEventListener("visibilitychange", back);
    return () => document.removeEventListener("visibilitychange", back);
  }, []);

  if (balance == null && initial == null) return null;
  const low = balance != null && (need ? balance < need : balance <= 0);
  return (
    <div className={`text-sm ${low ? "rounded-sm bg-clay-soft p-2.5" : ""}`} data-testid="wallet" role={low ? "alert" : undefined}>
      <div className="flex flex-wrap items-center gap-x-2 gap-y-1">
        <Wallet size={16} aria-hidden />
        <span>Delhivery wallet: <b className={low ? "text-clay" : ""}>{balance == null ? "couldn't check" : money(balance)}</b>
          {low && <>. {need ? `Not enough for this shipment (about ${money(need)}).` : "Add money before booking shipments."}</>}
        </span>
        <a className={`btn btn-sm ${low ? "btn-ink" : "btn-white"}`} href={TOP_UP_URL} target="_blank" rel="noopener noreferrer"
          onClick={() => { toppingUp.current = balance ?? 0; setNote("Delhivery One opened in a new tab. Go to Wallet, add money, then come back here."); }}>
          Top up wallet
        </a>
        {!compact || low || note ? <button type="button" disabled={busy} className="btn btn-white btn-sm" onClick={recheck}>{busy ? "Checking…" : "Check again"}</button> : null}
      </div>
      {note && <p className="mt-1.5 text-ink-soft" role="status">{note}</p>}
    </div>
  );
}
