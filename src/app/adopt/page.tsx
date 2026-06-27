import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonateProvider from "@/components/DonateProvider";
import AnimalCard from "@/components/AnimalCard";
import { getAdoptableAnimals } from "@/lib/queries";

export const dynamic = "force-dynamic";

const CONTACT_EMAIL = "ecofriends@bracu.ac.bd"; // ← put your real inbox here

export default async function AdoptPage() {
  const animals = await getAdoptableAnimals();

  return (
    <DonateProvider>
      <Navbar />
      <main className="mx-auto max-w-6xl px-6 py-14">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-pine">Adopt</span>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight">Take one home</h1>
        <p className="mt-2 max-w-[52ch] text-muted">
          These rescues are healthy, vaccinated, and ready for a permanent home. Reach out and we&apos;ll
          walk you through the adoption — no fee, just a good fit.
        </p>

        {animals.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-line bg-surface p-12 text-center">
            <p className="font-display text-xl font-bold">No animals up for adoption right now.</p>
            <p className="mt-2 text-muted">Everyone&apos;s either still recovering or already placed. Check back soon.</p>
          </div>
        ) : (
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {animals.map((a, i) => {
              const subject = `Adoption enquiry — ${a.name} (${a.case_id ?? ""})`;
              const body = `Hi EcoFriends,\n\nI'd like to adopt ${a.name}. Please tell me the next steps.\n\nName:\nPhone:\nArea:\n`;
              const mailto = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
              return (
                <div key={a.id} className="flex flex-col">
                  <AnimalCard animal={a} i={i} />
                  <a href={mailto} className="mt-3 rounded-xl bg-pine py-3 text-center font-bold text-white transition hover:bg-pine-deep">
                    Enquire about {a.name}
                  </a>
                </div>
              );
            })}
          </div>
        )}
      </main>
      <Footer />
    </DonateProvider>
  );
}