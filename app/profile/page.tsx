"use client";

import { useEffect, useRef, useState, type ChangeEvent, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Camera, Loader2, Save, UserCircle } from "lucide-react";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";
import { showToast } from "@/lib/toast";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";
const MAX_FILE_SIZE = 5 * 1024 * 1024;
const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function ProfilePage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { data: session, isPending } = authClient.useSession();

  const [name, setName] = useState("");
  const [image, setImage] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    if (session?.user) {
      setName(session.user.name || "");
      setImage(session.user.image || "");
    }
  }, [session]);

  useEffect(() => {
    if (!isPending && !session) {
      router.replace("/login");
    }
  }, [isPending, session, router]);

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setError("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setError("Please select a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setError("Your picture must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(`${API_URL}/api/uploads/profile-image`, {
        method: "POST",
        body: formData,
        credentials: "include",
      });

      const result = await response.json();

      if (!response.ok || !result.success || !result.data?.imageUrl) {
        throw new Error(result.message || "Unable to upload your picture.");
      }

      setImage(result.data.imageUrl);
    } catch (uploadError) {
      setError(
        uploadError instanceof Error
          ? uploadError.message
          : "Unable to upload your picture."
      );
    } finally {
      setIsUploading(false);
      event.target.value = "";
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!name.trim()) {
      setError("Please enter your name.");
      return;
    }

    if (name.trim().length > 100) {
      setError("Your name cannot exceed 100 characters.");
      return;
    }

    if (isUploading) {
      setError("Please wait until your picture finishes uploading.");
      return;
    }

    setIsSaving(true);

    try {
      const { error: updateError } = await authClient.updateUser({
        name: name.trim(),
        image: image || "",
      });

      if (updateError) {
        throw new Error(updateError.message || "Unable to update your profile.");
      }

      showToast("Profile updated successfully!", "success");
    } catch (updateError) {
      setError(
        updateError instanceof Error
          ? updateError.message
          : "Unable to update your profile."
      );
    } finally {
      setIsSaving(false);
    }
  }

  if (isPending || !session) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F7F0]">
        <Loader2 className="animate-spin text-[#174B38]" size={32} />
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F7F0] px-5 py-16">
      <div className="mx-auto max-w-2xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 font-medium text-[#174B38] hover:underline"
        >
          <ArrowLeft size={18} /> Back to Home
        </Link>

        <section className="rounded-3xl border border-[#E5E9E3] bg-white p-6 shadow-sm sm:p-10">
          <div className="mb-8">
            <p className="text-sm font-semibold uppercase tracking-widest text-[#E9A23B]">
              Account settings
            </p>
            <h1 className="mt-2 text-3xl font-extrabold text-[#174B38]">
              My Profile
            </h1>
            <p className="mt-2 text-[#6B756F]">
              Manage your personal information and profile picture.
            </p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-8 flex flex-col items-center">
              <div className="relative">
                {image ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img
                    src={image}
                    alt="Your profile"
                    className="h-32 w-32 rounded-full border-4 border-[#E7EDE5] object-cover"
                  />
                ) : (
                  <div className="flex h-32 w-32 items-center justify-center rounded-full bg-[#E7EDE5] text-[#174B38]">
                    <UserCircle size={76} />
                  </div>
                )}

                <button
                  type="button"
                  onClick={() => fileInputRef.current?.click()}
                  disabled={isUploading}
                  aria-label="Change profile picture"
                  className="absolute bottom-0 right-0 rounded-full bg-[#174B38] p-3 text-white shadow-md hover:bg-[#103A2B] disabled:opacity-60"
                >
                  {isUploading ? (
                    <Loader2 size={18} className="animate-spin" />
                  ) : (
                    <Camera size={18} />
                  )}
                </button>
              </div>

              <p className="mt-3 text-sm text-[#6B756F]">
                JPG, PNG or WebP · Maximum 5 MB
              </p>

              <input
                ref={fileInputRef}
                type="file"
                accept="image/jpeg,image/png,image/webp"
                onChange={handleImageChange}
                className="hidden"
              />
            </div>

            <div className="space-y-5">
              <div>
                <label htmlFor="profile-name" className="mb-2 block text-sm font-semibold text-[#252B28]">
                  Full Name
                </label>
                <input
                  id="profile-name"
                  type="text"
                  required
                  maxLength={100}
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full rounded-xl border border-[#DCE5DC] bg-white px-4 py-3 text-[#252B28] outline-none focus:border-[#174B38] focus:ring-2 focus:ring-[#174B38]/10"
                />
              </div>

              <div>
                <label htmlFor="profile-email" className="mb-2 block text-sm font-semibold text-[#252B28]">
                  Email Address
                </label>
                <input
                  id="profile-email"
                  type="email"
                  value={session.user.email}
                  disabled
                  className="w-full cursor-not-allowed rounded-xl border border-[#DCE5DC] bg-[#F3F5F1] px-4 py-3 text-[#6B756F]"
                />
                <p className="mt-2 text-xs text-[#6B756F]">
                  Your email address cannot be changed here.
                </p>
              </div>
            </div>

            {error && (
              <p role="alert" className="mt-5 rounded-xl bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isSaving || isUploading}
              className="mt-8 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B38] px-6 py-3 font-semibold text-white transition hover:bg-[#103A2B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSaving ? (
                <Loader2 size={18} className="animate-spin" />
              ) : (
                <Save size={18} />
              )}
              {isSaving ? "Saving..." : "Save Changes"}
            </button>
          </form>
        </section>
      </div>
    </main>
  );
}
