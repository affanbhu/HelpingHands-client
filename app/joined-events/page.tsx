"use client";

import { useCallback, useEffect, useState } from "react";
import Link from "next/link";
import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { authClient } from "@/lib/auth-client";
import {
  CalendarDays,
  MapPin,
  HeartHandshake,
  ArrowRight,
  Loader2,
  RefreshCw,
} from "lucide-react";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

interface Event {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
  joinedAt: string;
}

function JoinedEventsContent() {
  const [events, setEvents] = useState<Event[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  const loadEvents = useCallback(async () => {
    setLoading(true);
    setError("");

    try {
      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        throw new Error("Your session could not be verified. Please sign in again.");
      }

      const response = await fetch(`${API_URL}/api/events/joined`, {
        headers: {
          Authorization: `Bearer ${tokenData.token}`,
        },
        cache: "no-store",
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.message || "Unable to load joined events.");
      }

      setEvents(result.data || []);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  return (
    <main className="min-h-screen bg-[#F8F7F0] px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#E9A23B]">
            Your volunteering journey
          </p>
          <h1 className="text-3xl font-extrabold tracking-tight text-[#174B38] md:text-4xl">
            Joined Events
          </h1>
          <p className="mt-3 max-w-2xl text-[#6B756F]">
            Keep track of the community events you've joined and the
            difference you're helping to make.
          </p>
        </div>

        {loading ? (
          <section aria-label="Loading joined events" aria-busy="true">
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 3 }).map((_, index) => (
                <div key={index} className="animate-pulse overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white shadow-sm">
                  <div className="h-48 bg-[#E7EDE5]" />
                  <div className="space-y-4 p-5">
                    <div className="h-5 w-24 rounded-full bg-[#E7EDE5]" />
                    <div className="h-6 w-3/4 rounded bg-[#E7EDE5]" />
                    <div className="h-4 w-full rounded bg-[#E7EDE5]" />
                    <div className="h-4 w-5/6 rounded bg-[#E7EDE5]" />
                    <div className="h-4 w-2/3 rounded bg-[#E7EDE5]" />
                    <div className="h-11 w-full rounded-xl bg-[#E7EDE5]" />
                  </div>
                </div>
              ))}
            </div>
          </section>
        ) : error ? (
          <section className="rounded-2xl border border-red-200 bg-white p-10 text-center">
            <p className="text-red-700">{error}</p>
            <button
              onClick={() => void loadEvents()}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-[#174B38] px-5 py-3 font-semibold text-white transition hover:bg-[#103A2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              <RefreshCw size={16} /> Try Again
            </button>
          </section>
        ) : events.length === 0 ? (
          <section className="rounded-2xl border border-[#E5E9E3] bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-[#E7EDE5]">
              <HeartHandshake className="h-8 w-8 text-[#174B38]" />
            </div>
            <h2 className="text-xl font-bold text-[#252B28]">
              Your journey starts here!
            </h2>
            <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-[#6B756F]">
              You haven't joined any events yet. Explore upcoming
              opportunities and find a cause you'd love to support.
            </p>
            <Link
              href="/upcoming-events"
              className="mt-7 inline-flex items-center gap-2 rounded-lg bg-[#174B38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#103A2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              Explore Upcoming Events <ArrowRight size={17} />
            </Link>
          </section>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="flex h-full flex-col overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <div className="h-48 overflow-hidden bg-[#E7EDE5]">
                  {event.thumbnailUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={event.thumbnailUrl}
                      alt={event.title}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <div className="flex h-full items-center justify-center">
                      <HeartHandshake size={48} className="text-[#174B38]" />
                    </div>
                  )}
                </div>

                <div className="flex flex-1 flex-col p-6">
                  <span className="w-fit rounded-full bg-[#E7EDE5] px-3 py-1 text-xs font-bold text-[#174B38]">
                    {event.eventType}
                  </span>
                  <h2 className="mt-4 text-xl font-bold text-[#174B38]">
                    {event.title}
                  </h2>
                  <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#6B756F]">
                    {event.description}
                  </p>

                  <div className="mt-5 space-y-3 text-sm text-[#6B756F]">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={17} className="shrink-0 text-[#174B38]" />
                      {new Date(event.eventDate).toLocaleDateString("en-US", {
                        year: "numeric",
                        month: "long",
                        day: "numeric",
                      })}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin size={17} className="shrink-0 text-[#174B38]" />
                      {event.location}
                    </p>
                  </div>

                  <Link
                    href={`/upcoming-events/${event._id}`}
                    className="mt-auto flex items-center justify-center gap-2 rounded-xl bg-[#174B38] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#103A2B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                  >
                    View Event <ArrowRight size={17} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </div>
    </main>
  );
}

export default function JoinedEventsPage() {
  return (
    <ProtectedRoute>
      <JoinedEventsContent />
    </ProtectedRoute>
  );
}
