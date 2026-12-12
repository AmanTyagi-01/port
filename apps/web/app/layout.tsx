import type { Metadata } from "next";
import { Space_Grotesk, Inter, JetBrains_Mono, Fira_Code, IBM_Plex_Mono, Fraunces } from "next/font/google";
import { ThemeProvider } from "@/providers/theme-provider";
import { ThemeInitScript } from "@/providers/theme-init-script";
import { AppShell } from "@/components/AppShell";
import "@/styles/globals.css";
import "@/styles/theme.css";

const spaceGrotesk = Space_Grotesk({
  subsets: ["latin"],
  variable: "--font-heading",
  display: "swap",
  weight: ["500", "700"],
});

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-serif",
  display: "swap",
  weight: ["400", "500", "600"],
  style: ["normal", "italic"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
  weight: ["400", "500", "600"],
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-code",
  display: "swap",
  weight: ["400", "500"],
});

const firaCode = Fira_Code({
  subsets: ["latin"],
  variable: "--font-terminal",
  display: "swap",
  weight: ["400", "500"],
});

const ibmPlexMono = IBM_Plex_Mono({
  subsets: ["latin"],
  variable: "--font-numbers",
  display: "swap",
  weight: ["400", "500"],
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Aman Tyagi — Portfolio OS",
    template: "%s · Aman Tyagi",
  },
  description: "Aman Tyagi — full-stack & Flutter developer building intelligent products. Jaipur, open to remote.",
  openGraph: {
    title: "Aman Tyagi — Portfolio OS",
    description: "Engineering ideas into intelligent digital products.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aman Tyagi — Portfolio OS",
    description: "Engineering ideas into intelligent digital products.",
  },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <ThemeInitScript />
      </head>
      <body className={`${spaceGrotesk.variable} ${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable} ${firaCode.variable} ${ibmPlexMono.variable}`}>
        <ThemeProvider>
          <AppShell>{children}</AppShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
