import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import Script from "next/script";
import "./globals.css";
import { AuthProvider } from "@/contexts/AuthContext";

// Runs before hydration/paint so a saved "light" preference is applied
// before the browser paints — the SSR default below is "dark", so without
// this a returning light-theme user would see a dark flash first.
const THEME_INIT_SCRIPT = `
(function () {
  try {
    var stored = window.localStorage.getItem("theme");
    var theme = stored === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", theme);
  } catch (e) {}
})();
`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "MCA Sprintt - Master MCA Entrance Exam Preparation",
    template: "%s | MCA Sprintt",
  },
  description:
    "Prepare for MCA entrance exams with structured lessons, practice questions, mock tests, and progress tracking.",
  keywords: [
    "MCA preparation",
    "MCA entrance exam",
    "NIMCET preparation",
    "IGDTUW",
    "IGDTUW MCA",
    "CUET PG",
    "Computer Science",
    "Aspire",
    "Maarula",
    "MCA",
    "MCA-mock-tests",
    "MCA practice questions",
    "computer science aptitude",
  ],
  authors: [{ name: "MCA-Sprintt" }],
  creator: "MCA-Sprintt",
  metadataBase: new URL("https://your-domain.com"),
  openGraph: {
    title: "MCA Prep - MCA Entrance Exam Preparation",
    description:
      "Learn MCA concepts with structured lessons and exam-style practice.",
    url: "https://your-domain.com",
    siteName: "MCA Prep",
    images: [
      {
        url: "/logo.png",
        width: 512,
        height: 512,
        alt: "MCA Prep Logo",
      },
    ],
    locale: "en_IN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-theme="dark"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <Script id="theme-init" strategy="beforeInteractive">
          {THEME_INIT_SCRIPT}
        </Script>
        <AuthProvider>{children}</AuthProvider>
      </body>
    </html>
  );
}
