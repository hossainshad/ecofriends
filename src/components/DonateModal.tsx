"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";

type Step = "details" | "pin" | "processing" | "success";
const PRESETS = [200, 500, 1000];

export default function DonateModal({ onClose }: { onClose: () => void }) {
  const router = useRouter();
  const [step, setStep] = useState<Step>("details");
  const [amount, setAmount] = useState(500);
  const [custom, setCustom] = useState("");
  const [donorName, setDonorName] = useState("");
  const [account, setAccount] = useState("");
  const [pin, setPin] = useState("");
  const [error, setError] = useState("");
  const [receipt, setReceipt] = useState<{ trxId: string; amount: number; time: string } | null>(null);

useEffect(() => {
    document.body.style.overflow = "hidden";
    return () => { document.body.style.overflow = ""; };
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [onClose]);

  const onCustom = (v: string) => { setCustom(v); const n = parseInt(v); if (n > 0) setAmount(n); };
  const toPin = () => { if (amount < 10) return setError("Enter an amount of at least ৳10."); setError(""); setStep("pin"); };

  const confirmPay = async () => {
    setStep("processing"); setError("");
    try {
      const [res] = await Promise.all([
        fetch("/api/donate", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ amount, donorName }),
        }),
        new Promise((r) => setTimeout(r, 1200)), // sell the "processing" beat
      ]);
      const data = await res.json();
      if (!res.ok || !data.ok) throw new Error(data.error || "Payment failed.");
      setReceipt({
        trxId: data.trxId, amount: data.amount,
        time: new Date().toLocaleTimeString("en-GB", { hour: "2-digit", minute: "2-digit" }),
      });
      setStep("success");
    } catch (e) {
      setError(e instanceof Error ? e.message : "Something went wrong."); setStep("details");
    }
  };

  const finish = () => {
    onClose();
    router.refresh(); // re-runs the server components -> new row appears on the ledger
    setTimeout(() => document.getElementById("ledger")?.scrollIntoView({ behavior: "smooth" }), 50);
  };

  return (
    <div onClick={(e) => e.target === e.currentTarget && onClose()}
         className="fixed inset-0 z-[90] flex items-center justify-center bg-[rgba(10,30,24,0.55)] p-5 backdrop-blur-sm">
      <div className="w-full max-w-[390px] overflow-hidden rounded-[20px] bg-white shadow-2xl">
        <div className="flex items-center justify-between bg-bkash px-5 py-4 text-white">
          <div className="font-display text-xl font-extrabold leading-none">
            bKash<span className="mt-1 block text-[0.7rem] font-semibold opacity-85">Payment Gateway</span>
          </div>
          <button onClick={onClose} className="grid h-[30px] w-[30px] place-items-center rounded-lg bg-white/20 text-lg">×</button>
        </div>

        <div className="p-6">
          {step === "details" && (
            <>
              <Merchant subtitle="Merchant · 01XXX-XXXXXX" />
              <Label>Amount (BDT)</Label>
              <div className="flex gap-2">
                {PRESETS.map((p) => (
                  <button key={p} onClick={() => { setAmount(p); setCustom(""); }}
                    className={`flex-1 rounded-[10px] border-[1.5px] py-2.5 font-mono text-sm font-bold transition ${amount === p && !custom ? "border-bkash bg-[#FDE7F1] text-bkash" : "border-line bg-white"}`}>
                    ৳{p}
                  </button>
                ))}
              </div>
              <input type="number" value={custom} onChange={(e) => onCustom(e.target.value)}
                placeholder="Or enter custom amount" className="mt-2 w-full rounded-[11px] border-[1.5px] border-line px-3.5 py-3 outline-none focus:border-bkash" />
              <Label>Your name (optional)</Label>
              <input value={donorName} onChange={(e) => setDonorName(e.target.value)}
                placeholder="Leave blank to give anonymously" className="w-full rounded-[11px] border-[1.5px] border-line px-3.5 py-3 outline-none focus:border-bkash" />
              <Label>bKash account number</Label>
              <input type="tel" value={account} onChange={(e) => setAccount(e.target.value)} maxLength={11}
                placeholder="01XXXXXXXXX" className="w-full rounded-[11px] border-[1.5px] border-line px-3.5 py-3 outline-none focus:border-bkash" />
              {error && <p className="mt-3 text-sm text-ledger-out">{error}</p>}
              <PinkButton onClick={toPin}>Proceed</PinkButton>
              <DemoNote>⚠ Demo sandbox — don&apos;t enter a real bKash number or PIN. No real money moves.</DemoNote>
            </>
          )}

          {step === "pin" && (
            <>
              <Merchant title={`Paying ৳${amount.toLocaleString("en-IN")}`} subtitle="to BRACU EcoFriends" />
              <Label>Enter your bKash PIN</Label>
              <input type="password" value={pin} onChange={(e) => setPin(e.target.value)} maxLength={5} inputMode="numeric"
                placeholder="• • • • •" className="w-full rounded-[11px] border-[1.5px] border-line px-3.5 py-3 outline-none focus:border-bkash" />
              <PinkButton onClick={confirmPay}>Confirm payment</PinkButton>
              <DemoNote>This screen is simulated. Any 4–5 digits work.</DemoNote>
            </>
          )}

          {step === "processing" && (
            <div className="py-4 text-center">
              <div className="mx-auto my-7 h-9 w-9 animate-spin rounded-full border-[3px] border-[#FDE7F1] border-t-bkash" />
              <p className="text-sm text-muted">Processing your payment…</p>
            </div>
          )}

          {step === "success" && receipt && (
            <div className="pb-1.5 pt-3.5 text-center">
              <div className="mx-auto mb-4 grid h-[62px] w-[62px] place-items-center rounded-full bg-[#E6F4EC]">
                <svg width="30" height="30" viewBox="0 0 24 24" fill="none"><path d="M5 12l5 5 9-10" stroke="#1E7A52" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" /></svg>
              </div>
              <h3 className="font-display text-2xl font-extrabold">Payment successful</h3>
              <p className="text-sm text-muted">Recorded on the public ledger.</p>
              <div className="my-5 rounded-[13px] border border-dashed border-line bg-paper p-4 text-left">
                <Receipt k="Amount" v={`৳${receipt.amount.toLocaleString("en-IN")}`} />
                <Receipt k="To" v="EcoFriends" />
                <Receipt k="TRX ID" v={receipt.trxId} />
                <Receipt k="Time" v={receipt.time} />
              </div>
              <button onClick={finish} className="w-full rounded-[11px] bg-pine py-3.5 font-bold text-white">View on ledger</button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

function Merchant({ title = "BRACU EcoFriends", subtitle }: { title?: string; subtitle: string }) {
  return (
    <div className="mb-5 flex items-center gap-3 rounded-xl bg-paper px-3.5 py-3">
      <span className="grid h-9 w-9 flex-none place-items-center rounded-[9px] bg-pine">
        <svg width="20" height="20" viewBox="0 0 24 24" fill="none"><path d="M12 21c5-3.5 8-7 8-11a5 5 0 00-9-3 5 5 0 00-9 3c0 4 3 7.5 8 11z" fill="#E8A13A" /></svg>
      </span>
      <div><div className="text-sm font-bold">{title}</div><div className="font-mono text-[0.68rem] text-muted">{subtitle}</div></div>
    </div>
  );
}
function Label({ children }: { children: React.ReactNode }) {
  return <label className="mb-1.5 mt-3.5 block font-mono text-[0.68rem] uppercase tracking-wider text-muted">{children}</label>;
}
function PinkButton({ onClick, children }: { onClick: () => void; children: React.ReactNode }) {
  return <button onClick={onClick} className="mt-[18px] w-full rounded-[11px] bg-bkash py-3.5 font-bold text-white transition hover:brightness-95">{children}</button>;
}
function DemoNote({ children }: { children: React.ReactNode }) {
  return <p className="mt-4 text-center font-mono text-[0.66rem] leading-relaxed text-muted">{children}</p>;
}
function Receipt({ k, v }: { k: string; v: string }) {
  return <div className="flex justify-between py-1 font-mono text-sm"><span className="text-muted">{k}</span><span className="font-bold">{v}</span></div>;
}