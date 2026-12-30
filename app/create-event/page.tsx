"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useEffect, useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import {
  ArrowLeft,
  CalendarDays,
  HandHeart,
  Image,
  MapPin,
} from "lucide-react";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

const eventTypes = [
  "Food Distribution",
  "Tree Plantation",
  "Community Cleanup",
  "Blood Donation",
  "Clothing Drive",
  "Education Support",
  "Other",
];

interface ApiResponse {
  success: boolean;
  message?: string;
  data?: {
    eventId?: string;
  };
}

export default function CreateEventPage() {
  const router = useRouter();

  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventType, setEventType] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [today, setToday] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);

    const year = tomorrow.getFullYear();
    const month = String(tomorrow.getMonth() + 1).padStart(2, "0");
    const day = String(tomorrow.getDate()).padStart(2, "0");

    setToday(`${year}-${month}-${day}`);
  }, []);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");
    setSuccess("");

    if (
      !title.trim() ||
      !description.trim() ||
      !eventType ||
      !thumbnailUrl.trim() ||
      !location.trim() ||
      !eventDate
    ) {
      setError("Please complete all fields before creating your event.");
      return;
    }

    if (eventDate < today) {
      setError("Please select a future event date.");
      return;
    }

    try {
      const imageURL = new URL(thumbnailUrl);

      if (!["http:", "https:"].includes(imageURL.protocol)) {
        setError("Please provide an HTTP or HTTPS image URL.");
        return;
      }
    } catch {
      setError("Please enter a valid thumbnail image URL.");
      return;
    }

    setIsSubmitting(true);

    try {
      const { data: tokenData, error: tokenError } =
        await authClient.token();

      if (tokenError || !tokenData?.token) {
        setError("Your session could not be verified. Please log in again.");
        return;
      }

      const response = await fetch(`${API_URL}/api/events`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${tokenData.token}`,
        },
        body: JSON.stringify({
          title: title.trim(),
          description: description.trim(),
          eventType,
          thumbnailUrl: thumbnailUrl.trim(),
          location: location.trim(),
          eventDate,
        }),
      });

      const result = (await response.json()) as ApiResponse;

      if (!response.ok || !result.success) {
        setError(result.message || "Failed to create your event.");
        return;
      }

      if (!result.data?.eventId) {
        setError("The event was created, but its ID was not returned.");
        return;
      }

      setSuccess(
        "Event created successfully! Redirecting to Upcoming Events..."
      );

      window.setTimeout(() => {
        router.push("/upcoming-events");
      }, 1500);
    } catch (error) {
      console.error("Create event error:", error);
      setError(
        "Unable to connect to the server. Please check your connection and try again."
      );
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-[#F8F7F0] px-5 py-12">
        <div className="mx-auto max-w-3xl">
          <Link
            href="/"
            className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#174B38] transition hover:text-[#103A2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A23B]"
          >
            <ArrowLeft size={17} /> Back to Home
          </Link>

          <div className="mb-8">
            <div className="mb-4 flex items-center gap-3 text-[#174B38]">
              <HandHeart size={32} />
              <span className="text-xl font-bold">HelpingHands</span>
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-[0.18em] text-[#E9A23B]">
              Make a Difference
            </p>

            <h1 className="text-3xl font-extrabold tracking-tight text-[#252B28] md:text-4xl">
              Create a Volunteer Event
            </h1>

            <p className="mt-3 leading-7 text-[#6B756F]">
              Bring people together around a meaningful cause. Share your
              event details and invite your community to participate.
            </p>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 rounded-3xl border border-[#E5E9E3] bg-white p-6 shadow-sm md:p-9"
          >
            <div>
              <label
                htmlFor="title"
                className="mb-2 block text-sm font-semibold text-[#252B28]"
              >
                Event title
              </label>
              <input
                id="title"
                type="text"
                maxLength={120}
                required
                placeholder="e.g. Community Food Distribution"
                value={title}
                onChange={(event) => setTitle(event.target.value)}
                className="w-full rounded-xl border border-[#E5E9E3] px-4 py-3 outline-none transition focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              />
            </div>

            <div>
              <label
                htmlFor="description"
                className="mb-2 block text-sm font-semibold text-[#252B28]"
              >
                Event description
              </label>
              <textarea
                id="description"
                rows={5}
                maxLength={5000}
                required
                placeholder="Describe the purpose of your event and how volunteers can help..."
                value={description}
                onChange={(event) => setDescription(event.target.value)}
                className="w-full resize-y rounded-xl border border-[#E5E9E3] px-4 py-3 outline-none transition focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              />
            </div>

            <div>
              <label
                htmlFor="eventType"
                className="mb-2 block text-sm font-semibold text-[#252B28]"
              >
                Event category
              </label>
              <select
                id="eventType"
                required
                value={eventType}
                onChange={(event) => setEventType(event.target.value)}
                className="w-full rounded-xl border border-[#E5E9E3] bg-white px-4 py-3 outline-none focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              >
                <option value="">Choose an event category</option>
                {eventTypes.map((type) => (
                  <option key={type} value={type}>
                    {type}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="thumbnailUrl"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#252B28]"
              >
                <Image size={16} /> Thumbnail image URL
              </label>
              <input
                id="thumbnailUrl"
                type="url"
                required
                maxLength={2048}
                placeholder="https://example.com/event-image.jpg"
                value={thumbnailUrl}
                onChange={(event) => setThumbnailUrl(event.target.value)}
                className="w-full rounded-xl border border-[#E5E9E3] px-4 py-3 outline-none transition focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              />
            </div>

            <div>
              <label
                htmlFor="location"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#252B28]"
              >
                <MapPin size={16} /> Event location
              </label>
              <input
                id="location"
                type="text"
                required
                maxLength={250}
                placeholder="e.g. Bashundhara, Dhaka"
                value={location}
                onChange={(event) => setLocation(event.target.value)}
                className="w-full rounded-xl border border-[#E5E9E3] px-4 py-3 outline-none transition focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              />
            </div>

            <div>
              <label
                htmlFor="eventDate"
                className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#252B28]"
              >
                <CalendarDays size={16} /> Event date
              </label>
              <input
                id="eventDate"
                type="date"
                min={today}
                required
                value={eventDate}
                onChange={(event) => setEventDate(event.target.value)}
                className="w-full rounded-xl border border-[#E5E9E3] bg-white px-4 py-3 outline-none transition focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
              />
            </div>

            {success && (
              <p
                role="status"
                className="rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800"
              >
                {success}
              </p>
            )}

            {error && (
              <p
                role="alert"
                className="rounded-xl bg-red-50 p-4 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSubmitting || !today || Boolean(success)}
              className="w-full rounded-xl bg-[#174B38] px-6 py-4 font-semibold text-white transition hover:bg-[#103A2B] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              {isSubmitting ? "Creating Event..." : "Create Event"}
            </button>
          </form>
        </div>
      </main>
    </ProtectedRoute>
  );
}
