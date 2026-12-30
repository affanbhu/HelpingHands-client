"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, HandHeart, LockKeyhole, Mail } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { showToast } from "@/lib/toast";

export default function LoginPage() {
  const router = useRouter();

  function getSafeCallbackURL() {
    const callbackURL = new URLSearchParams(window.location.search).get("callbackURL");

    return callbackURL &&
      callbackURL.startsWith("/") &&
      !callbackURL.startsWith("//") &&
      !callbackURL.includes("\\")
      ? callbackURL
      : "/";
  }

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!email.trim() || !password) {
      setError("Please enter both your email and password.");
      return;
    }

    setIsLoading(true);

    try {
      const { error: signInError } = await authClient.signIn.email({
        email: email.trim(),
        password,
      });

      if (signInError) {
        setError(signInError.message || "Unable to sign in. Please try again.");
        return;
      }

      const { data: tokenData, error: tokenError } =
        await authClient.token();

      if (tokenError || !tokenData?.token) {
        await authClient.signOut();
        setError(
          tokenError?.message ||
            "Sign-in succeeded, but we couldn't retrieve your authentication token. Please try again."
        );
        return;
      }

      showToast("Login successful! Welcome back.", "success");
      router.replace(getSafeCallbackURL());
      router.refresh();
    } catch {
      setError(
        "Something went wrong while signing in. Please check your connection and try again."
      );
    } finally {
      setIsLoading(false);
    }
  }


  async function handleGoogleSignIn() {
    setError("");
    setIsLoading(true);

    try {
      const result = await authClient.signIn.social({
        provider: "google",
        callbackURL: `${window.location.origin}${getSafeCallbackURL()}`,
      });

      if (result.error) {
        setError(result.error.message || "Google sign-in failed. Please try again.");
        setIsLoading(false);
      }
    } catch {
      setError("Unable to sign in with Google. Please try again.");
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

          <div className="my-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#E9A23B]">
              Welcome Back
            </p>
            <h1 className="text-4xl font-extrabold tracking-tight leading-tight md:text-5xl">
              Every helping hand creates a brighter tomorrow.
            </h1>
            <p className="mt-6 leading-7 text-white/75">
              Sign in to discover meaningful events, connect with volunteers,
              and continue making a difference in your community.
            </p>
          </div>

          <p className="text-sm text-white/60">
            Together, We Make a Difference.
          </p>
        </section>

        <section className="flex flex-col justify-center p-8 md:p-12">
          <div className="mb-8">
            <h2 className="text-3xl font-extrabold tracking-tight text-[#252B28]">
              Sign in to your account
            </h2>
            <p className="mt-2 text-sm text-[#6B756F]">
              Welcome back! Please enter your details.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label htmlFor="email" className="mb-2 block text-sm font-semibold text-[#252B28]">
                Email address
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38] focus-within:ring-2 focus-within:ring-[#E9A23B]/40">
                <Mail size={18} className="text-[#6B756F]" />
                <input
                  id="email"
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  placeholder="you@example.com"
                  value={email}
                  onChange={(event) => setEmail(event.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm outline-none"
                />
              </div>
            </div>

            <div>
              <label htmlFor="password" className="mb-2 block text-sm font-semibold text-[#252B28]">
                Password
              </label>
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38] focus-within:ring-2 focus-within:ring-[#E9A23B]/40">
                <LockKeyhole size={18} className="text-[#6B756F]" />
                <input
                  id="password"
                  name="password"
                  type="password"
                  autoComplete="current-password"
                  required
                  placeholder="Enter your password"
                  value={password}
                  onChange={(event) => setPassword(event.target.value)}
                  className="w-full bg-transparent py-3.5 text-sm outline-none"
                />
              </div>
            </div>

            {error && (
              <p role="alert" aria-live="polite" className="rounded-lg bg-red-50 p-3 text-sm text-red-700">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={isLoading}
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B38] py-3.5 font-semibold text-white transition hover:bg-[#103A2B] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
            >
              {isLoading ? "Signing in..." : "Sign In"}
              {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>

          <button
            type="button"
            onClick={handleGoogleSignIn}
            disabled={isLoading}
            className="mt-5 flex w-full items-center justify-center gap-3 rounded-xl border border-[#E5E9E3] py-3.5 font-semibold text-[#252B28] transition hover:bg-[#F8F7F0] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
          >
            <svg aria-hidden="true" viewBox="0 0 48 48" className="h-5 w-5">
              <path fill="#4285F4" d="M43.6 24.5c0-1.4-.1-2.8-.4-4.1H24v7.8h11c-.5 2.5-1.9 4.6-4.1 6v5h6.6c3.9-3.6 6.1-8.8 6.1-14.7z"/>
              <path fill="#34A853" d="M24 44c5.5 0 10.1-1.8 13.5-4.8l-6.6-5c-1.8 1.2-4.1 2-6.9 2-5.3 0-9.8-3.6-11.4-8.4H5.8v5.2C9.2 39.5 16 44 24 44z"/>
              <path fill="#FBBC05" d="M12.6 27.8c-.4-1.2-.7-2.5-.7-3.8s.2-2.6.7-3.8V15H5.8C4.6 17.7 4 20.7 4 24s.6 6.3 1.8 9l6.8-5.2z"/>
              <path fill="#EA4335" d="M24 9.6c3 0 5.7 1 7.8 3.1l5.8-5.8C34.1 3.6 29.5 2 24 2 16 2 9.2 6.5 5.8 15l6.8 5.2C14.2 15.4 18.7 9.6 24 9.6z"/>
            </svg>
            Continue with Google
          </button>

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#E5E9E3]" />
            <span className="text-xs text-[#6B756F]">NEW TO HELPINGHANDS?</span>
            <div className="h-px flex-1 bg-[#E5E9E3]" />
          </div>

          <Link
            href="/register"
            className="w-full rounded-xl border border-[#174B38] py-3.5 text-center font-semibold text-[#174B38] transition hover:bg-[#E7EDE5] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]"
          >
            Create an account
          </Link>

          <Link href="/" className="mt-6 text-center text-sm text-[#6B756F] transition hover:text-[#174B38] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#E9A23B]">
            ← Back to homepage
          </Link>
        </section>
      </div>
    </main>
  );
}
