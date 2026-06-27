import Link from "next/link";
import HashLink from "./HashLink"
import DonateButton from "./DonateButton";
export default function Navbar() {
  return (
    <nav className="sticky top-0 z-40 border-b border-line bg-paper/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        <Link href="/" className="flex items-center gap-2.5 font-display text-xl font-extrabold tracking-tight">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-pine">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none">
              <path d="M12 21c5-3.5 8-7 8-11a5 5 0 00-9-3 5 5 0 00-9 3c0 4 3 7.5 8 11z" fill="#E8A13A" />
              <circle cx="9" cy="9" r="1.4" fill="#0F4D3C" /><circle cx="15" cy="9" r="1.4" fill="#0F4D3C" />
            </svg>
          </span>
          EcoFriends
        </Link>
        <div className="hidden gap-7 text-sm font-medium text-muted md:flex">
          <Link href="/rescues" className="hover:text-ink">Rescues</Link>
          <Link href="/adopt" className="hover:text-ink">Adopt</Link>
          <Link href="/stories" className="hover:text-ink">Stories</Link>
          <HashLink id="ledger" className="hover:text-ink">The Ledger</HashLink>
          <HashLink id="people" className="hover:text-ink">Members</HashLink>
        </div>
        <DonateButton className="rounded-xl bg-honey px-4 py-2.5 text-sm font-bold text-ink shadow-[0_6px_18px_-6px_rgba(232,161,58,0.7)] transition hover:bg-honey-deep hover:text-white">
          Donate ৳
        </DonateButton>
      </div>
    </nav>
  );
}