import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonateProvider from "@/components/DonateProvider";
import { tk, shortDate } from "@/lib/format";
import { getLedgerTotals, getContributionsPage, getExpendituresPage } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function LedgerPage({
  searchParams,
}: {
  searchParams: Promise<{ view?: string; p?: string }>;
}) {
  const sp = await searchParams;
  const view = sp.view === "out" ? "out" : "in";
  const page = Math.max(1, Number(sp.p) || 1);

  const totals = await getLedgerTotals();
  const data = view === "in" ? await getContributionsPage(page) : await getExpendituresPage(page);
  const pageCount = Math.max(1, Math.ceil(data.total / data.pageSize));

  return (
    <DonateProvider>
      <Navbar />
      <main className="mx-auto max-w-4xl px-6 py-14">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-pine">The open ledger</span>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight">Every taka, on the record</h1>

        {/* totals — always reflect all rows */}
        <div className="mt-6 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-3">
          {[
            { l: "Total in", v: tk(totals.totalIn), c: "text-ledger-in" },
            { l: "Total spent", v: tk(totals.totalOut), c: "text-ledger-out" },
            { l: "Balance", v: tk(totals.balance), c: "text-ink" },
          ].map((t) => (
            <div key={t.l} className="bg-surface p-5">
              <div className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">{t.l}</div>
              <div className={`mt-1.5 font-display text-2xl font-extrabold ${t.c}`}>{t.v}</div>
            </div>
          ))}
        </div>

        {/* tabs — switching resets to page 1 */}
        <div className="mt-8 flex gap-2">
          <Tab active={view === "in"} href="/ledger?view=in">Contributions in</Tab>
          <Tab active={view === "out"} href="/ledger?view=out">Spending out</Tab>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-surface shadow-card">
          {data.rows.length === 0 ? (
            <p className="p-8 text-center text-muted">Nothing here yet.</p>
          ) : view === "in" ? (
            (data.rows as Awaited<ReturnType<typeof getContributionsPage>>["rows"]).map((c) => (
              <Row key={c.id} who={c.donor_name || "Anonymous"} sub={`bKash · TRX ${c.trx_id}`}
                   amount={`+${tk(c.amount)}`} tone="text-ledger-in" />
            ))
          ) : (
            (data.rows as Awaited<ReturnType<typeof getExpendituresPage>>["rows"]).map((e) => (
              <Row key={e.id} who={e.title} sub={`${e.category ?? "general"} · ${shortDate(e.spent_on)}`}
                   amount={`−${tk(e.amount)}`} tone="text-ledger-out" />
            ))
          )}
        </div>

        <Pager view={view} page={page} pageCount={pageCount} total={data.total} />
      </main>
      <Footer />
    </DonateProvider>
  );
}

function Tab({ active, href, children }: { active: boolean; href: string; children: React.ReactNode }) {
  return (
    <Link href={href}
      className={`rounded-xl px-4 py-2 text-sm font-bold transition ${active ? "bg-pine text-white" : "border border-line text-muted hover:border-pine hover:text-pine"}`}>
      {children}
    </Link>
  );
}

function Row({ who, sub, amount, tone }: { who: string; sub: string; amount: string; tone: string }) {
  return (
    <div className="flex items-center justify-between gap-3.5 border-b border-line px-5 py-3.5 last:border-b-0">
      <div>
        <div className="text-[0.94rem] font-semibold">{who}</div>
        <div className="mt-0.5 font-mono text-[0.7rem] text-muted">{sub}</div>
      </div>
      <div className={`whitespace-nowrap font-mono text-[0.92rem] font-bold ${tone}`}>{amount}</div>
    </div>
  );
}

function Pager({ view, page, pageCount, total }: { view: string; page: number; pageCount: number; total: number }) {
  if (total === 0) return null;
  const link = (p: number) => `/ledger?view=${view}&p=${p}`;
  return (
    <div className="mt-5 flex items-center justify-between font-mono text-sm text-muted">
      <span>{total} {view === "in" ? "contributions" : "expenses"}</span>
      <div className="flex items-center gap-3">
        {page > 1
          ? <Link href={link(page - 1)} className="font-bold text-pine hover:underline">← Prev</Link>
          : <span className="opacity-30">← Prev</span>}
        <span>Page {page} / {pageCount}</span>
        {page < pageCount
          ? <Link href={link(page + 1)} className="font-bold text-pine hover:underline">Next →</Link>
          : <span className="opacity-30">Next →</span>}
      </div>
    </div>
  );
}