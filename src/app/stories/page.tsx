import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import DonateProvider from "@/components/DonateProvider";
import { getPosts } from "@/lib/queries";
import { shortDate } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function StoriesPage() {
  const posts = await getPosts();

  return (
    <DonateProvider>
      <Navbar />
      <main className="mx-auto max-w-2xl px-6 py-14">
        <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-pine">Stories</span>
        <h1 className="mt-2 font-display text-4xl font-extrabold tracking-tight">Updates from the ground</h1>
        <p className="mt-2 text-muted">Rescues, recoveries, and what your contributions made possible.</p>

        {posts.length === 0 ? (
          <div className="mt-10 rounded-3xl border border-dashed border-line bg-surface p-12 text-center">
            <p className="font-display text-xl font-bold">No stories yet.</p>
            <p className="mt-2 text-muted">Publish your first update from the admin dashboard.</p>
          </div>
        ) : (
          <div className="mt-10 space-y-6">
            {posts.map((post) => (
              <article key={post.id} className="rounded-3xl border border-line bg-surface p-7 shadow-card">
                <time className="font-mono text-[0.7rem] uppercase tracking-wider text-muted">{shortDate(post.published_at)}</time>
                <h2 className="mt-1.5 font-display text-2xl font-bold tracking-tight">{post.title}</h2>
                {post.body && <p className="mt-3 whitespace-pre-wrap leading-relaxed text-[#42514a]">{post.body}</p>}
              </article>
            ))}
          </div>
        )}
      </main>
      <Footer />
    </DonateProvider>
  );
}