import type { Animal } from "@/lib/types";

const GRADIENTS = [
  "linear-gradient(135deg,#1E7A52,#0F4D3C)",
  "linear-gradient(135deg,#E8A13A,#C9832A)",
  "linear-gradient(135deg,#3A6E5A,#15231D)",
];
const STATUS: Record<Animal["status"], string> = {
  rescued: "Just rescued", under_care: "Under care", ready: "Ready to adopt",
  adopted: "Adopted", fostered: "Fostered",
};

export default function AnimalCard({ animal, i }: { animal: Animal; i: number }) {
  const ready = animal.status === "ready" || animal.status === "adopted";
  const fmt = (d: string | null) =>
    d ? new Date(d).toLocaleDateString("en-GB", { day: "numeric", month: "short" }) : "—";
  return (
    <div className="overflow-hidden rounded-[18px] border border-line bg-surface shadow-card transition hover:-translate-y-1">
      <div className="relative grid h-44 place-items-center" style={{ background: GRADIENTS[i % GRADIENTS.length] }}>
        <span className={`absolute left-3 top-3 rounded-full bg-white/90 px-2.5 py-1.5 font-mono text-[0.66rem] font-bold uppercase tracking-wider ${ready ? "text-pine" : "text-honey-deep"}`}>
          {STATUS[animal.status]}
        </span>
        {animal.case_id && <span className="absolute bottom-3 right-3 font-mono text-[0.68rem] text-white/85">{animal.case_id}</span>}
        <svg className="h-14 w-14 opacity-90" viewBox="0 0 64 64" fill="rgba(255,255,255,.92)">
          <circle cx="20" cy="22" r="6" /><circle cx="32" cy="17" r="6.5" /><circle cx="44" cy="22" r="6" /><circle cx="14" cy="34" r="5" />
          <path d="M22 38c-8 4-9 14 0 16 4 1 8-1 10-1s6 2 10 1c9-2 8-12 0-16-4-2-7-3-10-3s-6 1-10 3z" />
        </svg>
      </div>
      <div className="p-[18px]">
        <h3 className="font-display text-lg font-bold">{animal.name}</h3>
        <div className="my-1 font-mono text-xs text-muted">{animal.species} · rescued {fmt(animal.rescue_date)}</div>
        <p className="text-sm text-[#42514a]">{animal.story}</p>
      </div>
    </div>
  );
}