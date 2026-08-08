import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BrainCircuit } from "lucide-react";

import { AlphabetPositionGame } from "./alphabet-position-game";

export const metadata: Metadata = {
  title: "Alphabet Position",
  description: "Test how well you know the position of each letter in the alphabet.",
};

export default function AlphabetPositionPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute -right-40 top-20 size-[32rem] rounded-full bg-[#dfff77]/50 blur-3xl" />
      <div className="pointer-events-none absolute -left-52 bottom-0 size-[30rem] rounded-full bg-[#a9c4ff]/35 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col px-5 py-6 sm:px-8">
        <header className="flex items-center justify-between border-b border-border pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-4 focus-visible:ring-offset-background"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All games
          </Link>
          <Link href="/" aria-label="Quick Games home" className="text-primary">
            <BrainCircuit className="size-6" aria-hidden="true" />
          </Link>
        </header>

        <div className="flex flex-1 items-center justify-center py-10 sm:py-14">
          <AlphabetPositionGame />
        </div>
      </div>
    </main>
  );
}
