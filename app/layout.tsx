import type { Metadata } from "next";
import { Libre_Caslon_Display } from "next/font/google";
import { SiteShell } from "@/components/site-shell";
import { hasGuestWelcomeFlash } from "@/lib/auth/guest";
import "./globals.css";

const libreCaslonDisplay = Libre_Caslon_Display({
  weight: "400",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "💍 Melissa & Anton",
  description: "",
};

export default async function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const showWelcome = await hasGuestWelcomeFlash();

  return (
    <html lang="en" className={libreCaslonDisplay.className}>
      <body className="px-8 pb-8 flex flex-col justify-center items-center bg-background">
        <SiteShell showWelcome={showWelcome}>{children}</SiteShell>
      </body>
    </html>
  );
}
