export default function Home() {
  return (
    <main className="min-h-screen grid place-items-center text-center">
      <div>
        <p className="font-mono text-xs uppercase tracking-widest text-pine">BRACU EcoFriends</p>
        <h1 className="font-display text-5xl font-extrabold text-ink mt-3">Every taka, <span className="text-pine">tracked.</span></h1>
        <button className="mt-6 bg-honey text-ink font-bold px-5 py-3 rounded-xl">Donate ৳</button>
      </div>
    </main>
  );
}