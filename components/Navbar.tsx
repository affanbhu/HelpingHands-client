"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  HandHeart,
  CalendarDays,
  LayoutDashboard,
  PlusCircle,
  HeartHandshake,
  LogOut,
  Menu,
  X,
  UserRound,
  ChevronDown,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import ThemeToggle from "@/components/ThemeToggle";

const privateLinks = [
  {
    label: "My Profile",
    href: "/profile",
    icon: UserRound,
  },
  {
    label: "Create Event",
    href: "/create-event",
    icon: PlusCircle,
  },
  {
    label: "Manage Events",
    href: "/manage-events",
    icon: LayoutDashboard,
  },
  {
    label: "Joined Events",
    href: "/joined-events",
    icon: HeartHandshake,
  },
];

export default function Navbar() {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [logoutError, setLogoutError] = useState("");

  const user = session?.user;

  async function handleLogout() {
    setIsLoggingOut(true);
    setLogoutError("");

    try {
      const { error } = await authClient.signOut();

      if (error) {
        setLogoutError("Unable to sign out. Please try again.");
        return;
      }

      setMobileOpen(false);
      router.replace("/");
      router.refresh();
    } catch {
      setLogoutError("Something went wrong while signing out.");
    } finally {
      setIsLoggingOut(false);
    }
  }

  const closeMobileMenu = () => setMobileOpen(false);

  return (
    <header className="site-navbar sticky top-0 z-50 border-b border-[#E5E9E3] bg-[#F8F7F0]/95 shadow-sm backdrop-blur">
      <nav
        aria-label="Main navigation"
        className="mx-auto flex max-w-7xl items-center justify-between px-5 py-4 md:px-8"
      >
        <Link
          href="/"
          onClick={closeMobileMenu}
          className="flex shrink-0 items-center gap-2"
        >
          <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#174B38] text-white">
            <HandHeart size={24} />
          </span>
          <span className="text-xl font-extrabold tracking-tight text-[#174B38]">
            HelpingHands<span className="text-[#E9A23B]">.</span>
          </span>
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          <Link
            href="/"
            className="site-nav-link text-sm font-semibold text-[#505B54] transition hover:text-[#174B38]"
          >
            Home
          </Link>
          <Link
            href="/upcoming-events"
            className="site-nav-link flex items-center gap-2 text-sm font-semibold text-[#505B54] transition hover:text-[#174B38]"
          >
            <CalendarDays size={17} />
            Upcoming Events
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <ThemeToggle />
          {isPending ? (
            <div
              className="h-10 w-28 animate-pulse rounded-full bg-[#E5E9E3]"
              aria-label="Loading account"
            />
          ) : user ? (
            <>
              <details className="group relative">
                <summary
                  title={user.name || "Your account"}
                  aria-label={`Account menu for ${user.name || "your account"}`}
                  className="flex cursor-pointer list-none items-center gap-2 rounded-full border border-[#E5E9E3] bg-white py-1.5 pl-1.5 pr-3 transition hover:border-[#174B38] [&::-webkit-details-marker]:hidden"
                >
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.image}
                      alt=""
                      className="h-9 w-9 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-9 w-9 items-center justify-center rounded-full bg-[#E7EDE5] text-[#174B38]">
                      <UserRound size={19} />
                    </span>
                  )}
                  <span className="pointer-events-none absolute left-1/2 top-full z-50 mt-2 -translate-x-1/2 whitespace-nowrap rounded-lg bg-[#103A2B] px-3 py-2 text-xs font-semibold text-white opacity-0 shadow-lg transition-opacity group-hover:opacity-100 group-focus-within:opacity-100">
                    {user.name || "My Account"}
                  </span>
                  <ChevronDown
                    size={15}
                    className="text-[#6B756F] transition group-open:rotate-180"
                  />
                </summary>

                <div className="absolute right-0 mt-3 w-60 overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white p-2 shadow-xl">
                  <div className="border-b border-[#E5E9E3] px-3 py-3">
                    <p className="truncate text-sm font-bold text-[#252B28]">
                      {user.name || "HelpingHands Member"}
                    </p>
                    <p className="truncate text-xs text-[#6B756F]">
                      {user.email}
                    </p>
                  </div>

                  <div className="py-2">
                    {privateLinks.map(({ label, href, icon: Icon }) => (
                      <Link
                        key={href}
                        href={href}
                        className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-[#505B54] transition hover:bg-[#E7EDE5] hover:text-[#174B38]"
                      >
                        <Icon size={17} />
                        {label}
                      </Link>
                    ))}
                  </div>

                  <div className="border-t border-[#E5E9E3] pt-2">
                    <button
                      type="button"
                      onClick={handleLogout}
                      disabled={isLoggingOut}
                      className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-left text-sm font-semibold text-red-600 transition hover:bg-red-50 disabled:opacity-60"
                    >
                      <LogOut size={17} />
                      {isLoggingOut ? "Signing out..." : "Logout"}
                    </button>
                  </div>
                </div>
              </details>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-full px-5 py-2.5 text-sm font-bold text-[#174B38] transition hover:bg-[#E7EDE5]"
              >
                Login
              </Link>
              <Link
                href="/register"
                className="rounded-full bg-[#174B38] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#103A2B]"
              >
                Get Started
              </Link>
            </>
          )}
        </div>

        <button
          type="button"
          aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
          aria-expanded={mobileOpen}
          onClick={() => setMobileOpen((open) => !open)}
          className="rounded-lg p-2 text-[#174B38] transition hover:bg-[#E7EDE5] md:hidden"
        >
          {mobileOpen ? <X size={25} /> : <Menu size={25} />}
        </button>
      </nav>

      {logoutError && (
        <p role="alert" className="border-t border-red-100 bg-red-50 px-5 py-2 text-center text-sm text-red-700">
          {logoutError}
        </p>
      )}

      {mobileOpen && (
        <div className="border-t border-[#E5E9E3] bg-white px-5 py-5 shadow-lg md:hidden">
          <div className="flex flex-col gap-1">
            <div className="flex justify-end py-2"><ThemeToggle /></div>
            <Link
              href="/"
              onClick={closeMobileMenu}
              className="site-nav-link rounded-lg px-3 py-3 text-sm font-semibold text-[#505B54] hover:bg-[#E7EDE5]"
            >
              Home
            </Link>
            <Link
              href="/upcoming-events"
              onClick={closeMobileMenu}
              className="site-nav-link flex items-center gap-2 rounded-lg px-3 py-3 text-sm font-semibold text-[#505B54] hover:bg-[#E7EDE5]"
            >
              <CalendarDays size={17} />
              Upcoming Events
            </Link>

            {!isPending && user && (
              <>
                <div className="my-3 flex items-center gap-3 border-y border-[#E5E9E3] py-4">
                  {user.image ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={user.image}
                      alt=""
                      className="h-11 w-11 rounded-full object-cover"
                    />
                  ) : (
                    <span className="flex h-11 w-11 items-center justify-center rounded-full bg-[#E7EDE5] text-[#174B38]">
                      <UserRound size={21} />
                    </span>
                  )}
                  <div className="min-w-0">
                    <p className="truncate text-sm font-bold text-[#252B28]">
                      {user.name || "HelpingHands Member"}
                    </p>
                    <p className="truncate text-xs text-[#6B756F]">
                      {user.email}
                    </p>
                  </div>
                </div>

                {privateLinks.map(({ label, href, icon: Icon }) => (
                  <Link
                    key={href}
                    href={href}
                    onClick={closeMobileMenu}
                    className="flex items-center gap-3 rounded-lg px-3 py-3 text-sm font-semibold text-[#505B54] hover:bg-[#E7EDE5]"
                  >
                    <Icon size={17} />
                    {label}
                  </Link>
                ))}

                <button
                  type="button"
                  onClick={handleLogout}
                  disabled={isLoggingOut}
                  className="mt-2 flex items-center gap-3 rounded-lg px-3 py-3 text-left text-sm font-semibold text-red-600 hover:bg-red-50 disabled:opacity-60"
                >
                  <LogOut size={17} />
                  {isLoggingOut ? "Signing out..." : "Logout"}
                </button>
              </>
            )}

            {!isPending && !user && (
              <div className="mt-3 flex flex-col gap-2 border-t border-[#E5E9E3] pt-4">
                <Link
                  href="/login"
                  onClick={closeMobileMenu}
                  className="rounded-xl border border-[#174B38] px-4 py-3 text-center text-sm font-bold text-[#174B38]"
                >
                  Login
                </Link>
                <Link
                  href="/register"
                  onClick={closeMobileMenu}
                  className="rounded-xl bg-[#174B38] px-4 py-3 text-center text-sm font-bold text-white"
                >
                  Get Started
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
