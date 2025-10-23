import "./globals.css";

export async function generateMetadata() {
  return {
    title: "GameOlympiad",
    content:
      "Template for Next.js 15 with i18next, TypeScript, Tailwind CSS, ShadcnUI and NextThemes",
  };
}

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head />
      <body>{children}</body>
    </html>
  );
}
