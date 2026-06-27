import { redirect } from "next/navigation";
import { checkPassword, createSession, isAuthed } from "@/lib/auth";

export const dynamic = "force-dynamic";

export default async function AdminLogin({ searchParams }: { searchParams: Promise<{ error?: string }> }) {
  if (await isAuthed()) redirect("/admin");
  const { error } = await searchParams;

  async function login(formData: FormData) {
    "use server";
    if (!checkPassword(String(formData.get("password") ?? ""))) redirect("/admin/login?error=1");
    await createSession();
    redirect("/admin");
  }

  return (
    <main className="grid min-h-screen place-items-center px-6">
      <form action={login} className="w-full max-w-sm rounded-3xl border border-line bg-surface p-8 shadow-card">
        <div className="mb-1 flex items-center gap-2.5 font-display text-xl font-extrabold">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-pine">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none"><path d="M12 21c5-3.5 8-7 8-11a5 5 0 00-9-3 5 5 0 00-9 3c0 4 3 7.5 8 11z" fill="#E8A13A" /></svg>
          </span>
          EcoFriends
        </div>
        <p className="mb-6 font-mono text-xs uppercase tracking-wider text-muted">Admin access</p>
        <label className="mb-1.5 block font-mono text-[0.68rem] uppercase tracking-wider text-muted">Password</label>
        <input name="password" type="password" autoFocus required
          className="w-full rounded-xl border-[1.5px] border-line px-3.5 py-3 outline-none focus:border-pine" />
        {error && <p className="mt-3 text-sm text-ledger-out">Wrong password. Try again.</p>}
        <button type="submit" className="mt-5 w-full rounded-xl bg-honey py-3 font-bold text-ink transition hover:bg-honey-deep hover:text-white">
          Sign in
        </button>
      </form>
    </main>
  );
}