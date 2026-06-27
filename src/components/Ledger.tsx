import { tk, shortDate } from "@/lib/format";
import type { Contribution, Expenditure } from "@/lib/types";

export default function Ledger({ contributions, expenditures, totalIn, totalOut, balance }: {
  contributions: Contribution[]; expenditures: Expenditure[];
  totalIn: number; totalOut: number; balance: number;
}) {
  return (
    <section id="ledger" className="border-t border-line py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-9">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-pine">The open ledger · live</span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">Where every taka goes</h2>
          <p className="mt-2 max-w-[42ch] text-muted">Money in, money out. No black box. This is the same record our members and donors see.</p>
        </div>

        <div className="overflow-hidden rounded-3xl border border-line bg-surface shadow-card">
          <div className="grid border-b border-line sm:grid-cols-3">
            <div className="border-b border-line p-6 sm:border-b-0">
              <div className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">Total in</div>
              <div className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-ledger-in">{tk(totalIn)}</div>
            </div>
            <div className="border-b border-line p-6 sm:border-x sm:border-b-0">
              <div className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">Total spent</div>
              <div className="mt-1.5 font-display text-2xl font-extrabold tracking-tight text-ledger-out">{tk(totalOut)}</div>
            </div>
            <div className="p-6">
              <div className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">Balance</div>
              <div className="mt-1.5 font-display text-2xl font-extrabold tracking-tight">{tk(balance)}</div>
            </div>
          </div>

          <div className="grid md:grid-cols-2">
            <div className="md:border-r md:border-line">
              <ColHead dot="bg-ledger-in" label="Contributions in" />
              {contributions.map((c) => (
                <Row key={c.id} who={c.donor_name || "Anonymous"} sub={`bKash · TRX ${c.trx_id}`} amount={`+${tk(c.amount)}`} tone="text-ledger-in" />
              ))}
            </div>
            <div>
              <ColHead dot="bg-ledger-out" label="Spending out" />
              {expenditures.map((e) => (
                <Row key={e.id} who={e.title} sub={`Receipt · ${shortDate(e.spent_on)}`} amount={`−${tk(e.amount)}`} tone="text-ledger-out" />
              ))}
              
            </div>
            
          </div>
        </div>
      </div>
      <div className="mt-6 text-center">
                <a href="/ledger" className="font-mono text-sm font-bold text-pine hover:underline">
                    View the full ledger →
                </a>
            </div>
    </section>
  );
}

function ColHead({ dot, label }: { dot: string; label: string }) {
  return (
    <h4 className="flex items-center gap-2 px-6 pb-2.5 pt-4 font-mono text-xs uppercase tracking-[0.1em] text-muted">
      <span className={`h-[7px] w-[7px] rounded-full ${dot}`} /> {label}
    </h4>
  );
}
function Row({ who, sub, amount, tone }: { who: string; sub: string; amount: string; tone: string }) {
  return (
    <div className="flex items-center justify-between gap-3.5 border-t border-line px-6 py-3.5">
      <div>
        <div className="text-[0.94rem] font-semibold">{who}</div>
        <div className="mt-0.5 font-mono text-[0.7rem] text-muted">{sub}</div>
      </div>
      <div className={`whitespace-nowrap font-mono text-[0.92rem] font-bold ${tone}`}>{amount}</div>
    </div>
  );
}