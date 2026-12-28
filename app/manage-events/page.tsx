import ProtectedRoute from "@/components/auth/ProtectedRoute";
import Link from "next/link";
import { ArrowLeft, CalendarDays, HandHeart, PlusCircle } from "lucide-react";

export default function ManageEventsPage() {
  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-[#F8F7F0] px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#174B38] hover:text-[#103A2B]"
        >
          <ArrowLeft size={17} />
          Back to Home
        </Link>

        <div className="mb-10 flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <div>
            <div className="mb-4 flex items-center gap-2 text-[#174B38]">
              <HandHeart size={28} />
              <span className="text-lg font-bold">HelpingHands</span>
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#E9A23B]">
              Organizer Dashboard
            </p>

            <h1 className="text-3xl font-bold text-[#252B28] md:text-4xl">
              Manage Your Events
            </h1>

            <p className="mt-3 max-w-xl leading-7 text-[#6B756F]">
              Keep track of the volunteer events you organize and make sure
              every detail is ready for your community.
            </p>
          </div>

          <Link
            href="/create-event"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B38] px-5 py-3 font-semibold text-white transition hover:bg-[#103A2B]"
          >
            <PlusCircle size={19} />
            Create New Event
          </Link>
        </div>

        <section className="rounded-3xl border border-[#E5E9E3] bg-white px-6 py-16 text-center shadow-sm md:px-12">
          <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#E7EDE5] text-[#174B38]">
            <CalendarDays size={36} />
          </div>

          <h2 className="text-2xl font-bold text-[#252B28]">
            Your events will appear here
          </h2>

          <p className="mx-auto mt-3 max-w-md leading-7 text-[#6B756F]">
            You haven't created any events yet. Start organizing a community
            activity and invite others to make a difference together.
          </p>

          <Link
            href="/create-event"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#174B38] px-6 py-3 font-semibold text-white transition hover:bg-[#103A2B]"
          >
            Create Your First Event
            <PlusCircle size={18} />
          </Link>
        </section>
      </div>
      </main>
    </ProtectedRoute>
  );
}
