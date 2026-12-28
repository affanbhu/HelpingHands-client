import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Link from "next/link";
import { HeartHandshake } from "lucide-react";

export default function JoinedEventsPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-[#F8F7F0] px-5 py-16">
      <div className="mx-auto max-w-6xl">
        <div className="mb-10">
          <p className="mb-3 text-sm font-semibold uppercase tracking-widest text-[#E9A23B]">
            Your volunteering journey
          </p>

          <h1 className="text-3xl font-bold text-[#174B38] md:text-4xl">
            Joined Events
          </h1>

          <p className="mt-3 max-w-2xl text-[#6B756F]">
            Keep track of the community events you've joined and the
            difference you're helping to make.
          </p>
        </div>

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
            className="mt-7 inline-flex items-center justify-center rounded-lg bg-[#174B38] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#103A2B]"
          >
            Explore Upcoming Events
          </Link>
        </section>
      </div>
      </main>
    </ProtectedRoute>
  );
}
