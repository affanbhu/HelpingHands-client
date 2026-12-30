import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ToastViewport from "@/components/ToastViewport";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "HelpingHands | Community Service Platform",
  description: "Discover community events, volunteer locally, and make a meaningful difference with HelpingHands.",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <head>
      <Script
        id="theme-init"
        strategy="beforeInteractive"
        dangerouslySetInnerHTML={{
          __html: `(() => {
            try {
              const savedTheme = localStorage.getItem("helpinghands-theme");
              document.documentElement.dataset.theme =
                savedTheme === "dark" ? "dark" : "light";
            } catch {
              document.documentElement.dataset.theme = "light";
            }
          })();`,
        }}
      />
      </head>
      <body className="min-h-full flex flex-col">
        <Navbar />
        <ToastViewport />
        {children}
        <Footer />
      </body>
    </html>
  );
}
