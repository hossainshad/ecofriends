import { redirect } from "next/navigation";
import { isAuthed, destroySession } from "@/lib/auth";
import Link from "next/link";

export const dynamic = "force-dynamic";

export default async function ProtectedLayout({ children }: { children: React.ReactNode }) {
  if (!(await isAuthed())) redirect("/admin/login");

  async function logout() {
    "use server";
    await destroySession();
    redirect("/admin/login");
  }

  return (
    <div className="min-h-screen">
      <header className="border-b border-line bg-paper/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6">
          <Link href="/admin" className="font-display text-lg font-extrabold">EcoFriends <span className="text-muted font-normal">admin</span></Link>
          <div className="flex items-center gap-4">
            <Link href="/" className="text-sm text-muted hover:text-ink">View site ↗</Link>
            <form action={logout}><button className="rounded-lg border border-line px-3 py-1.5 text-sm font-semibold hover:border-pine hover:text-pine">Log out</button></form>
          </div>
        </div>
      </header>
      <main className="mx-auto max-w-5xl px-6 py-10">{children}</main>
    </div>
  );
}