"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Image from "next/image";

export default function AuthForm() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);

    try {
      if (mode === "signup") {
        const { error } = await supabase.auth.signUp({ email, password });
        if (error) throw error;
      } else {
        const { error } = await supabase.auth.signInWithPassword({
          email,
          password,
        });
        if (error) throw error;
      }
      router.replace("/dashboard");
    } catch (err: any) {
      setError(err?.message ?? "Une erreur est survenue.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="w-full max-w-sm mx-auto">
      <div className="rounded-3xl p-5 bg-white/5 ring-1 ring-white/10 backdrop-blur">
        <h1 className="text-2xl font-semibold text-center mb-1">Garant’IA</h1>
        <p className="text-center text-sm text-[color:var(--muted)] mb-6">
          {mode === "login"
            ? "Connecte-toi pour retrouver tes garanties."
            : "Crée ton compte pour commencer."}
        </p>

        <form onSubmit={onSubmit} className="grid gap-3">
          <label className="grid gap-1">
            <span className="text-sm">Email</span>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="h-11 rounded-xl bg-white/10 focus:bg-white/15 outline-none px-3"
              placeholder="ton@email.fr"
              autoComplete="email"
            />
          </label>

          <label className="grid gap-1">
            <span className="text-sm">Mot de passe</span>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              className="h-11 rounded-xl bg-white/10 focus:bg白/15 outline-none px-3"
              placeholder="••••••••"
              autoComplete={
                mode === "login" ? "current-password" : "new-password"
              }
            />
          </label>

          {error && <p className="text-sm text-red-400">{error}</p>}

          <button
            disabled={busy}
            className="mt-2 h-11 rounded-xl bg-[color:var(--brand)] text-black font-medium disabled:opacity-60"
          >
            {busy
              ? "Patiente..."
              : mode === "login"
              ? "Se connecter"
              : "Créer un compte"}
          </button>
        </form>

        <div className="text-center mt-4 text-sm">
          {mode === "login" ? (
            <button
              onClick={() => setMode("signup")}
              className="underline text-[color:var(--muted)]"
            >
              Pas encore de compte ? Inscription
            </button>
          ) : (
            <button
              onClick={() => setMode("login")}
              className="underline text-[color:var(--muted)]"
            >
              Déjà inscrit ? Connexion
            </button>
          )}
        </div>
      </div>

      <p className="text-center text-xs mt-4 text-[color:var(--muted)]">
        En créant un compte, tu acceptes nos conditions (placeholder).
      </p>
    </div>
  );
}
