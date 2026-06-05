"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { signIn, useSession } from "next-auth/react";
import { useRouter } from "next/navigation";

export default function SignInPage() {
  const router = useRouter();
  const { data: session, status } = useSession();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [callbackUrl, setCallbackUrl] = useState("/admin");

  useEffect(() => {
    if (typeof window === "undefined") return;
    const value = new URLSearchParams(window.location.search).get("callbackUrl");
    // Only accept same-origin relative paths. Reject protocol-relative ("//host")
    // and backslash-prefixed ("/\host") values that browsers treat as absolute.
    if (
      value &&
      value.startsWith("/") &&
      !value.startsWith("//") &&
      !value.startsWith("/\\")
    ) {
      setCallbackUrl(value);
    }
  }, []);

  // Redirect if already authenticated
  useEffect(() => {
    if (session) {
      router.push(callbackUrl);
    }
  }, [session, router, callbackUrl]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    setError("");

    try {
      const result = await signIn("credentials", {
        email: email.trim(),
        password,
        redirect: false,
      });

      if (result?.error) {
        setError("Invalid email or password");
      } else {
        router.push(callbackUrl);
      }
    } catch (error) {
      console.error("Sign in error:", error);
      setError("An error occurred during sign in.");
    } finally {
      setIsLoading(false);
    }
  };

  // Show loading while checking session
  if (status === "loading") {
    return (
      <div className="flex min-h-screen items-center justify-center bg-brand-navy px-6">
        <div className="w-full max-w-sm rounded-3xl border border-white/10 bg-white p-8 text-center shadow-2xl">
          <p className="text-slate-600">Loading…</p>
        </div>
      </div>
    );
  }

  // Don't render form if already authenticated (will redirect)
  if (session) {
    return null;
  }

  return (
    <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-brand-navy px-6 py-12">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute -top-32 -left-24 h-96 w-96 rounded-full bg-blue-600/30 blur-3xl" />
        <div className="absolute -bottom-32 -right-24 h-96 w-96 rounded-full bg-red-600/25 blur-3xl" />
        <div className="dot-grid absolute inset-0 opacity-50" />
      </div>

      <form
        onSubmit={handleSubmit}
        className="relative w-full max-w-sm overflow-hidden rounded-3xl border border-white/10 bg-white shadow-2xl"
      >
        <div className="flag-stripe h-2 w-full" />
        <div className="p-8">
          <div className="mb-6 flex flex-col items-center text-center">
            <Image
              src="/NuyoRican Food Truck Icon.png"
              alt="NuyoRican Food Truck"
              width={72}
              height={72}
              className="h-16 w-16 object-contain"
              priority
            />
            <h1 className="mt-3 font-display text-2xl tracking-wide text-brand-navy">
              ADMIN LOGIN
            </h1>
            <p className="mt-1 text-sm text-slate-600">
              Sign in to manage menu items and site settings.
            </p>
          </div>

          {error && (
            <p className="mb-3 rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-center text-sm text-red-700">
              {error}
            </p>
          )}

          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="mb-3 w-full rounded-xl border border-slate-300 p-3 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-blue-200"
            required
          />

          <div className="relative mb-4">
            <input
              type={showPassword ? "text" : "password"}
              placeholder="Password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="w-full rounded-xl border border-slate-300 p-3 pr-20 outline-none transition focus:border-brand-blue focus:ring-2 focus:ring-blue-200"
              required
            />
            <button
              type="button"
              onClick={() => setShowPassword((prev) => !prev)}
              className="absolute inset-y-0 right-2 my-auto h-8 rounded-md px-2 text-sm font-medium text-slate-600 hover:bg-slate-100"
              aria-label={showPassword ? "Hide password" : "Show password"}
            >
              {showPassword ? "Hide" : "Show"}
            </button>
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full rounded-xl bg-brand-red p-3 font-bold text-white shadow-md transition hover:bg-red-700 disabled:opacity-50"
          >
            {isLoading ? "Signing In…" : "Sign In"}
          </button>

          <Link
            href="/"
            className="mt-4 block text-center text-sm font-semibold text-slate-500 transition hover:text-slate-800"
          >
            ← Back to site
          </Link>
        </div>
      </form>
    </div>
  );
}
