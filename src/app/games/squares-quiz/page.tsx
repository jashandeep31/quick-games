import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, BrainCircuit } from "lucide-react";

import { SquaresAndCubesQuizGame } from "./squares-quiz-game";

export const metadata: Metadata = {
  title: "Squares & Cubes Quiz",
  description: "Test your knowledge of squares and cubes.",
};

export default function SquaresQuizPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[#eef0ff] text-[#171a16]">
      <div className="pointer-events-none absolute -right-40 top-20 size-[32rem] rounded-full bg-[#bcd0ff]/65 blur-3xl" />
      <div className="pointer-events-none absolute -left-52 bottom-0 size-[30rem] rounded-full bg-[#ffc6a8]/35 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-5xl flex-col px-5 py-6 sm:px-8">
        <header className="flex items-center justify-between border-b border-black/10 pb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-2 rounded-lg text-sm font-semibold text-black/65 transition-colors hover:text-black focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#173d2e] focus-visible:ring-offset-4"
          >
            <ArrowLeft className="size-4" aria-hidden="true" />
            All games
          </Link>
          <Link href="/" aria-label="Quick Games home" className="text-[#173d2e]">
            <BrainCircuit className="size-6" aria-hidden="true" />
          </Link>
        </header>

        <div className="flex flex-1 items-center justify-center py-10 sm:py-14">
          <SquaresAndCubesQuizGame />
        </div>
      </div>
    </main>
  );
}
