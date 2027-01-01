"use client";

import { useState, type FormEvent } from "react";
import { useRouter} from "next/navigation";
import Link from "next/link";
import { authClient } from "@/lib/auth-client";

const labelClass = "block text-xs text-muted-foreground mb-1.5";
const inputClass =
  "w-full px-3 py-2.5 text-sm rounded-lg border border-input bg-background text-foreground placeholder:text-muted-foreground outline-none focus:border-ring transition-colors";

export default function SignIn() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [rememberMe, setRememberMe] = useState(false);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  //const router = useRouter();

 async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    setLoading(true);
    setError("");
    setSuccess(false);

    try {
        const { error } = await authClient.signIn.email({
            email,
            password, //add callbackURL later
            rememberMe,
        });

        if (error) {
            setError(error.message || "Sign in failed.");
        } else {
            setSuccess(true);
            setPassword("");
        }
    } catch {
        setError("Something went wrong. Please try again.");
    } finally {
        setLoading(false);
    }
}

  return (
    <main className="min-h-screen flex items-center justify-center bg-background p-6">
      <div className="w-full max-w-sm bg-card text-card-foreground border border-border rounded-lg p-6">
        {/* Header */}
        <div className="mb-6">
          <p className="text-xs uppercase tracking-wider text-muted-foreground mb-1">
            Astrolabe
          </p>
          <h1 className="text-2xl text-foreground">Reach the stars</h1>
          <p className="text-sm text-muted-foreground mt-1">
            Log in to see your courses, projects, and study plan.
          </p>
        </div>

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label htmlFor="email" className={labelClass}>
              Email
            </label>
            <input
              id="email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@email.com"
              autoComplete="email"
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="password" className={labelClass}>
              Password
            </label>
            <input
              id="password"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 8 characters"
              autoComplete="current-password"
              minLength={8}
              required
              className={inputClass}
            />
          </div>

          <div>
            <label htmlFor="rememberMe" className="{labelClass}">

                <input
                 type="checkbox"
                 checked={rememberMe}
                 onChange={(e) => setRememberMe(e.target.checked)}
                 />
                Remember me?
            </label>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full py-2.5 px-4 text-sm rounded-lg bg-foreground text-background hover:opacity-90 disabled:opacity-50 transition-opacity cursor-pointer disabled:cursor-not-allowed"
          >
            {loading ? "Signing in..." : "Sign in"}
          </button>

          {error && (
            <p
              role="alert"
              className="text-xs text-destructive bg-muted/50 border border-border rounded-md p-3"
            >
              {error}
            </p>
          )}

          {success && (
            <p
              role="status"
              className="text-xs text-foreground bg-muted/50 border border-border rounded-md p-3"
            >
              Logged in!
            </p>
          )}
        </form>

        {/* Footer link — easy to update or remove later */}
        <p className="text-xs text-muted-foreground text-center mt-6">
          Need an account?{" "}
          <Link href="/sign-up" className="text-foreground hover:underline">
            Sign up
          </Link>
        </p>
      </div>

    </main>
  );
}
