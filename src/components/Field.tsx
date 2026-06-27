export function Field({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <label className="block">
      <span className="mb-1.5 block font-mono text-[0.68rem] uppercase tracking-wider text-muted">{label}</span>
      {children}
    </label>
  );
}
const base = "w-full rounded-xl border-[1.5px] border-line bg-white px-3.5 py-2.5 outline-none focus:border-pine";
export const Input = (p: React.InputHTMLAttributes<HTMLInputElement>) => <input {...p} className={base} />;
export const Textarea = (p: React.TextareaHTMLAttributes<HTMLTextAreaElement>) => <textarea {...p} className={`${base} min-h-24`} />;
export const Select = (p: React.SelectHTMLAttributes<HTMLSelectElement>) => <select {...p} className={base} />;