import type { Metadata } from "next";
import "./globals.css";
import Header from "./components/Header";
import Footer from "./components/Footer";

export const metadata: Metadata = {
  title: {
    template: "%s | EDRemedies",
    default: "EDRemedies – Natural Solutions for Erectile Dysfunction",
  },
  description:
    "Evidence-based information on erectile dysfunction causes, natural remedies, exercises, supplements, and treatment options.",
  metadataBase: new URL("https://www.edremedies.com"),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full">
      <body className="min-h-full flex flex-col antialiased bg-white text-gray-900">
        <Header />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
