import AuthForm from "@/components/AuthForm";
import Link from "next/link";
import Image from "next/image";

export default function HomePage() {
  return (
    <main className="h-dvh w-dvw overflow-hidden flex flex-col items-center justify-between p-5">
      {/* Header minimal */}
      <header className="w-full flex items-center justify-center">
        <Link href="/" aria-label="home" className="flex items-center">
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
        <span className="text-xs text-[color:var(--muted)]">MVP v0.1</span>
      </header>

      {/* Hero + Auth */}
      <section className="w-full flex-1 grid place-items-center">
        <div className="w-full">
          <div className="text-center mb-6">
            <h2 className="text-3xl font-bold leading-tight">
              Toutes vos{" "}
              <span className="text-[var(--brand)] bg-white/30 rounded p-2">
                garanties
              </span>{" "}
              au même endroit.
            </h2>
            <p className="mt-2 text-sm text-[color:var(--muted)]">
              Stockage des factures, rappels d’expiration, démarches SAV — on
              commence simple.
            </p>
          </div>

          <AuthForm />
        </div>
      </section>

      {/* Footer mini */}
      <footer className="w-full flex items-center justify-center pb-2">
        <p className="text-xs text-[color:var(--muted)]">
          © {new Date().getFullYear()} Garant’IA — MVP personnel
        </p>
      </footer>
    </main>
  );
}
