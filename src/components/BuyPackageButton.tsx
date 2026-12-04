"use client";

import { useState } from "react";
import { CreditCard, Loader2 } from "lucide-react";

export default function BuyPackageButton({
  packageId,
  label = "خرید آنلاین",
}: {
  packageId: string;
  label?: string;
}) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");

  async function buy() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch("/api/payments/create", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ packageId }),
      });
      const data = (await response.json()) as { url?: string; error?: string };
      if (!response.ok || !data.url) throw new Error(data.error || "شروع پرداخت ناموفق بود.");
      window.location.href = data.url;
    } catch (err) {
      setError(err instanceof Error ? err.message : "شروع پرداخت ناموفق بود.");
      setBusy(false);
    }
  }

  return (
    <div className="mt-2">
      <button
        type="button"
        onClick={buy}
        disabled={busy}
        className="btn-primary w-full disabled:opacity-60"
      >
        {busy ? <Loader2 size={17} className="animate-spin" /> : <CreditCard size={17} />}
        {busy ? "در حال انتقال..." : label}
      </button>
      {error ? <p className="mt-2 text-center text-[11px] font-semibold text-danger">{error}</p> : null}
    </div>
  );
}
