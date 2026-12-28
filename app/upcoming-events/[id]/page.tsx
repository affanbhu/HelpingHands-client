import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  MapPin,
  Users,
  Heart,
  Leaf,
  GraduationCap,
  HandHeart,
} from "lucide-react";

const events = [
  {
    id: 1,
    title: "Green Dhaka Tree Plantation",
    category: "Environment",
    date: "January 10, 2027",
    location: "Bashundhara, Dhaka",
    description:
      "Help make our city greener by planting trees and creating a healthier environment for future generations.",
    details:
      "Join local volunteers for a meaningful tree plantation initiative in Dhaka. Together, we will plant trees, raise environmental awareness, and encourage residents to protect green spaces. Every volunteer can help create a healthier and more sustainable community.",
    icon: Leaf,
    color: "bg-green-100 text-green-700",
    organizer: "HelpingHands Community",
  },
  {
    id: 2,
    title: "Winter Clothing Distribution",
    category: "Community Care",
    date: "January 15, 2027",
    location: "Mirpur, Dhaka",
    description:
      "Join volunteers to distribute warm clothes to families who need extra support this winter.",
    details:
      "Help families facing the winter cold by collecting, organizing, and distributing warm clothing. Your participation can bring comfort and support to people who need it most.",
    icon: Heart,
    color: "bg-orange-100 text-orange-700",
    organizer: "HelpingHands Community",
  },
  {
    id: 3,
    title: "Community Clean-up Drive",
    category: "Environment",
    date: "January 20, 2027",
    location: "Gulshan, Dhaka",
    description:
      "Work together to clean public spaces and inspire a cleaner, healthier neighborhood.",
    details:
      "Be part of a neighborhood clean-up initiative. Volunteers will work together to collect waste, improve shared public spaces, and encourage responsible waste management.",
    icon: Leaf,
    color: "bg-green-100 text-green-700",
    organizer: "HelpingHands Community",
  },
  {
    id: 4,
    title: "Education for Every Child",
    category: "Education",
    date: "January 25, 2027",
    location: "Uttara, Dhaka",
    description:
      "Support children's learning through educational activities, books, and mentoring.",
    details:
      "Support children's education by participating in learning activities, sharing educational resources, and helping young learners build confidence and knowledge.",
    icon: GraduationCap,
    color: "bg-blue-100 text-blue-700",
    organizer: "HelpingHands Community",
  },
  {
    id: 5,
    title: "Food Distribution Program",
    category: "Community Care",
    date: "February 2, 2027",
    location: "Dhanmondi, Dhaka",
    description:
      "Help prepare and distribute food packages to individuals and families in need.",
    details:
      "Join volunteers in preparing and distributing food packages to individuals and families who need assistance. Your time and effort can make a meaningful difference.",
    icon: HandHeart,
    color: "bg-orange-100 text-orange-700",
    organizer: "HelpingHands Community",
  },
  {
    id: 6,
    title: "Neighborhood Volunteer Meetup",
    category: "Community",
    date: "February 8, 2027",
    location: "Banani, Dhaka",
    description:
      "Meet local volunteers, exchange ideas, and plan meaningful community activities.",
    details:
      "Connect with people who care about social development. Share ideas, discover volunteering opportunities, and plan future community initiatives together.",
    icon: Users,
    color: "bg-purple-100 text-purple-700",
    organizer: "HelpingHands Community",
  },
];

type EventDetailsPageProps = {
  params: Promise<{ id: string }>;
};

export default async function EventDetailsPage({
  params,
}: EventDetailsPageProps) {
  const { id } = await params;

  const event = events.find((item) => item.id === Number(id));

  if (!event) {
    notFound();
  }

  const Icon = event.icon;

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

          <span className={`inline-flex rounded-full px-4 py-2 text-xs font-bold ${event.color}`}>
            {event.category}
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
          <div className="flex h-64 items-center justify-center rounded-3xl bg-[#E7EDE5] md:h-80">
            <div className="flex h-32 w-32 items-center justify-center rounded-3xl bg-white shadow-sm">
              <Icon size={64} className="text-[#174B38]" />
            </div>
          </div>

          <div className="mt-10">
            <h2 className="text-2xl font-extrabold text-[#174B38]">
              About This Event
            </h2>

            <p className="mt-5 text-base leading-8 text-[#6B756F]">
              {event.details}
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
                  {event.date}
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
                <p className="mt-1 font-semibold text-[#252B28]">
                  {event.organizer}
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
