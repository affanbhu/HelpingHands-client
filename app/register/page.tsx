"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useRef, useState, type ChangeEvent, type FormEvent } from "react";
import {
  ArrowRight,
  HandHeart,
  LockKeyhole,
  Mail,
  User,
  ImagePlus,
  UploadCloud,
  X,
  LoaderCircle,
} from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { showToast } from "@/lib/toast";

const API_URL =
  process.env.NEXT_PUBLIC_API_URL || "http://localhost:5001";

const MAX_FILE_SIZE = 5 * 1024 * 1024;

const ALLOWED_TYPES = ["image/jpeg", "image/png", "image/webp"];

export default function RegisterPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [uploadError, setUploadError] = useState("");
  const [isUploading, setIsUploading] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  async function handleImageChange(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];

    if (!file) return;

    setUploadError("");
    setError("");

    if (!ALLOWED_TYPES.includes(file.type)) {
      setUploadError("Please select a JPG, PNG, or WebP image.");
      event.target.value = "";
      return;
    }

    if (file.size > MAX_FILE_SIZE) {
      setUploadError("Your picture must be smaller than 5 MB.");
      event.target.value = "";
      return;
    }

    setIsUploading(true);

    try {
      const formData = new FormData();
      formData.append("image", file);

      const response = await fetch(
        `${API_URL}/api/uploads/profile-image`,
        {
          method: "POST",
          body: formData,
          credentials: "include",
        }
      );

      const result = await response.json();

      if (!response.ok || !result.success || !result.data?.imageUrl) {
        throw new Error(
          result.message || "Unable to upload your picture."
        );
      }

      setPhotoURL(result.data.imageUrl);
    } catch (uploadError) {
      setUploadError(
        uploadError instanceof Error
          ? uploadError.message
          : "Something went wrong while uploading your picture."
      );
    } finally {
      setIsUploading(false);

      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  function removePicture() {
    setPhotoURL("");
    setUploadError("");

    if (fileInputRef.current) {
      fileInputRef.current.value = "";
    }
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !password || !confirmPassword) {
      setError("Please fill in all required fields.");
      return;
    }

    if (isUploading) {
      setError("Please wait until your picture finishes uploading.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      setError(
        "Password must contain at least one uppercase and one lowercase letter."
      );
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setIsLoading(true);

    try {
      const { error: signUpError } = await authClient.signUp.email({
        name: name.trim(),
        email: email.trim(),
        password,
        ...(photoURL ? { image: photoURL } : {}),
      });

      if (signUpError) {
        setError(
          signUpError.message ||
            "Unable to create your account. Please try again."
        );
        return;
      }

      const { data: tokenData, error: tokenError } =
        await authClient.token();

      if (tokenError || !tokenData?.token) {
        showToast("Account created successfully. Please sign in.", "success");
        router.push("/login");
        return;
      }

      showToast("Account created successfully!", "success");
      router.push("/");
      router.refresh();
    } catch {
      setError(
        "Something went wrong while creating your account. Please try again."
      );
    } finally {
      setIsLoading(false);
    }
  }

  return (
    <main className="flex min-h-screen items-center justify-center bg-[#F8F7F0] px-5 py-12">
      <div className="grid w-full max-w-5xl overflow-hidden rounded-3xl bg-white shadow-xl md:grid-cols-2">
        <section className="flex flex-col justify-between bg-[#174B38] p-10 text-white md:p-12">
          <Link href="/" className="flex items-center gap-2 text-xl font-bold">
            <HandHeart size={30} />
            HelpingHands
          </Link>

          <div className="my-12">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#E9A23B]">
              Join Our Community
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight leading-tight md:text-5xl">
              Be the reason someone smiles today.
            </h1>
            <p className="mt-6 leading-7 text-white/75">
              Create your account and connect with people who believe that
              small acts of kindness can create meaningful change.
            </p>
          </div>

          <p className="text-sm text-white/60">
            Together, We Make a Difference.
          </p>
        </section>

        <section className="flex flex-col justify-center p-8 md:p-12">
          <div className="mb-7">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#252B28]">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-[#6B756F]">
              Join HelpingHands and start making a difference.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label
                htmlFor="name"
                className="mb-2 block text-sm font-semibold text-[#252B28]"
              >
                Full name
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38] focus-within:ring-2 focus-within:ring-[#E9A23B]/40">
                <User size={18} className="text-[#6B756F]" />
                <input
                  id="name"
                  type="text"
                  autoComplete="name"
                  required
                  placeholder="Your full name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#252B28]"
              >
                Email address
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38] focus-within:ring-2 focus-within:ring-[#E9A23B]/40">
                <Mail size={18} className="text-[#6B756F]" />
                <input
                  id="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label className="mb-3 block text-sm font-semibold text-[#252B28]">
                Profile picture{" "}
                <span className="font-normal text-[#8A938D]">(Optional)</span>
              </label>

              <div className="flex items-center gap-4 rounded-xl border border-[#E5E9E3] p-4">
                <div className="relative flex h-20 w-20 shrink-0 items-center justify-center overflow-hidden rounded-full border-2 border-[#E5E9E3] bg-[#F4F6F2]">
                  {photoURL ? (
                    <img
                      src={photoURL}
                      alt="Your uploaded profile picture"
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    <User size={32} className="text-[#A0AAA2]" />
                  )}

                  {isUploading && (
                    <div className="absolute inset-0 flex items-center justify-center bg-black/50 text-white">
                      <LoaderCircle size={25} className="animate-spin" />
                    </div>
                  )}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-sm font-semibold text-[#252B28]">
                    {photoURL ? "Picture uploaded" : "Add a profile picture"}
                  </p>
                  <p className="mt-1 text-xs text-[#6B756F]">
                    JPG, PNG or WebP · Maximum 5 MB
                  </p>

                  <div className="mt-3 flex flex-wrap items-center gap-2">
                    <input
                      ref={fileInputRef}
                      id="profilePicture"
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      onChange={handleImageChange}
                      disabled={isUploading || isLoading}
                      className="sr-only"
                    />

                    <label
                      htmlFor="profilePicture"
                      className={`inline-flex cursor-pointer items-center gap-2 rounded-lg bg-[#174B38] px-3 py-2 text-xs font-semibold text-white transition hover:bg-[#103A2B] ${
                        isUploading || isLoading
                          ? "pointer-events-none opacity-60"
                          : ""
                      }`}
                    >
                      {isUploading ? (
                        <LoaderCircle size={15} className="animate-spin" />
                      ) : (
                        <UploadCloud size={15} />
                      )}
                      {isUploading
                        ? "Uploading..."
                        : photoURL
                          ? "Change picture"
                          : "Choose picture"}
                    </label>

                    {photoURL && !isUploading && (
                      <button
                        type="button"
                        onClick={removePicture}
                        disabled={isLoading}
                        className="inline-flex items-center gap-1 rounded-lg px-2 py-2 text-xs font-semibold text-red-600 transition hover:bg-red-50 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
                      >
                        <X size={14} />
                        Remove
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {uploadError && (
                <p role="alert" className="mt-2 text-xs text-red-600">
                  {uploadError}
                </p>
              )}
            </div>

            <div>
              <label
                htmlFor="password"
                className="mb-2 block text-sm font-semibold text-[#252B28]"
              >
                Password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38] focus-within:ring-2 focus-within:ring-[#E9A23B]/40">
                <LockKeyhole size={18} className="text-[#6B756F]" />
                <input
                  id="password"
                  type="password"
                  autoComplete="new-password"
                  required
                  minLength={6}
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="confirmPassword"
                className="mb-2 block text-sm font-semibold text-[#252B28]"
              >
                Confirm password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38] focus-within:ring-2 focus-within:ring-[#E9A23B]/40">
                <LockKeyhole size={18} className="text-[#6B756F]" />
                <input
                  id="confirmPassword"
                  type="password"
                  autoComplete="new-password"
                  required
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            {error && (
              <p
                role="alert"
                aria-live="polite"
                className="rounded-lg bg-red-50 p-3 text-sm text-red-700"
              >
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading || isUploading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B38] py-3.5 font-semibold text-white transition hover:bg-[#103A2B] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              {isLoading ? "Creating account..." : "Create Account"}
              {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#6B756F]">
            Already have an account?{" "}
            <Link
              href="/login"
              className="font-semibold text-[#174B38] hover:underline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              Sign in
            </Link>
          </p>

          <Link
            href="/"
            className="mt-4 text-center text-sm text-[#6B756F] transition hover:text-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
          >
            ← Back to homepage
          </Link>
        </section>
      </div>
    </main>
  );
}
