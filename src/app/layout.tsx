import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { BrainCircuit } from "lucide-react";

import { ThemeProvider } from "@/components/theme-provider";
import { ThemeToggle } from "@/components/theme-toggle";
import "./globals.css";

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
    default: "Quick Games",
    template: "%s | Quick Games",
  },
  description: "Quick reasoning games for a sharper mind.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-background text-foreground">
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <div className="flex-1">{children}</div>
          <footer className="border-t border-border py-6">
            <div className="mx-auto flex w-full max-w-7xl flex-col items-center gap-3 px-5 text-center text-xs font-medium text-muted-foreground sm:px-8 lg:px-12">
              <div className="flex items-center gap-2">
                <span className="grid size-5 place-items-center rounded-md bg-primary text-primary-foreground">
                  <BrainCircuit className="size-3" aria-hidden="true" />
                </span>
                <span className="font-semibold text-foreground">Quick Games</span>
              </div>
              <p>&copy; {new Date().getFullYear()} Quick Games. All rights reserved.</p>
              <ThemeToggle />
            </div>
          </footer>
        </ThemeProvider>
      </body>
    </html>
  );
}
