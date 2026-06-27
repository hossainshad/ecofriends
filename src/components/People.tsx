import { tk } from "@/lib/format";
import type { Member } from "@/lib/types";

const AVATAR_COLORS = ["bg-pine", "bg-honey", "bg-ledger-out", "bg-ledger-in"];

export default function People({ members, givenByName }: { members: Member[]; givenByName: Record<string, number> }) {
  const initials = (name: string) => name.split(" ").map((p) => p[0]).join("").slice(0, 2).toUpperCase();

  return (
    <section id="people" className="border-t border-line py-16">
      <div className="mx-auto max-w-6xl px-6">
        <div className="mb-9">
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-pine">The people behind it</span>
          <h2 className="mt-2 font-display text-3xl font-bold tracking-tight md:text-4xl">Members &amp; contributors</h2>
          <p className="mt-2 max-w-[42ch] text-muted">Every member&apos;s giving is on the record too — accountability runs both ways.</p>
        </div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {members.map((m, i) => (
            <div key={m.id} className="rounded-2xl border border-line bg-surface p-5 text-center shadow-card">
              <div className={`mx-auto mb-3 grid h-[52px] w-[52px] place-items-center rounded-full font-display text-lg font-bold text-white ${AVATAR_COLORS[i % AVATAR_COLORS.length]}`}>
                {initials(m.name)}
              </div>
              <div className="font-bold">{m.name}</div>
              <div className="mt-0.5 font-mono text-[0.7rem] text-muted">{m.role}</div>
              <div className="mt-2.5 font-mono text-sm font-bold text-ledger-in">{tk(givenByName[m.name] ?? 0)} given</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}