"use client";

import ProtectedRoute from "@/components/auth/ProtectedRoute";
import { authClient } from "@/lib/auth-client";
import Link from "next/link";
import { useCallback, useEffect, useState, type FormEvent } from "react";
import {
  ArrowLeft,
  CalendarDays,
  HandHeart,
  MapPin,
  PlusCircle,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  Loader2,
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
}

interface EventForm {
  title: string;
  description: string;
  eventType: string;
  thumbnailUrl: string;
  location: string;
  eventDate: string;
}

interface EventsResponse {
  success: boolean;
  message?: string;
  data?: Event[];
}

const emptyForm: EventForm = {
  title: "",
  description: "",
  eventType: "",
  thumbnailUrl: "",
  location: "",
  eventDate: "",
};

function ManageEventsContent() {
  const [events, setEvents] = useState<Event[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [notice, setNotice] = useState("");
  const [editingEvent, setEditingEvent] = useState<Event | null>(null);
  const [form, setForm] = useState<EventForm>(emptyForm);
  const [isSaving, setIsSaving] = useState(false);
  const [deletingId, setDeletingId] = useState("");
  const [actionError, setActionError] = useState("");

  const getToken = async () => {
    const { data, error: tokenError } = await authClient.token();

    if (tokenError || !data?.token) {
      throw new Error("Your session could not be verified. Please sign in again.");
    }

    return data.token;
  };

  const loadEvents = useCallback(async () => {
    setIsLoading(true);
    setError("");

    try {
      const token = await getToken();
      const response = await fetch(`${API_URL}/api/events/mine`, {
        headers: { Authorization: `Bearer ${token}` },
        cache: "no-store",
      });

      const result = (await response.json()) as EventsResponse;

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to retrieve your events.");
      }

      setEvents(result.data || []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Unable to load your events.");
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadEvents();
  }, [loadEvents]);

  function startEditing(event: Event) {
    setEditingEvent(event);
    setActionError("");
    setNotice("");

    const date = new Date(event.eventDate);
    const localDate = new Date(
      date.getTime() - date.getTimezoneOffset() * 60000
    ).toISOString().slice(0, 16);

    setForm({
      title: event.title,
      description: event.description,
      eventType: event.eventType,
      thumbnailUrl: event.thumbnailUrl,
      location: event.location,
      eventDate: localDate,
    });
  }

  async function handleUpdate(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!editingEvent || isSaving) return;

    setActionError("");
    setNotice("");

    if (
      !form.title.trim() ||
      !form.description.trim() ||
      !form.eventType.trim() ||
      !form.thumbnailUrl.trim() ||
      !form.location.trim() ||
      !form.eventDate
    ) {
      setActionError("Please complete all event fields.");
      return;
    }

    try {
      const imageUrl = new URL(form.thumbnailUrl);

      if (!["http:", "https:"].includes(imageUrl.protocol)) {
        setActionError("Please enter a valid HTTP or HTTPS image URL.");
        return;
      }
    } catch {
      setActionError("Please enter a valid image URL.");
      return;
    }

    if (new Date(form.eventDate).getTime() <= Date.now()) {
      setActionError("The event date must be in the future.");
      return;
    }

    setIsSaving(true);

    try {
      const token = await getToken();
      const response = await fetch(
        `${API_URL}/api/events/${editingEvent._id}`,
        {
          method: "PATCH",
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            ...form,
            title: form.title.trim(),
            description: form.description.trim(),
            eventType: form.eventType.trim(),
            thumbnailUrl: form.thumbnailUrl.trim(),
            location: form.location.trim(),
            eventDate: new Date(form.eventDate).toISOString(),
          }),
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to update this event.");
      }

      setEditingEvent(null);
      setForm(emptyForm);
      setNotice("Your event was updated successfully.");
      await loadEvents();
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Update failed.");
    } finally {
      setIsSaving(false);
    }
  }

  async function handleDelete(event: Event) {
    if (deletingId) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete "${event.title}"? This action cannot be undone.`
    );

    if (!confirmed) return;

    setDeletingId(event._id);
    setActionError("");
    setNotice("");

    try {
      const token = await getToken();
      const response = await fetch(`${API_URL}/api/events/${event._id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });

      const result = await response.json();

      if (!response.ok || !result.success) {
        throw new Error(result.message || "Unable to delete this event.");
      }

      setEvents((current) => current.filter((item) => item._id !== event._id));
      setNotice("Event deleted successfully.");

      if (editingEvent?._id === event._id) {
        setEditingEvent(null);
      }
    } catch (err) {
      setActionError(err instanceof Error ? err.message : "Delete failed.");
    } finally {
      setDeletingId("");
    }
  }

  return (
    <main className="min-h-screen bg-[#F8F7F0] px-5 py-12">
      <div className="mx-auto max-w-6xl">
        <Link
          href="/"
          className="mb-10 inline-flex items-center gap-2 text-sm font-semibold text-[#174B38] transition hover:text-[#103A2B] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E9A23B]"
        >
          <ArrowLeft size={17} /> Back to Home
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

            <h1 className="text-3xl font-extrabold tracking-tight text-[#252B28] md:text-4xl">
              Manage Your Events
            </h1>

            <p className="mt-3 max-w-xl leading-7 text-[#6B756F]">
              Update your event information, remove events you no longer
              organize, and keep your community informed.
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => void loadEvents()}
              disabled={isLoading}
              className="inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE5DC] bg-white px-4 py-3 font-semibold text-[#174B38] transition hover:bg-[#F0F4EF] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              <RefreshCw size={18} /> Refresh
            </button>

            <Link
              href="/create-event"
              className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B38] px-5 py-3 font-semibold text-white transition hover:bg-[#103A2B]"
            >
              <PlusCircle size={19} /> Create New Event
            </Link>
          </div>
        </div>

        {notice && (
          <p role="status" className="mb-5 rounded-xl border border-green-200 bg-green-50 p-4 text-sm font-medium text-green-800">
            {notice}
          </p>
        )}

        {actionError && (
          <p role="alert" className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
            {actionError}
          </p>
        )}

        {editingEvent && (
          <section className="mb-10 rounded-2xl border border-[#DCE5DC] bg-white p-6 shadow-sm md:p-8">
            <div className="mb-6 flex items-center justify-between gap-3">
              <div>
                <p className="text-sm font-semibold uppercase tracking-wider text-[#E9A23B]">
                  Event editor
                </p>
                <h2 className="mt-1 text-2xl font-bold text-[#174B38]">
                  Edit Event
                </h2>
              </div>

              <button
                type="button"
                onClick={() => {
                  setEditingEvent(null);
                  setActionError("");
                }}
                disabled={isSaving}
                aria-label="Close edit form"
                className="rounded-lg p-2 text-[#6B756F] hover:bg-[#F0F4EF]"
              >
                <X size={22} />
              </button>
            </div>

            <form onSubmit={handleUpdate} className="grid gap-5 md:grid-cols-2">
              <label className="text-sm font-semibold text-[#252B28]">
                Event title
                <input
                  required
                  maxLength={120}
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#DCE5DC] px-4 py-3 font-normal outline-none focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                />
              </label>

              <label className="text-sm font-semibold text-[#252B28]">
                Event type
                <input
                  required
                  maxLength={60}
                  value={form.eventType}
                  onChange={(e) => setForm({ ...form, eventType: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#DCE5DC] px-4 py-3 font-normal outline-none focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                />
              </label>

              <label className="text-sm font-semibold text-[#252B28] md:col-span-2">
                Description
                <textarea
                  required
                  rows={4}
                  maxLength={3000}
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#DCE5DC] px-4 py-3 font-normal outline-none focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                />
              </label>

              <label className="text-sm font-semibold text-[#252B28]">
                Thumbnail image URL
                <input
                  required
                  type="url"
                  value={form.thumbnailUrl}
                  onChange={(e) => setForm({ ...form, thumbnailUrl: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#DCE5DC] px-4 py-3 font-normal outline-none focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                />
              </label>

              <label className="text-sm font-semibold text-[#252B28]">
                Location
                <input
                  required
                  maxLength={200}
                  value={form.location}
                  onChange={(e) => setForm({ ...form, location: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#DCE5DC] px-4 py-3 font-normal outline-none focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                />
              </label>

              <label className="text-sm font-semibold text-[#252B28] md:col-span-2">
                Event date and time
                <input
                  required
                  type="datetime-local"
                  value={form.eventDate}
                  onChange={(e) => setForm({ ...form, eventDate: e.target.value })}
                  className="mt-2 w-full rounded-xl border border-[#DCE5DC] px-4 py-3 font-normal outline-none focus:border-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                />
              </label>

              <div className="flex flex-wrap gap-3 md:col-span-2">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#174B38] px-6 py-3 font-semibold text-white hover:bg-[#103A2B] disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                >
                  {isSaving && <Loader2 size={17} className="animate-spin" />}
                  {isSaving ? "Saving..." : "Save Changes"}
                </button>

                <button
                  type="button"
                  disabled={isSaving}
                  onClick={() => {
                    setEditingEvent(null);
                    setActionError("");
                  }}
                  className="rounded-xl border border-[#DCE5DC] px-6 py-3 font-semibold text-[#174B38] hover:bg-[#F0F4EF]"
                >
                  Cancel
                </button>
              </div>
            </form>
          </section>
        )}

        {isLoading ? (
          <section aria-label="Loading your events" aria-busy="true">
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
          <section className="rounded-3xl border border-red-100 bg-white px-6 py-12 text-center shadow-sm">
            <p role="alert" className="text-red-700">{error}</p>
            <button
              type="button"
              onClick={() => void loadEvents()}
              className="mt-5 rounded-xl bg-[#174B38] px-6 py-3 font-semibold text-white hover:bg-[#103A2B]"
            >
              Try Again
            </button>
          </section>
        ) : events.length === 0 ? (
          <section className="rounded-3xl border border-[#E5E9E3] bg-white px-6 py-16 text-center shadow-sm md:px-12">
            <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-[#E7EDE5] text-[#174B38]">
              <CalendarDays size={36} />
            </div>
            <h2 className="text-2xl font-bold text-[#252B28]">Your events will appear here</h2>
            <p className="mx-auto mt-3 max-w-md leading-7 text-[#6B756F]">
              You haven't created any events yet. Start organizing a community activity and invite others to make a difference.
            </p>
            <Link
              href="/create-event"
              className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#174B38] px-6 py-3 font-semibold text-white hover:bg-[#103A2B]"
            >
              Create Your First Event <PlusCircle size={18} />
            </Link>
          </section>
        ) : (
          <>
            <p className="mb-5 text-sm font-medium text-[#6B756F]">
              You have {events.length} {events.length === 1 ? "event" : "events"}.
            </p>

            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {events.map((event) => (
                <article key={event._id} className="overflow-hidden rounded-2xl border border-[#E5E9E3] bg-white shadow-sm">
                  <div className="h-48 bg-[#E7EDE5]">
                    {event.thumbnailUrl ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img src={event.thumbnailUrl} alt={event.title} className="h-full w-full object-cover" />
                    ) : (
                      <div className="flex h-full items-center justify-center text-[#174B38]">
                        <HandHeart size={42} />
                      </div>
                    )}
                  </div>

                  <div className="p-5">
                    <span className="rounded-full bg-[#E7EDE5] px-3 py-1 text-xs font-semibold text-[#174B38]">
                      {event.eventType}
                    </span>

                    <h2 className="mt-4 text-xl font-bold text-[#252B28]">{event.title}</h2>
                    <p className="mt-2 line-clamp-3 text-sm leading-6 text-[#6B756F]">{event.description}</p>

                    <div className="mt-4 space-y-2 text-sm text-[#6B756F]">
                      <p className="flex items-center gap-2">
                        <CalendarDays size={16} />
                        {new Date(event.eventDate).toLocaleString()}
                      </p>
                      <p className="flex items-center gap-2">
                        <MapPin size={16} /> {event.location}
                      </p>
                    </div>

                    <Link
                      href={`/upcoming-events/${event._id}`}
                      className="mt-5 inline-flex w-full items-center justify-center rounded-xl border border-[#174B38] px-4 py-3 text-sm font-semibold text-[#174B38] hover:bg-[#E7EDE5]"
                    >
                      View Event
                    </Link>

                    <div className="mt-3 grid grid-cols-2 gap-3">
                      <button
                        type="button"
                        onClick={() => startEditing(event)}
                        disabled={Boolean(deletingId)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl bg-[#E7EDE5] px-3 py-3 text-sm font-semibold text-[#174B38] hover:bg-[#DCE6DC] disabled:opacity-50"
                      >
                        <Pencil size={16} /> Edit
                      </button>

                      <button
                        type="button"
                        onClick={() => void handleDelete(event)}
                        disabled={Boolean(deletingId)}
                        className="inline-flex items-center justify-center gap-2 rounded-xl border border-red-200 px-3 py-3 text-sm font-semibold text-red-700 hover:bg-red-50 disabled:opacity-50"
                      >
                        {deletingId === event._id ? (
                          <Loader2 size={16} className="animate-spin" />
                        ) : (
                          <Trash2 size={16} />
                        )}
                        {deletingId === event._id ? "Deleting..." : "Delete"}
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </>
        )}
      </div>
    </main>
  );
}

export default function ManageEventsPage() {
  return (
    <ProtectedRoute>
      <ManageEventsContent />
    </ProtectedRoute>
  );
}
