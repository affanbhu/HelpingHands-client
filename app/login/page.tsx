"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState, type FormEvent } from "react";
import { ArrowRight, HandHeart, LockKeyhole, Mail } from "lucide-react";
import { authClient } from "@/lib/auth-client";
import { showToast } from "@/lib/toast";

export default function LoginPage() {
  const router = useRouter();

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
      router.push("/");
      router.refresh();
    } catch {
      setError(
        "Something went wrong while signing in. Please check your connection and try again."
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

          <div className="my-16">
            <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-[#E9A23B]">
              Welcome Back
            </p>
            <h1 className="text-4xl font-bold leading-tight md:text-5xl">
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
            <h2 className="text-3xl font-bold text-[#252B28]">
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
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38]">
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
              <div className="flex items-center gap-3 rounded-xl border border-[#E5E9E3] px-4 focus-within:border-[#174B38]">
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
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#174B38] py-3.5 font-semibold text-white transition hover:bg-[#103A2B] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isLoading ? "Signing in..." : "Sign In"}
              {!isLoading && <ArrowRight size={18} />}
            </button>
          </form>

          <div className="my-6 flex items-center gap-4">
            <div className="h-px flex-1 bg-[#E5E9E3]" />
            <span className="text-xs text-[#6B756F]">NEW TO HELPINGHANDS?</span>
            <div className="h-px flex-1 bg-[#E5E9E3]" />
          </div>

          <Link
            href="/register"
            className="w-full rounded-xl border border-[#174B38] py-3.5 text-center font-semibold text-[#174B38] transition hover:bg-[#E7EDE5]"
          >
            Create an account
          </Link>

          <Link href="/" className="mt-6 text-center text-sm text-[#6B756F] hover:text-[#174B38]">
            ← Back to homepage
          </Link>
        </section>
      </div>
    </main>
  );
}
