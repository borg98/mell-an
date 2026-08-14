import type { Metadata } from "next";
import { Libre_Caslon_Display } from "next/font/google";
import { SiteMenu } from "@/components/site-menu";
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

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={libreCaslonDisplay.className}>
      <body className="px-8 pb-8 flex flex-col justify-center items-center bg-background">
        <SiteMenu />
        {children}
      </body>
    </html>
  );
}
