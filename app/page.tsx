import { connection } from "next/server";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Heart,
  Users,
  CalendarDays,
  MapPin,
  Leaf,
  HandHeart,
  GraduationCap,
  HeartHandshake,
  Sprout,
  Camera,
  Mail,
} from "lucide-react";


interface HomeEvent {
  _id: string;
  title: string;
  description: string;
  eventType: string;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
}

export const instant = false;

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

async function getHomeEvents(): Promise<HomeEvent[] | null> {
  try {
    const response = await fetch(`${API_URL}/api/events/home`, {
      cache: "no-store",
    });

    if (!response.ok) {
      throw new Error(`Events API returned ${response.status}`);
    }

    const result: { success: boolean; data: HomeEvent[] } =
      await response.json();

    return Array.isArray(result.data) ? result.data : [];
  } catch (error) {
    console.error("Failed to load homepage events:", error);
    return null;
  }
}

function formatEventDate(value: string): string {
  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "Date to be announced";
  }

  return new Intl.DateTimeFormat("en", {
    day: "numeric",
    month: "short",
    year: "numeric",
  }).format(date);
}

const features = [
  {
    icon: Users,
    title: "Join a Community",
    description: "Connect with people who share your passion for making a difference.",
  },
  {
    icon: CalendarDays,
    title: "Find Opportunities",
    description: "Discover meaningful volunteering events happening near you.",
  },
  {
    icon: Heart,
    title: "Make an Impact",
    description: "Turn your time and kindness into positive change for others.",
  },
];

const eventTypes = [
  { icon: Leaf, title: "Environment", description: "Tree planting and neighborhood cleanups" },
  { icon: HandHeart, title: "Community Care", description: "Food distribution and social support" },
  { icon: GraduationCap, title: "Education", description: "Learning opportunities for everyone" },
];

