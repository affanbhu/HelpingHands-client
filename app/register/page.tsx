"use client";

import Link from "next/link";
import { useState } from "react";
import { ArrowRight, HandHeart, LockKeyhole, Mail, User, Image } from "lucide-react";

export default function RegisterPage() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [photoURL, setPhotoURL] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!name.trim() || !email.trim() || !photoURL.trim() || !password || !confirmPassword) {
      setError("Please fill in all fields.");
      return;
    }

    if (password.length < 6) {
      setError("Password must contain at least 6 characters.");
      return;
    }

    if (!/[A-Z]/.test(password) || !/[a-z]/.test(password)) {
      setError("Password must contain at least one uppercase and one lowercase letter.");
      return;
    }

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    setError("Registration will be connected to the authentication system in the next step.");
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
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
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
            <h2 className="text-3xl font-bold text-[#252B28]">
              Create your account
            </h2>
            <p className="mt-2 text-sm text-[#6B756F]">
              Join HelpingHands and start making a difference.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div>
              <label htmlFor="name" className="mb-2 block text-sm font-semibold text-[#252B28]">
                Full name
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38]">
                <User size={18} className="text-[#6B756F]" />
                <input
                  id="name"
                  type="text"
                  placeholder="Your full name"
                  value={name}
                  onChange={(event) => setName(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#252B28]">
                Email address
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38]">
                <Mail size={18} className="text-[#6B756F]" />
                <input
                  id="email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="photoURL" className="mb-2 block text-sm font-semibold text-[#252B28]">
                Profile photo URL
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38]">
                <Image size={18} className="text-[#6B756F]" />
                <input
                  id="photoURL"
                  type="url"
                  placeholder="https://example.com/photo.jpg"
                  value={photoURL}
                  onChange={(event) => setPhotoURL(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#252B28]">
                Password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38]">
                <LockKeyhole size={18} className="text-[#6B756F]" />
                <input
                  id="password"
                  type="password"
                  placeholder="At least 6 characters"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="confirmPassword" className="mb-2 block text-sm font-semibold text-[#252B28]">
                Confirm password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38]">
                <LockKeyhole size={18} className="text-[#6B756F]" />
                <input
                  id="confirmPassword"
                  type="password"
                  placeholder="Re-enter your password"
                  value={confirmPassword}
                  onChange={(event) => setConfirmPassword(event.target.value)}
                  className="w-full bg-transparent py-3 text-sm outline-none"
                />
              </div>
            </div>

            {error && (
              <p role="alert" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B38] py-3.5 font-semibold text-white transition hover:bg-[#103A2B]"
            >
              Create Account <ArrowRight size={18} />
            </button>
          </form>

          <p className="mt-6 text-center text-sm text-[#6B756F]">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#174B38] hover:underline">
              Sign in
            </Link>
          </p>

          <Link href="/" className="mt-4 text-center text-sm text-[#6B756F] hover:text-[#174B38]">
            ← Back to homepage
          </Link>
        </section>
      </div>
    </main>
  );
}
