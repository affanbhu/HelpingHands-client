"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, CalendarDays, HandHeart, Image, MapPin } from "lucide-react";

const eventTypes = [
  "Food Distribution",
  "Tree Plantation",
  "Community Cleanup",
  "Blood Donation",
  "Clothing Drive",
  "Education Support",
  "Other",
];

export default function CreateEventPage() {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [eventType, setEventType] = useState("");
  const [thumbnailUrl, setThumbnailUrl] = useState("");
  const [location, setLocation] = useState("");
  const [eventDate, setEventDate] = useState("");
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [today, setToday] = useState("");

  useEffect(() => {
    const localDate = new Date();
    const year = localDate.getFullYear();
    const month = String(localDate.getMonth() + 1).padStart(2, "0");
    const day = String(localDate.getDate()).padStart(2, "0");

    setToday(`${year}-${month}-${day}`);
  }, []);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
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

    if (new Date(eventDate) <= new Date(today)) {
      setError("Please select a future event date.");
      return;
    }

    try {
      new URL(thumbnailUrl);
    } catch {
      setError("Please enter a valid thumbnail image URL.");
      return;
    }

    setSuccess("Form validated! Event creation will be connected to the backend next.");
  }

  return (
    <ProtectedRoute>
      <main className="min-h-screen bg-[#F8F7F0] px-5 py-12">
      <div className="mx-auto max-w-3xl">
        <Link href="/" className="mb-8 inline-flex items-center gap-2 text-sm font-semibold text-[#174B38] hover:text-[#103A2B]">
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
          <h1 className="text-3xl font-bold text-[#252B28] md:text-4xl">
            Create a Volunteer Event
          </h1>
          <p className="mt-3 leading-7 text-[#6B756F]">
            Bring people together around a meaningful cause. Share your event
            details and invite your community to participate.
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-6 rounded-3xl border border-[#E5E9E3] bg-white p-6 shadow-sm md:p-9">
          <div>
            <label htmlFor="title" className="mb-2 block text-sm font-semibold text-[#252B28]">
              Event title
            </label>
            <input
              id="title"
              type="text"
              placeholder="e.g. Community Food Distribution"
              value={title}
              onChange={(event) => setTitle(event.target.value)}
              className="w-full rounded-xl border border-[#E5E9E3] px-4 py-3 outline-none transition focus:border-[#174B38]"
            />
          </div>

          <div>
            <label htmlFor="description" className="mb-2 block text-sm font-semibold text-[#252B28]">
              Event description
            </label>
            <textarea
              id="description"
              rows={5}
              placeholder="Describe the purpose of your event and how volunteers can help..."
              value={description}
              onChange={(event) => setDescription(event.target.value)}
              className="w-full resize-y rounded-xl border border-[#E5E9E3] px-4 py-3 outline-none transition focus:border-[#174B38]"
            />
          </div>

          <div>
            <label htmlFor="eventType" className="mb-2 block text-sm font-semibold text-[#252B28]">
              Event category
            </label>
            <select
              id="eventType"
              value={eventType}
              onChange={(event) => setEventType(event.target.value)}
              className="w-full rounded-xl border border-[#E5E9E3] bg-white px-4 py-3 outline-none focus:border-[#174B38]"
            >
              <option value="">Choose an event category</option>
              {eventTypes.map((type) => (
                <option key={type} value={type}>{type}</option>
              ))}
            </select>
          </div>

          <div>
            <label htmlFor="thumbnailUrl" className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#252B28]">
              <Image size={16} /> Thumbnail image URL
            </label>
            <input
              id="thumbnailUrl"
              type="url"
              placeholder="https://example.com/event-image.jpg"
              value={thumbnailUrl}
              onChange={(event) => setThumbnailUrl(event.target.value)}
              className="w-full rounded-xl border border-[#E5E9E3] px-4 py-3 outline-none transition focus:border-[#174B38]"
            />
          </div>

          <div>
            <label htmlFor="location" className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#252B28]">
              <MapPin size={16} /> Event location
            </label>
            <input
              id="location"
              type="text"
              placeholder="e.g. Bashundhara, Dhaka"
              value={location}
              onChange={(event) => setLocation(event.target.value)}
              className="w-full rounded-xl border border-[#E5E9E3] px-4 py-3 outline-none transition focus:border-[#174B38]"
            />
          </div>

          <div>
            <label htmlFor="eventDate" className="mb-2 flex items-center gap-2 text-sm font-semibold text-[#252B28]">
              <CalendarDays size={16} /> Event date
            </label>
            <input
              id="eventDate"
              type="date"
              min={today}
              value={eventDate}
              onChange={(event) => setEventDate(event.target.value)}
              className="w-full rounded-xl border border-[#E5E9E3] bg-white px-4 py-3 outline-none transition focus:border-[#174B38]"
            />
          </div>

          {error && (
            <p role="alert" className="rounded-xl bg-red-50 p-4 text-sm text-red-700">
              {error}
            </p>
          )}

          {success && (
            <p role="status" className="rounded-xl bg-green-50 p-4 text-sm text-green-800">
              {success}
            </p>
          )}

          <button
            type="submit"
            className="w-full rounded-xl bg-[#174B38] px-6 py-4 font-semibold text-white transition hover:bg-[#103A2B]"
          >
            Create Event
          </button>
        </form>
      </div>
      </main>
    </ProtectedRoute>
  );
}
