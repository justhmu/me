import { Analytics } from "@vercel/analytics/next";
import type { Metadata, Viewport } from "next";
import { Inter, Lora } from "next/font/google";
import localFont from "next/font/local";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import styles from "./layout.module.css";
import "./globals.css";
import Toasts from "@/components/toasts";

const fairyTaleO = localFont({
  src: "./camelot-caps-o.woff2",
  // src: "./monica-garden-o.woff2",
  // src: "./roycroft-initials-o.woff2",
  variable: "--font-fairy-tale",
  display: "swap",
});
const fontHeading = Lora({
  subsets: ["latin"],
  weight: ["400", "500"],
  variable: "--font-heading",
});
const fontBody = Inter({
  subsets: ["latin"],
  weight: ["400", "700"],
  variable: "--font-body",
});

export const metadata: Metadata = {
  title: {
    default: "Tim Ma — Software Engineer",
    template: "%s — Tim Ma",
  },
  description:
    "I build beautiful, performant software using TypeScript, React.js, Next.js, and Node.js.",
  icons: {
    icon: [
      { url: "/icon-light-32x32.png", media: "(prefers-color-scheme: light)" },
      { url: "/icon-dark-32x32.png", media: "(prefers-color-scheme: dark)" },
      { url: "/apple-icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
};

export const viewport: Viewport = {
  colorScheme: "dark",
  themeColor: "#161616",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fontHeading.variable} ${fontBody.variable} ${fairyTaleO.variable}`}
    >
      <body className={styles.body}>
        <SiteHeader />
        <main className={styles.main}>{children}</main>
        <SiteFooter />
        <Toasts />
        {process.env.NODE_ENV === "production" && <Analytics />}
      </body>
    </html>
  );
}
