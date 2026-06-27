import Link from "next/link";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonateProvider from "@/components/DonateProvider";
import AnimalCard from "@/components/AnimalCard";
import { getAnimalsPage } from "@/lib/queries";

export const dynamic = "force-dynamic";

export default async function RescuesPage({ searchParams }: { searchParams: Promise<{ p?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.p) || 1);
  const { rows, total, pageSize } = await getAnimalsPage(page);
  const pageCount = Math.max(1, Math.ceil(total / pageSize));

  return (
    <DonateProvider>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-14">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-pine">Every rescue</span>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight">The ones we&apos;ve helped</h1>
        <p className="mt-2 max-w-[52ch] text-muted">Every animal EcoFriends has taken in — in care, adopted, and fostered. {total} total.</p>

        {rows.length === 0 ? (
          <p className="mt-10 text-muted">No rescues logged yet.</p>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {rows.map((a, i) => <AnimalCard key={a.id} animal={a} i={i} />)}
          </div>
        )}

        {pageCount > 1 && (
          <div className="mt-8 flex items-center justify-center gap-3 font-mono text-sm text-muted">
            {page > 1 ? <Link href={`/rescues?p=${page - 1}`} className="font-bold text-pine hover:underline">← Prev</Link> : <span className="opacity-30">← Prev</span>}
            <span>Page {page} / {pageCount}</span>
            {page < pageCount ? <Link href={`/rescues?p=${page + 1}`} className="font-bold text-pine hover:underline">Next →</Link> : <span className="opacity-30">Next →</span>}
          </div>
        )}
      </main>
      <Footer />
    </DonateProvider>
  );
}