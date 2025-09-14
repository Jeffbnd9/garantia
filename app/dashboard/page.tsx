"use client";

import { useEffect, useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { createClient } from "@/lib/supabase/client";
import Link from "next/link";
import Image from "next/image";

export default function DashboardPage() {
  const router = useRouter();
  const supabase = useMemo(() => createClient(), []);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;
    supabase.auth.getSession().then(({ data }) => {
      const session = data.session;
      if (!mounted) return;
      if (!session) {
        router.replace("/");
      } else {
        setEmail(session.user.email ?? null);
      }
    });
    return () => {
      mounted = false;
    };
  }, [router, supabase]);

  async function signOut() {
    await supabase.auth.signOut();
    router.replace("/");
  }

  return (
    <main className="min-h-dvh p-5">
      <header className="flex items-center justify-between">
        <Link href="/dashboard" aria-label="home" className="flex items-center">
          <Image
            src="/images/logo_garantia_white.png"
            alt="Logo DevLeads"
            width={75}
            height={300}
            priority
            className=""
            style={{ height: "auto" }}
          />
        </Link>
        <h1 className="text-xl font-semibold">Dashboard</h1>
        <button onClick={signOut} className="text-sm underline">
          Déconnexion
        </button>
      </header>

      <section className="">
        <p className="text-sm text-[color:var(--muted)]">
          Bienvenue {email ?? "…"} 👋
        </p>

        <div className="mt-4 rounded-2xl p-4 bg-white/5 ring-1 ring-white/10">
          <p className="text-sm">
            Prochaine étape : ajouter une garantie (produit, date d’achat,
            durée) et sauvegarder en DB.
          </p>
        </div>
      </section>
    </main>
  );
}
