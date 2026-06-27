import { tk } from "@/lib/format";
import DonateButton from "./DonateButton";
export default function Hero({ raised, goal, animalsInCare, members }: {
  raised: number; goal: number; animalsInCare: number; members: number;
}) {
  const pct = Math.min(100, Math.round((raised / goal) * 100));
  return (
    <header className="py-16 md:py-20">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-6 md:grid-cols-[1.15fr_0.85fr] md:gap-14">
        <div>
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-pine">
            BRACU EcoFriends · Campus Animal Welfare
          </span>
          <h1 className="mt-4 font-display text-5xl font-extrabold leading-[1.02] tracking-tight md:text-6xl">
            Every taka,{" "}
            <em className="not-italic text-pine [background:linear-gradient(transparent_68%,rgba(232,161,58,0.35)_68%)]">tracked.</em>
            <br />Every rescue, accounted for.
          </h1>
          <p className="mt-5 max-w-[34ch] text-lg text-muted">
            We run animal welfare like a system, not a sentiment. Donate via bKash and watch your
            contribution land on a public ledger — same day, same TRX ID.
          </p>
          <div className="mt-7 flex flex-wrap gap-3">
            <DonateButton className="rounded-xl bg-honey px-5 py-3 font-bold text-ink shadow-[0_6px_18px_-6px_rgba(232,161,58,0.7)] transition hover:bg-honey-deep hover:text-white">Donate with bKash</DonateButton>            <a href="#ledger" className="rounded-xl border-[1.5px] border-line px-5 py-3 font-bold transition hover:border-pine hover:text-pine">See the ledger →</a>
          </div>
          <div className="mt-8 flex flex-wrap gap-8">
            <Stat n={String(animalsInCare)} l="Animals in care" />
            <Stat n={tk(raised)} l="Raised this quarter" />
            <Stat n={String(members)} l="Active members" />
          </div>
        </div>

        <div className="rounded-3xl border border-line bg-surface p-7 shadow-card">
          <div className="font-mono text-xs uppercase tracking-wider text-muted">Raised toward this quarter&apos;s goal</div>
          <div className="mt-1 font-display text-4xl font-extrabold tracking-tight">
            <span className="text-pine">৳</span>{Math.round(raised).toLocaleString("en-IN")}
          </div>
          <div className="mt-1.5 font-mono text-sm text-muted">Goal · {tk(goal)} — vet care, food &amp; vaccines</div>
          <div className="my-5 h-2.5 overflow-hidden rounded-full bg-surface-2">
            <div className="h-full rounded-full transition-[width] duration-1000"
                 style={{ width: `${pct}%`, background: "linear-gradient(90deg,#0F4D3C,#1E7A52)" }} />
          </div>
          <div className="flex justify-between font-mono text-xs text-muted"><span>{pct}% funded</span><span>33 days left</span></div>
          <DonateButton className="mt-5 block w-full rounded-xl bg-honey py-3 text-center font-bold text-ink transition hover:bg-honey-deep hover:text-white">Contribute now</DonateButton>
          <div className="mt-3.5 flex items-center justify-center gap-2 font-mono text-xs text-ledger-in">
            <svg width="13" height="13" viewBox="0 0 24 24" fill="none">
              <path d="M12 2l8 3v6c0 5-3.5 9-8 11C7.5 20 4 16 4 11V5l8-3z" stroke="currentColor" strokeWidth="2" />
              <path d="M9 12l2 2 4-4" stroke="currentColor" strokeWidth="2" />
            </svg>
            Every contribution is publicly logged
          </div>
        </div>
      </div>
    </header>
  );
}

function Stat({ n, l }: { n: string; l: string }) {
  return (
    <div>
      <div className="font-display text-2xl font-bold leading-none">{n}</div>
      <div className="mt-1.5 font-mono text-[0.7rem] uppercase tracking-wider text-muted">{l}</div>
    </div>
  );
}