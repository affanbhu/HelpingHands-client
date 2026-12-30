import Link from "next/link";
import { HeartHandshake } from "lucide-react";

export default function Footer() {
  return (
    <footer id="contact" className="mt-auto bg-[#103A2B] py-12 text-white">
      <div className="mx-auto flex max-w-7xl flex-col justify-between gap-8 px-6 md:flex-row md:items-center">
        <div>
          <Link href="/" className="flex items-center gap-2 text-xl font-extrabold focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A23B]">
            <HeartHandshake size={25} className="text-[#E9A23B]" />
            HelpingHands<span className="text-[#E9A23B]">.</span>
          </Link>
          <p className="mt-3 text-sm text-white/60">Together, We Make a Difference.</p>
          <p className="mt-2 text-sm text-white/60">
            Connecting people with meaningful community service opportunities.
          </p>
        </div>
        <nav aria-label="Footer navigation" className="flex flex-wrap gap-6 text-sm text-white/70">
          <Link href="/" className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A23B]">Home</Link>
          <Link href="/upcoming-events" className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A23B]">Upcoming Events</Link>
          <Link href="/login" className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A23B]">Login</Link>
          <Link href="/register" className="transition hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A23B]">Register</Link>
        </nav>
      </div>
      <div className="mx-auto mt-10 max-w-7xl border-t border-white/15 px-6 pt-6 text-center text-xs text-white/50">
        © {2026} HelpingHands. Made with care for our communities.
      </div>
    </footer>
  );
}
