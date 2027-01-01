"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { authClient } from "@/lib/auth-client";

export default function SignOutButton() {
    const router = useRouter();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    async function handleSignOut() {
        console.log("SIGN OUT HANDLER TRIGGERED");
        setLoading(true);
        setError("");

        try {
            const { data, error } = await authClient.signOut();

            console.log("Sign-out response:", data);
            console.log("Sign-out error:", error);

            if (error) {
                setError(error.message || "Sign out failed.");
                return;
            }

            router.replace("/sign-in");
            router.refresh();
        }  catch (err) {
    console.error("Sign-out exception:", err);
    setError("Something went wrong. Please try again.");

        } finally {
            setLoading(false);
        }
    }

    return (
        <div>
            <button
                type="button"
                onClick={handleSignOut}
                disabled={loading}
            >
                {loading ? "Signing out..." : "Sign out"}
            </button>

            {error && <p role="alert">{error}</p>}
        </div>
    );
}
