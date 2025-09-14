import "./globals.css";

export const metadata = {
  title: "Garant’IA",
  description: "Gérez vos garanties et factures — simple & intelligent.",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="fr">
      <body className="antialiased">{children}</body>
    </html>
  );
}