export default async function Home() {
  await connection();
  const events = await getHomeEvents();

  return (
    <main className="min-h-screen">


      <section className="relative overflow-hidden">
        <div className="mx-auto grid max-w-7xl items-center gap-12 px-6 py-20 md:grid-cols-2 md:py-28">
          <div>
            <div className="mb-7 inline-flex items-center gap-2 rounded-full border border-[#DCE6DC] bg-white px-4 py-2 text-sm font-semibold text-[#174B38]">
              <Sprout size={17} className="text-[#E9A23B]" />
              Small actions. Lasting impact.
            </div>

            <h1 className="max-w-xl text-5xl leading-[1.12] font-extrabold tracking-tight text-[#174B38] md:text-7xl">
              Together, We Make a{" "}
              <span className="text-[#E9A23B]">Difference.</span>
            </h1>

            <p className="mt-7 max-w-lg text-lg leading-8 text-[#6B756F]">
              Be part of something meaningful. Discover local volunteering
              opportunities, connect with passionate people, and help build a
              better community.
            </p>

            <div className="mt-9 flex flex-wrap gap-4">
              <Link href="/upcoming-events" className="inline-flex items-center gap-2 rounded-full bg-[#174B38] px-7 py-4 font-bold text-white shadow-lg shadow-[#174B38]/15 transition hover:-translate-y-1 hover:bg-[#103A2B]">
                Explore Events <ArrowRight size={19} />
              </Link>
              <Link href="/register" className="rounded-full border border-[#174B38]/20 bg-white px-7 py-4 font-bold text-[#174B38] transition hover:bg-[#E7EDE5]">
                Become a Volunteer
              </Link>
            </div>

            <div className="mt-12 flex items-center gap-4">
              <div className="flex -space-x-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F8F7F0] bg-[#DCE8D9] text-sm font-bold text-[#174B38]">V</div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F8F7F0] bg-[#F5E2BD] text-sm font-bold text-[#174B38]">C</div>
                <div className="flex h-10 w-10 items-center justify-center rounded-full border-2 border-[#F8F7F0] bg-[#D9E4EF] text-sm font-bold text-[#174B38]">H</div>
              </div>
              <p className="text-sm text-[#6B756F]">
                <span className="font-bold text-[#252B28]">Be the change.</span>
                <br />Start helping your community today.
              </p>
            </div>
          </div>

          <div className="relative">
            <div className="absolute -top-8 -right-5 h-36 w-36 rounded-full bg-[#E9A23B]/15 blur-2xl" />
            <div className="relative overflow-hidden rounded-[2rem] bg-[#174B38] p-3 shadow-2xl shadow-[#174B38]/15">
              <div className="flex min-h-[420px] flex-col justify-between rounded-[1.5rem] bg-gradient-to-br from-[#285F48] via-[#174B38] to-[#103A2B] p-8 text-white md:min-h-[490px]">
                <div className="flex items-center justify-between">
                  <span className="rounded-full border border-white/20 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wider">COMMUNITY IN ACTION</span>
                  <Heart size={25} className="text-[#E9A23B]" />
                </div>
                <div>
                  <div className="mb-7 flex h-36 items-center justify-center">
                    <div className="relative flex h-32 w-32 items-center justify-center rounded-full border border-white/20 bg-white/10">
                      <div className="flex h-24 w-24 items-center justify-center rounded-full bg-[#E9A23B] text-[#174B38]">
                        <HandHeart size={55} />
                      </div>
                      <span className="absolute -top-3 -right-5 flex h-12 w-12 items-center justify-center rounded-full bg-white text-[#174B38]">
                        <Leaf size={24} />
                      </span>
                    </div>
                  </div>
                  <h2 className="text-3xl font-extrabold leading-tight md:text-4xl">
                    Every helping hand creates a brighter tomorrow.
                  </h2>
                  <p className="mt-4 max-w-sm leading-7 text-white/70">
                    Your time, compassion, and effort can transform lives.
                  </p>
                </div>
                <div className="flex items-center justify-between border-t border-white/15 pt-5">
                  <span className="text-sm font-semibold text-white/80">Together for good</span>
                  <Heart size={20} className="text-[#E9A23B]" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="border-y border-[#E5E9E3] bg-white py-7">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-6 px-6 text-center md:grid-cols-4">
          {[
            ["01", "One Community"],
            ["02", "Shared Purpose"],
            ["03", "Real Action"],
            ["04", "Lasting Change"],
          ].map(([number, label]) => (
            <div key={number}>
              <p className="text-2xl font-extrabold text-[#174B38]">{number}</p>
              <p className="mt-1 text-sm font-medium text-[#6B756F]">{label}</p>
            </div>
          ))}
        </div>
      </section>


      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[#E9A23B] uppercase">
              Make a Difference
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#174B38] md:text-5xl">
              Upcoming community events.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#6B756F]">
              Discover real opportunities to volunteer, connect, and support your community.
            </p>
          </div>
          <Link
            href="/upcoming-events"
            className="inline-flex items-center gap-2 font-bold text-[#174B38] transition hover:gap-3"
          >
            View all events <ArrowRight size={19} />
          </Link>
        </div>

        {events === null ? (
          <div className="rounded-3xl border border-[#E5E9E3] bg-white px-6 py-12 text-center">
            <h3 className="text-xl font-bold text-[#174B38]">
              Events are temporarily unavailable.
            </h3>
            <p className="mt-3 text-[#6B756F]">
              Please try again later or visit the Upcoming Events page.
            </p>
            <Link
              href="/upcoming-events"
              className="mt-6 inline-flex rounded-full bg-[#174B38] px-6 py-3 font-bold text-white transition hover:bg-[#103A2B]"
            >
              Explore Events
            </Link>
          </div>
        ) : events.length === 0 ? (
          <div className="rounded-3xl border border-[#E5E9E3] bg-white px-6 py-12 text-center">
            <CalendarDays size={36} className="mx-auto text-[#174B38]" />
            <h3 className="mt-4 text-xl font-bold text-[#174B38]">
              No upcoming events yet.
            </h3>
            <p className="mt-3 text-[#6B756F]">
              Check back soon for new opportunities to make a difference.
            </p>
          </div>
        ) : (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {events.map((event) => (
              <article
                key={event._id}
                className="overflow-hidden rounded-3xl border border-[#E5E9E3] bg-white transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#174B38]/5"
              >
                <div className="relative h-56 bg-[#E7EDE5]">
                  <Image
                    src={event.thumbnailUrl}
                    alt={event.title}
                    fill
                    unoptimized
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    className="object-cover"
                  />
                </div>

                <div className="p-6">
                  <span className="inline-block rounded-full bg-[#E7EDE5] px-3 py-1 text-xs font-bold text-[#174B38]">
                    {event.eventType}
                  </span>

                  <h3 className="mt-4 text-xl font-bold text-[#174B38]">
                    {event.title}
                  </h3>

                  <p className="mt-3 line-clamp-2 text-sm leading-6 text-[#6B756F]">
                    {event.description}
                  </p>

                  <div className="mt-5 space-y-3 border-t border-[#E5E9E3] pt-5 text-sm text-[#6B756F]">
                    <p className="flex items-center gap-2">
                      <CalendarDays size={17} className="shrink-0 text-[#174B38]" />
                      {formatEventDate(event.eventDate)}
                    </p>
                    <p className="flex items-center gap-2">
                      <MapPin size={17} className="shrink-0 text-[#174B38]" />
                      <span className="line-clamp-1">{event.location}</span>
                    </p>
                  </div>

                  <Link
                    href={`/upcoming-events/${event._id}`}
                    className="mt-6 inline-flex items-center gap-2 font-bold text-[#174B38] transition hover:gap-3"
                  >
                    View Details <ArrowRight size={18} />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        )}
      </section>

      <section id="about" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mx-auto mb-14 max-w-2xl text-center">
          <p className="text-sm font-bold tracking-[0.2em] text-[#E9A23B] uppercase">Why HelpingHands?</p>
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#174B38] md:text-5xl">
            Good things happen when we work together.
          </h2>
          <p className="mt-5 leading-7 text-[#6B756F]">
            We make it easier for people to discover opportunities, organize
            activities, and create meaningful change in their communities.
          </p>
        </div>

        <div className="grid gap-6 md:grid-cols-3">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div key={feature.title} className="rounded-3xl border border-[#E5E9E3] bg-white p-8 transition hover:-translate-y-1 hover:shadow-xl hover:shadow-[#174B38]/5">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-[#E7EDE5] text-[#174B38]">
                  <Icon size={27} />
                </div>
                <h3 className="mt-6 text-xl font-bold text-[#174B38]">{feature.title}</h3>
                <p className="mt-3 leading-7 text-[#6B756F]">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </section>

      <section className="bg-[#174B38] py-24 text-white">
        <div className="mx-auto max-w-7xl px-6">
          <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div>
              <p className="text-sm font-bold tracking-[0.2em] text-[#E9A23B] uppercase">Find Your Purpose</p>
              <h2 className="mt-4 text-3xl font-extrabold md:text-5xl">Ways to make an impact.</h2>
              <p className="mt-4 max-w-xl leading-7 text-white/65">Every community has needs. Find a cause that matters to you and take the first step.</p>
            </div>
            <Link href="/upcoming-events" className="inline-flex items-center gap-2 font-bold text-[#E9A23B] hover:gap-3">
              Explore opportunities <ArrowRight size={19} />
            </Link>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {eventTypes.map((event) => {
              const Icon = event.icon;
              return (
                <div key={event.title} className="rounded-3xl border border-white/15 bg-white/5 p-8 transition hover:bg-white/10">
                  <Icon size={34} className="text-[#E9A23B]" />
                  <h3 className="mt-7 text-xl font-bold">{event.title}</h3>
                  <p className="mt-3 leading-7 text-white/65">{event.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 py-24">
        <div className="overflow-hidden rounded-[2rem] bg-[#E7EDE5] px-7 py-16 text-center md:px-16">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#174B38] text-white">
            <HeartHandshake size={32} />
          </div>
          <h2 className="mx-auto mt-7 max-w-2xl text-3xl font-extrabold tracking-tight text-[#174B38] md:text-5xl">
            Your community needs you. Are you ready?
          </h2>
          <p className="mx-auto mt-5 max-w-xl leading-7 text-[#6B756F]">
            Join HelpingHands and become part of a community that believes
            everyone can make a difference.
          </p>
          <Link href="/register" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#174B38] px-8 py-4 font-bold text-white transition hover:bg-[#103A2B]">
            Join HelpingHands <ArrowRight size={19} />
          </Link>
        </div>
      </section>

    
      {/* Community Photo Gallery */}
      <section id="gallery" className="mx-auto max-w-7xl px-6 py-24">
        <div className="mb-12 flex flex-col justify-between gap-5 md:flex-row md:items-end">
          <div>
            <p className="text-sm font-bold tracking-[0.2em] text-[#E9A23B] uppercase">
              Moments That Matter
            </p>
            <h2 className="mt-4 text-3xl font-extrabold tracking-tight text-[#174B38] md:text-5xl">
              Community in action.
            </h2>
            <p className="mt-4 max-w-xl leading-7 text-[#6B756F]">
              Every photograph tells a story of kindness, teamwork, and people
              coming together to create a positive change.
            </p>
          </div>
          <div className="flex items-center gap-2 font-semibold text-[#174B38]">
            <Camera size={20} />
            <span>Our community moments</span>
          </div>
        </div>

        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {[
            {
              src: "https://images.unsplash.com/photo-1593113598332-cd288d649433",
              title: "Food Distribution",
              description: "Sharing meals and supporting families.",
            },
            {
              src: "https://images.unsplash.com/photo-1542601906990-b4d3fb778b09",
              title: "Protecting Nature",
              description: "Working together for a greener planet.",
            },
            {
              src: "https://images.unsplash.com/photo-1559027615-cd4628902d4a",
              title: "Community Support",
              description: "Making a difference through teamwork.",
            },
            {
              src: "https://images.unsplash.com/photo-1532629345422-7865b9ae9bbc",
              title: "Giving Back",
              description: "Every contribution can help someone.",
            },
            {
              src: "https://images.unsplash.com/photo-1509062522246-3755977927d7",
              title: "Education for All",
              description: "Helping create brighter opportunities.",
            },
            {
              src: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c",
              title: "A Brighter Future",
              description: "Building hope through small actions.",
            },
          ].map((photo) => (
            <article
              key={photo.title}
              className="group relative h-72 overflow-hidden rounded-3xl bg-[#E7EDE5] shadow-sm"
            >
              <Image
                src={photo.src}
                alt={photo.title}
                fill
                unoptimized
                sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                className="object-cover transition duration-500 group-hover:scale-105"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/10 to-transparent" />
              <div className="absolute right-0 bottom-0 left-0 p-6 text-white">
                <h3 className="text-xl font-bold">{photo.title}</h3>
                <p className="mt-2 text-sm text-white/85">{photo.description}</p>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Newsletter Subscription Design */}
      <section className="mx-auto max-w-7xl px-6 pb-24">
        <div className="relative overflow-hidden rounded-[2rem] bg-[#174B38] px-7 py-16 text-center text-white md:px-16">
          <div className="absolute -top-20 -right-16 h-64 w-64 rounded-full bg-white/5" />
          <div className="absolute -bottom-24 -left-16 h-64 w-64 rounded-full bg-[#E9A23B]/10" />

          <div className="relative mx-auto max-w-2xl">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#E9A23B] text-[#174B38]">
              <Mail size={30} />
            </div>

            <p className="mt-7 text-sm font-bold tracking-[0.2em] text-[#E9A23B] uppercase">
              Stay Connected
            </p>

            <h2 className="mt-4 text-3xl font-extrabold tracking-tight md:text-5xl">
              Good news starts with you.
            </h2>

            <p className="mx-auto mt-5 max-w-xl leading-7 text-white/75">
              Stay inspired with community stories, upcoming volunteering
              opportunities, and updates about the difference we're making together.
            </p>

            <div className="mx-auto mt-9 flex max-w-xl flex-col gap-3 rounded-2xl bg-white p-2 sm:flex-row">
              <label htmlFor="newsletter-email" className="sr-only">
                Email address
              </label>
              <input
                id="newsletter-email"
                type="email"
                disabled
                placeholder="Enter your email address"
                className="min-w-0 flex-1 rounded-xl px-4 py-3 text-[#252B28] outline-none disabled:cursor-not-allowed disabled:bg-white"
              />
              <button
                type="button"
                disabled
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E9A23B] px-7 py-3 font-bold text-[#174B38] opacity-90"
              >
                Subscribe
                <ArrowRight size={18} />
              </button>
            </div>

            <p className="mt-4 text-xs text-white/55">
              Newsletter subscription is coming soon.
            </p>
          </div>
        </div>
      </section>

    </main>
  );
}
