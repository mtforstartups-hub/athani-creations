"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Lock } from "lucide-react";

export function AdminLoginForm() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitting(true);
    setError(null);

    try {
      const response = await fetch("/api/admin/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        setError(payload.error ?? "Invalid email or password.");
        return;
      }

      router.push("/admin");
      router.refresh();
    } catch {
      setError("Could not sign in right now. Please try again.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {error && (
        <div
          role="alert"
          className="rounded-sm border border-terracotta/40 bg-terracotta/10 px-3.5 py-2.5 text-xs font-medium text-espresso"
        >
          {error}
        </div>
      )}

      <div>
        <label
          htmlFor="admin-email"
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso"
        >
          Admin Email
        </label>
        <input
          id="admin-email"
          type="email"
          required
          autoComplete="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="bespoke@athani.co.in"
          className="mt-1.5 w-full rounded-sm border border-gold/35 bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-gold focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="admin-password"
          className="block text-[11px] font-semibold uppercase tracking-[0.14em] text-espresso"
        >
          Password
        </label>
        <input
          id="admin-password"
          type="password"
          required
          autoComplete="current-password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          placeholder="••••••••"
          className="mt-1.5 w-full rounded-sm border border-gold/35 bg-white px-3.5 py-2.5 text-sm text-espresso focus:border-gold focus:outline-none"
        />
      </div>

      <button
        type="submit"
        disabled={submitting}
        className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-sm bg-obsidian px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-gold transition-colors hover:bg-obsidian/90 disabled:opacity-65"
      >
        {submitting ? (
          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
        ) : (
          <Lock className="h-3.5 w-3.5" aria-hidden="true" />
        )}
        <span>{submitting ? "Signing In..." : "Sign In to Admin"}</span>
      </button>
    </form>
  );
}
