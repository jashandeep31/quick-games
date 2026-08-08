import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, BrainCircuit } from "lucide-react";

import { LearnSection } from "@/components/learn/learn-section";
import { buttonVariants } from "@/components/ui/button";
import {
  COUNTRY_CAPITAL_RECORDS,
  CUBES,
  CURRENCY_RECORDS,
  LETTER_POSITIONS,
  OPPOSITE_PAIRS,
  SQUARES,
  SUM_TIPS,
  TIMES_TABLES,
} from "@/lib/learn-content";
import { cn } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Learn",
  description:
    "Reference tables and strategies for every Quick Games challenge: alphabet positions, times tables, squares and cubes, mental addition, currencies, and capitals.",
};

const CHIP_CLASS =
  "flex items-center justify-between gap-2 rounded-xl border border-border bg-card px-3 py-2";

function PracticeLink({ href, game }: { href: string; game: string }) {
  return (
    <div className="mt-6 border-t border-border pt-4">
      <Link
        href={href}
        className={cn(
          buttonVariants({ variant: "outline", size: "sm" }),
          "border-border bg-card text-primary hover:bg-primary hover:text-primary-foreground",
        )}
      >
        Practice {game}
        <ArrowUpRight aria-hidden="true" />
      </Link>
    </div>
  );
}

function LetterChip({
  primary,
  secondary,
  ariaLabel,
}: {
  primary: string;
  secondary: string;
  ariaLabel: string;
}) {
  return (
    <li className={CHIP_CLASS} aria-label={ariaLabel}>
      <span className="text-base font-semibold">{primary}</span>
      <span className="font-mono text-sm tabular-nums text-muted-foreground">
        {secondary}
      </span>
    </li>
  );
}

