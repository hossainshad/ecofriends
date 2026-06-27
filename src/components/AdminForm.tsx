"use client";
import { useRef, useState } from "react";

export default function AdminForm({ action, submitLabel, children }: {
  action: (fd: FormData) => Promise<void>;
  submitLabel: string;
  children: React.ReactNode;
}) {
  const ref = useRef<HTMLFormElement>(null);
  const [state, setState] = useState<{ status: "idle" | "saving" | "ok" | "err"; msg?: string }>({ status: "idle" });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState({ status: "saving" });
    try {
      await action(new FormData(e.currentTarget));
      ref.current?.reset();
      setState({ status: "ok" });
      setTimeout(() => setState({ status: "idle" }), 2500);
    } catch (err) {
      setState({ status: "err", msg: err instanceof Error ? err.message : "Something went wrong." });
    }
  }

  return (
    <form ref={ref} onSubmit={onSubmit} className="space-y-3">
      {children}
      <div className="flex items-center gap-3 pt-1">
        <button type="submit" disabled={state.status === "saving"}
          className="rounded-xl bg-pine px-5 py-2.5 font-bold text-white transition hover:bg-pine-deep disabled:opacity-60">
          {state.status === "saving" ? "Saving…" : submitLabel}
        </button>
        {state.status === "ok" && <span className="font-mono text-sm text-ledger-in">✓ Saved</span>}
        {state.status === "err" && <span className="text-sm text-ledger-out">{state.msg}</span>}
      </div>
    </form>
  );
}