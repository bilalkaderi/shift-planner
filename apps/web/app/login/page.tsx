"use client";

import { useRouter } from "next/navigation";
import { useState, type SubmitEvent } from "react";
import { authClient } from "@/lib/auth-client";


export default function Login() {
    const router = useRouter();
    const [error, setError] = useState("");
    const [loading, setLoading] = useState(false);

    async function handleSubmit(event: SubmitEvent<HTMLFormElement>) {
        event.preventDefault();
        const formData = new FormData(event.currentTarget);

        setError("");
        setLoading(true);

        try {
            const { error: signInError } = await authClient.signIn.email({
                email: String(formData.get("email")),
                password: String(formData.get("password")),
            });

            if (signInError) {
                setError(
                    signInError.status === 401
                        ? "E-Mail-Adresse oder Passwort ist falsch."
                        : "Anmeldung fehlgeschlagen. Bitte versuche es später erneut."
                );
                return;

            }
            router.replace("/");
        }
        catch {
            setError("Keine Verbindung. Bitte prüfe deine Internetverbindung.");
        }
        finally {
            setLoading(false);
        }


    }

    return (

        <main className="flex flex-1 flex-col items-center justify-center px-4">
            <h1 className="text-2xl font-semibold mb-6 py-2 mt-4">Anmelden</h1>

            <form className="flex flex-col gap-4 w-full max-w-sm" method="post" onSubmit={handleSubmit}>
                <label htmlFor="email">E-Mail-Adresse</label>
                <input className="border rounded-md px-2 py-2" type="email" id="email" name="email" autoComplete="email" required />
                <label htmlFor="password">Passwort</label>
                <input className="border rounded-md px-2 py-2" type="password" id="password" name="password" autoComplete="current-password" required />

                {error && <p role="alert" className="text-red-600">{error}</p>}

                <button disabled={loading} className="bg-foreground rounded py-2 cursor-pointer text-background" type="submit">
                    {loading ? "Wird angemeldet..." : "Anmelden"}
                </button>

            </form>

        </main>
    )
}