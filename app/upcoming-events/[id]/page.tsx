import Link from "next/link";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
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
  creatorEmail: string;
};

type EventDetailsPageProps = {
  params: Promise<{ id: string }>;
};

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default async function EventDetailsPage({
  params,
}: EventDetailsPageProps) {
  const { id } = await params;

  let event: Event | null = null;
  let errorMessage = "";

  try {
    const response = await fetch(`${API_URL}/api/events/${id}`, {
      cache: "no-store",
    });

    if (response.status === 404) {
      errorMessage = "The event you're looking for doesn't exist.";
    } else if (!response.ok) {
      errorMessage = "Unable to load event details right now.";
    } else {
      const result = await response.json();
      event = result.data;
    }
  } catch {
    errorMessage = "Unable to connect to the server. Please try again later.";
  }

  if (!event) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F0] px-6">
        <div className="max-w-md text-center">
          <h1 className="text-3xl font-extrabold text-[#174B38]">
            Event Not Found
          </h1>
          <p className="mt-4 text-[#6B756F]">
            {errorMessage || "This event could not be found."}
          </p>
          <Link
            href="/upcoming-events"
            className="mt-7 inline-flex rounded-lg bg-[#174B38] px-6 py-3 font-semibold text-white hover:bg-[#103A2B]"
          >
            Back to Upcoming Events
          </Link>
        </div>
      </main>
    );
  }

  const formattedDate = new Date(event.eventDate).toLocaleDateString(
    "en-US",
    {
      year: "numeric",
      month: "long",
      day: "numeric",
    }
  );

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
            <Link
              href="/upcoming-events"
              className="text-[#174B38] hover:text-[#103A2B]"
            >
              Upcoming Events
            </Link>
            <Link
              href="/login"
              className="rounded-full bg-[#174B38] px-5 py-2.5 text-white hover:bg-[#103A2B]"
            >
              Login
            </Link>
          </div>
        </nav>
      </header>

      <section className="bg-[#174B38] px-6 py-16 text-white">
        <div className="mx-auto max-w-7xl">
          <Link
            href="/upcoming-events"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-white/70 hover:text-white"
          >
            <ArrowLeft size={17} />
            Back to Events
          </Link>

          <span className="inline-flex rounded-full bg-white/15 px-4 py-2 text-xs font-bold text-white">
            {event.eventType}
          </span>

          <h1 className="mt-6 max-w-4xl text-4xl font-extrabold tracking-tight md:text-6xl">
            {event.title}
          </h1>

          <p className="mt-6 max-w-2xl text-lg leading-8 text-white/70">
            {event.description}
          </p>
        </div>
      </section>

      <section className="mx-auto grid max-w-7xl gap-10 px-6 py-16 lg:grid-cols-[1fr_360px]">
        <div>
          <div className="flex h-64 items-center justify-center overflow-hidden rounded-3xl bg-[#E7EDE5] md:h-80">
            {event.thumbnailUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={event.thumbnailUrl}
                alt={event.title}
                className="h-full w-full object-cover"
              />
            ) : (
              <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-white shadow-sm">
                <HeartHandshake size={64} className="text-[#174B38]" />
              </div>
            )}
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-extrabold text-[#174B38]">
              About This Event
            </h2>
            <p className="mt-5 text-base leading-8 text-[#6B756F]">
              {event.description}
            </p>
          </div>

          <div className="mt-10 rounded-2xl border border-[#E5E9E3] bg-white p-7">
            <h2 className="text-xl font-bold text-[#174B38]">
              Why Participate?
            </h2>
            <ul className="mt-5 space-y-4 text-sm leading-7 text-[#6B756F]">
              <li>✓ Make a positive impact in your community.</li>
              <li>✓ Connect with like-minded volunteers.</li>
              <li>✓ Contribute your time and skills to a meaningful cause.</li>
            </ul>
          </div>
        </div>

        <aside className="h-fit rounded-3xl border border-[#E5E9E3] bg-white p-7 shadow-sm">
          <h2 className="text-xl font-extrabold text-[#174B38]">
            Event Information
          </h2>

          <div className="mt-7 space-y-6">
            <div className="flex gap-4">
              <CalendarDays className="shrink-0 text-[#174B38]" size={22} />
              <div>
                <p className="text-xs font-semibold uppercase text-[#9CA59F]">
                  Event Date
                </p>
                <p className="mt-1 font-semibold text-[#252B28]">
                  {formattedDate}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <MapPin className="shrink-0 text-[#174B38]" size={22} />
              <div>
                <p className="text-xs font-semibold uppercase text-[#9CA59F]">
                  Location
                </p>
                <p className="mt-1 font-semibold text-[#252B28]">
                  {event.location}
                </p>
              </div>
            </div>

            <div className="flex gap-4">
              <Users className="shrink-0 text-[#174B38]" size={22} />
              <div>
                <p className="text-xs font-semibold uppercase text-[#9CA59F]">
                  Organizer
                </p>
                <p className="mt-1 break-all font-semibold text-[#252B28]">
                  {event.creatorEmail}
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 border-t border-[#E5E9E3] pt-7">
            <p className="text-sm leading-6 text-[#6B756F]">
              Interested in making a difference? Sign in to join this event.
            </p>

            <Link
              href="/login"
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B38] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#103A2B]"
            >
              Join This Event
              <ArrowRight size={18} />
            </Link>
          </div>
        </aside>
      </section>

      <footer className="bg-[#103A2B] px-6 py-8 text-center text-sm text-white/60">
        © 2026 HelpingHands. Together, We Make a Difference.
      </footer>
    </main>
  );
}
