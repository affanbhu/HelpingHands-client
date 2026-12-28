"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  Search,
  HeartHandshake,
} from "lucide-react";

type Event = {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function UpcomingEventsPage() {
  const [events, setEvents] = useState<Event[]>([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [currentYear, setCurrentYear] = useState(2026);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    setCurrentYear(new Date().getFullYear());

    async function fetchEvents() {
      try {
        const response = await fetch(`${API_URL}/api/events`);

        if (!response.ok) {
          throw new Error("Unable to retrieve upcoming events.");
        }

        const result = await response.json();
        setEvents(result.data || []);
      } catch {
        setError("Unable to load events. Please try again later.");
      } finally {
        setLoading(false);
      }
    }

    fetchEvents();
  }, []);

  const categories = [
    "All",
    ...Array.from(new Set(events.map((event) => event.eventType))),
  ];

  const filteredEvents = events.filter((event) => {
    const search = searchTerm.toLowerCase();

    const matchesSearch =
      event.title.toLowerCase().includes(search) ||
      event.description.toLowerCase().includes(search) ||
      event.location.toLowerCase().includes(search);

    const matchesCategory =
      selectedCategory === "All" ||
      event.eventType === selectedCategory;

    return matchesSearch && matchesCategory;
  });

  function formatDate(date: string) {
    return new Date(date).toLocaleDateString("en-US", {
      year: "numeric",
      month: "long",
      day: "numeric",
    });
  }

  return (
    <main className="min-h-screen bg-[#F8F7F0]">
      <header className="sticky top-0 z-50 border-b border-[#E5E9E3] bg-[#F8F7F0]/95 backdrop-blur">
        <nav className="mx-auto flex max-w-7xl items-center justify-between px-6 py-5">
          <Link href="/" className="text-xl font-extrabold text-[#174B38]">
            HelpingHands<span className="text-[#E9A23B]">.</span>
          </Link>

          <div className="flex items-center gap-5 text-sm font-semibold">
            <Link href="/" className="text-[#6B756F] hover:text-[#174B38]">
              Home
            </Link>
            <Link href="/upcoming-events" className="text-[#174B38]">
              Upcoming Events
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-[#174B38] px-5 py-2.5 text-white transition hover:bg-[#103A2B]"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>

      <section className="bg-[#174B38] px-6 py-20 text-white">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Home
          </Link>

          <p className="text-sm font-bold tracking-[0.2em] text-[#E9A23B] uppercase">
            Get Involved
          </p>

          <h1 className="mt-4 max-w-3xl text-4xl font-extrabold tracking-tight md:text-6xl">
            Discover Events.{" "}
            <span className="text-[#E9A23B]">Create Impact.</span>
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            Find meaningful volunteering opportunities, meet people who care,
            and take action to make your community a better place.
          </p>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-16">
        <div className="mb-10 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[#E9A23B] uppercase">
              Volunteer Opportunities
            </p>

            <h2 className="mt-3 text-3xl font-extrabold text-[#174B38] md:text-4xl">
              Upcoming Events
            </h2>

            <p className="mt-3 text-[#6B756F]">
              Explore opportunities to make a positive difference.
            </p>
          </div>

          <p className="text-sm font-semibold text-[#174B38]">
            {filteredEvents.length}{" "}
            {filteredEvents.length === 1 ? "event" : "events"} found
          </p>
        </div>

        <div className="mb-10 grid gap-4 rounded-2xl border border-[#E5E9E3] bg-white p-5 md:grid-cols-[1fr_240px]">
          <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 py-3">
            <Search size={20} className="shrink-0 text-[#174B38]" />
            <input
              type="text"
              value={searchTerm}
              onChange={(event) => setSearchTerm(event.target.value)}
              placeholder="Search events by name, description, or location..."
              className="w-full bg-transparent text-sm text-[#252B28] outline-none placeholder:text-[#9CA59F]"
            />
          </div>

          <select
            value={selectedCategory}
            onChange={(event) => setSelectedCategory(event.target.value)}
            className="rounded-xl border border-[#E5E9E3] bg-white px-4 py-3 text-sm text-[#252B28] outline-none focus:border-[#174B38]"
          >
            {categories.map((category) => (
              <option key={category} value={category}>
                {category === "All" ? "All Categories" : category}
              </option>
            ))}
          </select>
        </div>

        {loading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {[1, 2, 3].map((item) => (
              <div
                key={item}
                className="h-96 animate-pulse rounded-3xl bg-white"
              />
            ))}
          </div>
        ) : error ? (
          <div className="rounded-3xl border border-red-200 bg-white px-6 py-16 text-center">
            <p className="text-sm text-red-600">{error}</p>
          </div>
        ) : filteredEvents.length > 0 ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {filteredEvents.map((event) => (
              <article
                key={event._id}
                className="group overflow-hidden rounded-3xl border border-[#E5E9E3] bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#174B38]/10"
              >
                <div className="flex h-48 items-center justify-center overflow-hidden bg-[#E7EDE5]">
                  {event.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={event.thumbnailUrl}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-24 w-24 items-center justify-center rounded-3xl bg-white shadow-sm">
                      <HeartHandshake size={48} className="text-[#174B38]" />
                    </div>
                  )}
                </div>

                <div className="p-7">
                  <span className="inline-flex rounded-full bg-green-100 px-3 py-1.5 text-xs font-bold text-green-700">
                    {event.eventType}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-[#174B38] transition group-hover:text-[#E9A23B]">
                    {event.title}
                  </h3>

                  <p className="mt-3 min-h-20 text-sm leading-7 text-[#6B756F]">
                    {event.description}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#E5E9E3] pt-5 text-sm text-[#6B756F]">
                    <div className="flex items-center gap-2">
                      <CalendarDays size={17} className="text-[#174B38]" />
                      {formatDate(event.eventDate)}
                    </div>

                    <div className="flex items-center gap-2">
                      <MapPin size={17} className="text-[#174B38]" />
                      {event.location}
                    </div>
                  </div>

                  <Link
                    href={`/upcoming-events/${event._id}`}
                    className="mt-6 flex items-center justify-between rounded-xl bg-[#174B38] px-5 py-3.5 text-sm font-bold text-white transition hover:bg-[#103A2B]"
                  >
                    View Event
                    <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-3xl border border-dashed border-[#C8D3C9] bg-white px-6 py-16 text-center">
            <Search size={38} className="mx-auto text-[#174B38]/50" />

            <h3 className="mt-5 text-xl font-bold text-[#174B38]">
              No events found
            </h3>

            <p className="mt-2 text-sm text-[#6B756F]">
              {events.length === 0
                ? "There are no upcoming events yet. Check back soon!"
                : "Try another search term or select a different category."}
            </p>

            <button
              onClick={() => {
                setSearchTerm("");
                setSelectedCategory("All");
              }}
              className="mt-6 rounded-full bg-[#174B38] px-6 py-3 text-sm font-bold text-white transition hover:bg-[#103A2B]"
            >
              Clear Filters
            </button>
          </div>
        )}
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-20">
        <div className="rounded-3xl bg-[#E7EDE5] p-10 text-center md:p-14">
          <h2 className="text-3xl font-extrabold text-[#174B38]">
            Have an idea to help your community?
          </h2>

          <p className="mx-auto mt-4 max-w-xl leading-7 text-[#6B756F]">
            Bring people together around a cause you believe in. Create an
            event and invite others to make a difference.
          </p>

          <Link
            href="/register"
            className="mt-7 inline-flex items-center gap-2 rounded-full bg-[#174B38] px-7 py-4 font-bold text-white transition hover:bg-[#103A2B]"
          >
            Get Started
            <ArrowRight size={18} />
          </Link>
        </div>
      </section>

      <footer className="bg-[#103A2B] px-6 py-8 text-center text-sm text-white/60">
        © {currentYear} HelpingHands. Together, We Make a Difference.
      </footer>
    </main>
  );
}
