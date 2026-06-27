import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AnimalCard from "@/components/AnimalCard";
import Ledger from "@/components/Ledger";
import People from "@/components/People";
import Footer from "@/components/Footer";
import DonateProvider from "@/components/DonateProvider";
import { getAnimals, getLedger, getMembers } from "@/lib/queries";

export const dynamic = "force-dynamic"; // always re-read on refresh — no stale ledger

export default async function Home() {
  const [animals, ledger, members] = await Promise.all([getAnimals(), getLedger(), getMembers()]);

  return (
    <DonateProvider>
      <Navbar />
      <Hero raised={ledger.totalIn} goal={ledger.goal} animalsInCare={animals.length} members={members.length} />

      <section id="care" className="border-t border-line py-16">
        <div className="mx-auto max-w-6xl px-6">
          <div className="mb-9">
            <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-pine">In our care right now</span>
            <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">The ones we&apos;re funding</h2>
            <p className="mt-2 max-w-[42ch] text-muted">Each rescue has a case file: where they came from, what they cost, and where they&apos;re headed.</p>
          </div>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {animals.map((a, i) => <AnimalCard key={a.id} animal={a} i={i} />)}
          </div>
        </div>
      </section>

      <Ledger contributions={ledger.contributions} expenditures={ledger.expenditures}
              totalIn={ledger.totalIn} totalOut={ledger.totalOut} balance={ledger.balance} />
      <People members={members} givenByName={ledger.givenByName} />
      <Footer />
    </DonateProvider>
  );
}