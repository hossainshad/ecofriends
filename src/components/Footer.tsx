export default function Footer() {
  return (
    <footer className="mt-2.5 bg-pine-deep px-6 py-14 text-sage">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8 flex flex-wrap justify-between gap-10">
          <div>
            <div className="flex items-center gap-2.5 font-display text-xl font-extrabold text-white">
              <span className="grid h-7 w-7 place-items-center rounded-lg bg-pine">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
                  <path d="M12 21c5-3.5 8-7 8-11a5 5 0 00-9-3 5 5 0 00-9 3c0 4 3 7.5 8 11z" fill="#E8A13A" />
                  <circle cx="9" cy="9" r="1.4" fill="#0F4D3C" /><circle cx="15" cy="9" r="1.4" fill="#0F4D3C" />
                </svg>
              </span>
              EcoFriends
            </div>
            <p className="mt-3.5 max-w-[30ch] text-sm opacity-80">A student-run animal welfare initiative at BRAC University. Systems, not sentiment.</p>
          </div>
          <FCol title="Get involved" links={["Donate", "Volunteer", "Adopt", "Foster"]} />
          <FCol title="Transparency" links={["Public ledger", "Expense reports", "Our policy"]} />
          <FCol title="Contact" links={["Instagram", "Facebook", "Email us"]} />
        </div>
        <div className="flex flex-wrap justify-between gap-2.5 border-t border-white/10 pt-5 font-mono text-xs opacity-55">
          <span>© 2026 BRACU EcoFriends · Civic Engagement Cell</span>
          <span>Demo build · payments not live</span>
        </div>
      </div>
    </footer>
  );
}

function FCol({ title, links }: { title: string; links: string[] }) {
  return (
    <div>
      <h5 className="mb-3 font-mono text-xs uppercase tracking-[0.1em] opacity-60">{title}</h5>
      {links.map((l) => (
        <a key={l} href="#" className="mb-2 block text-sm opacity-85 hover:text-white hover:opacity-100">{l}</a>
      ))}
    </div>
  );
}