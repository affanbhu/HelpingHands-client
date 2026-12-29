"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, CheckCircle2, Loader2 } from "lucide-react";
import { authClient } from "@/lib/auth-client";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

export default function JoinEventButton({ eventId }: { eventId: string }) {
  const router = useRouter();
  const { data: session, isPending } = authClient.useSession();
  const [isJoining, setIsJoining] = useState(false);
  const [joined, setJoined] = useState(false);
  const [error, setError] = useState("");

  async function handleJoin() {
    setError("");

    if (!session) {
      router.push(`/login?callbackURL=${encodeURIComponent(`/upcoming-events/${eventId}`)}`);
      return;
    }

    setIsJoining(true);

    try {
      const { data: tokenData, error: tokenError } = await authClient.token();

      if (tokenError || !tokenData?.token) {
        setError("Your session could not be verified. Please sign in again.");
        return;
      }

      const response = await fetch(`${API_URL}/api/events/${eventId}/join`, {
        method: "POST",
        headers: {
          Authorization: `Bearer ${tokenData.token}`,
        },
      });

      const result = await response.json();

      if (response.status === 409) {
        setJoined(true);
        setError("You have already joined this event.");
        return;
      }

      if (!response.ok) {
        throw new Error(result.message || "Unable to join this event.");
      }

      setJoined(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setIsJoining(false);
    }
  }

  return (
    <div>
      <button
        type="button"
        onClick={handleJoin}
        disabled={isPending || isJoining || joined}
        className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B38] px-5 py-4 text-sm font-bold text-white transition hover:bg-[#103A2B] disabled:cursor-not-allowed disabled:opacity-60"
      >
        {isPending || isJoining ? (
          <>
            <Loader2 size={18} className="animate-spin" />
            {isJoining ? "Joining..." : "Checking session..."}
          </>
        ) : joined ? (
          <>
            <CheckCircle2 size={18} />
            Already Joined
          </>
        ) : (
          <>
            Join This Event
            <ArrowRight size={18} />
          </>
        )}
      </button>

      {error && (
        <p role="status" className="mt-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {joined && !error && (
        <p role="status" className="mt-3 text-sm text-green-700">
          You successfully joined this event!
        </p>
      )}
    </div>
  );
}