export default function LearnPage() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 top-20 size-[32rem] rounded-full bg-[#dfff77]/50 blur-3xl print:hidden"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-52 bottom-0 size-[30rem] rounded-full bg-[#a9c4ff]/35 blur-3xl print:hidden"
      />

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

        <section className="py-12 sm:py-16">
          <p className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-soft">
            <span className="h-px w-8 bg-current" aria-hidden="true" />
            Study first, play faster
          </p>
          <h1 className="text-balance text-4xl font-semibold leading-[0.98] tracking-[-0.05em] sm:text-6xl">
            Learn the material behind every game.
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted-foreground">
            Every table, mapping, and strategy used in the Quick Games
            challenges, organised by category. Open a section, study it, then
            jump straight into the matching game.
          </p>
        </section>

        <div className="flex flex-col gap-14 pb-16 sm:pb-20">
          <section aria-labelledby="learn-verbal">
            <h2
              id="learn-verbal"
              className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-brand-soft"
            >
              Verbal reasoning
            </h2>
            <div className="flex flex-col gap-4">
              <LearnSection
                id="alphabet-position"
                title="Alphabet Position"
                description="The exact position of every letter, from A = 1 to Z = 26."
                badge="Letter → Number"
                defaultOpen
              >
                <ul className="grid grid-cols-2 gap-2 pt-4 sm:grid-cols-4 lg:grid-cols-6">
                  {LETTER_POSITIONS.map(({ letter, position }) => (
                    <LetterChip
                      key={letter}
                      primary={letter}
                      secondary={String(position)}
                      ariaLabel={`${letter} is at position ${position}`}
                    />
                  ))}
                </ul>
                <PracticeLink
                  href="/games/alphabet-position"
                  game="Alphabet Position"
                />
              </LearnSection>

              <LearnSection
                id="number-to-alphabet"
                title="Number to Letter"
                description="The reverse mapping: which letter lives at each position from 1 to 26."
                badge="Number → Letter"
              >
                <ul className="grid grid-cols-2 gap-2 pt-4 sm:grid-cols-4 lg:grid-cols-6">
                  {LETTER_POSITIONS.map(({ letter, position }) => (
                    <LetterChip
                      key={position}
                      primary={String(position)}
                      secondary={letter}
                      ariaLabel={`Position ${position} is ${letter}`}
                    />
                  ))}
                </ul>
                <PracticeLink
                  href="/games/number-to-alphabet"
                  game="Number to Letter"
                />
              </LearnSection>

              <LearnSection
                id="opposite-alphabet"
                title="Opposite Alphabet"
                description="Letters mirrored from opposite ends of the alphabet: A pairs with Z, B with Y, and so on."
                badge="13 pairs"
              >
                <ul className="grid grid-cols-2 gap-2 pt-4 sm:grid-cols-3 lg:grid-cols-4">
                  {OPPOSITE_PAIRS.map(({ left, right }) => (
                    <li
                      key={left}
                      className={cn(CHIP_CLASS, "justify-center gap-3")}
                      aria-label={`${left} is opposite to ${right}`}
                    >
                      <span className="text-base font-semibold">{left}</span>
                      <span className="text-muted-foreground" aria-hidden="true">
                        ↔
                      </span>
                      <span className="text-base font-semibold">{right}</span>
                    </li>
                  ))}
                </ul>
                <PracticeLink
                  href="/games/opposite-alphabet"
                  game="Opposite Alphabet"
                />
              </LearnSection>
            </div>
          </section>

          <section aria-labelledby="learn-numerical">
            <h2
              id="learn-numerical"
              className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-brand-soft"
            >
              Numerical reasoning
            </h2>
            <div className="flex flex-col gap-4">
              <LearnSection
                id="times-tables"
                title="Multiplication Tables"
                description="Printable times tables for 7 through 20, each multiplied by 1 to 12 — exactly what the quiz covers."
                badge="7–20 × 1–12"
              >
                <div className="grid gap-4 pt-4 sm:grid-cols-2 xl:grid-cols-3">
                  {TIMES_TABLES.map(({ factor, products }) => (
                    <div
                      key={factor}
                      className="rounded-xl border border-border bg-card p-4 break-inside-avoid"
                    >
                      <h4 className="mb-3 border-b border-border pb-2 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                        {factor} times table
                      </h4>
                      <ul className="grid grid-cols-2 gap-x-4">
                        {products.map(({ multiplier, product }) => (
                          <li
                            key={multiplier}
                            className="flex items-baseline justify-between border-b border-border/60 py-1 font-mono text-sm tabular-nums"
                          >
                            <span className="text-muted-foreground">
                              {factor} × {multiplier}
                            </span>
                            <span className="font-semibold text-foreground">
                              {product}
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </div>
                <PracticeLink
                  href="/games/multiplication-quiz"
                  game="Multiplication Quiz"
                />
              </LearnSection>

              <LearnSection
                id="squares-and-cubes"
                title="Squares & Cubes"
                description="Perfect squares from 1² to 30² and perfect cubes from 1³ to 12³."
                badge="1²–30² + 1³–12³"
              >
                <div className="grid gap-8 pt-4 md:grid-cols-2">
                  <div>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Squares
                    </h4>
                    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {SQUARES.map(({ base, result }) => (
                        <li
                          key={base}
                          className={CHIP_CLASS}
                          aria-label={`${base} squared equals ${result}`}
                        >
                          <span className="font-mono text-sm text-muted-foreground">
                            {base}²
                          </span>
                          <span className="font-mono text-sm font-semibold tabular-nums">
                            {result}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h4 className="mb-3 text-sm font-semibold uppercase tracking-[0.14em] text-muted-foreground">
                      Cubes
                    </h4>
                    <ul className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                      {CUBES.map(({ base, result }) => (
                        <li
                          key={base}
                          className={CHIP_CLASS}
                          aria-label={`${base} cubed equals ${result}`}
                        >
                          <span className="font-mono text-sm text-muted-foreground">
                            {base}³
                          </span>
                          <span className="font-mono text-sm font-semibold tabular-nums">
                            {result}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
                <PracticeLink
                  href="/games/squares-quiz"
                  game="Squares & Cubes Quiz"
                />
              </LearnSection>

              <LearnSection
                id="sum-strategies"
                title="Sum Game Strategies"
                description="Mental addition techniques for summing four numbers from 1 to 20 quickly and accurately."
                badge="5 tips"
              >
                <ol className="flex flex-col gap-3 pt-4">
                  {SUM_TIPS.map((tip, index) => (
                    <li
                      key={tip.title}
                      className="flex gap-4 rounded-xl border border-border bg-card p-4"
                    >
                      <span
                        aria-hidden="true"
                        className="grid size-8 shrink-0 place-items-center rounded-lg bg-primary font-mono text-sm font-semibold text-primary-foreground"
                      >
                        {index + 1}
                      </span>
                      <div>
                        <h4 className="font-semibold tracking-[-0.01em]">
                          {tip.title}
                        </h4>
                        <p className="mt-1 text-sm leading-6 text-muted-foreground">
                          {tip.description}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
                <PracticeLink href="/games/sum-and-count" game="Sum Game" />
              </LearnSection>
            </div>
          </section>

          <section aria-labelledby="learn-world">
            <h2
              id="learn-world"
              className="mb-5 text-sm font-semibold uppercase tracking-[0.2em] text-brand-soft"
            >
              World knowledge
            </h2>
            <div className="flex flex-col gap-4">
              <LearnSection
                id="currencies"
                title="Country Currencies"
                description={`All ${CURRENCY_RECORDS.length} country and currency pairs used in the Currency Game.`}
                badge="Country → Currency"
              >
                <ul className="grid gap-x-10 pt-4 sm:grid-cols-2">
                  {CURRENCY_RECORDS.map(({ country, currency }) => (
                    <li
                      key={country}
                      className="flex items-baseline justify-between gap-4 border-b border-border/60 py-2"
                    >
                      <span className="font-semibold">{country}</span>
                      <span className="text-right text-sm text-muted-foreground">
                        {currency}
                      </span>
                    </li>
                  ))}
                </ul>
                <PracticeLink href="/games/currency" game="Currency Game" />
              </LearnSection>

              <LearnSection
                id="capitals"
                title="Country Capitals"
                description={`All ${COUNTRY_CAPITAL_RECORDS.length} country and capital pairs used in the Country Capitals Game.`}
                badge="Country → Capital"
              >
                <ul className="grid gap-x-10 pt-4 sm:grid-cols-2">
                  {COUNTRY_CAPITAL_RECORDS.map(({ country, capital }) => (
                    <li
                      key={country}
                      className="flex items-baseline justify-between gap-4 border-b border-border/60 py-2"
                    >
                      <span className="font-semibold">{country}</span>
                      <span className="text-right text-sm text-muted-foreground">
                        {capital}
                      </span>
                    </li>
                  ))}
                </ul>
                <PracticeLink
                  href="/games/country-capitals"
                  game="Country Capitals Game"
                />
              </LearnSection>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
