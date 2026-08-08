import Link from "next/link";
import {
  ArrowLeftRight,
  ArrowUpRight,
  Banknote,
  BookOpen,
  BrainCircuit,
  Calculator,
  Globe2,
  Grid2X2,
  Hash,
  Sigma,
} from "lucide-react";

const games = [
  {
    title: "Alphabet Position",
    description: "See a letter and identify its exact place in the English alphabet.",
    category: "Verbal reasoning",
    href: "/games/alphabet-position",
    detail: "Letter → Number",
    icon: Grid2X2,
    cardClass: "bg-[#173d2e]",
    accentClass: "bg-[#ddff72] text-[#173d2e]",
    labelClass: "text-[#ddff72]",
  },
  {
    title: "Number to Letter",
    description: "See a position from 1 to 26 and choose the letter that belongs there.",
    category: "Verbal reasoning",
    href: "/games/number-to-alphabet",
    detail: "Number → Letter",
    icon: Hash,
    cardClass: "bg-[#263557]",
    accentClass: "bg-[#bcd0ff] text-[#263557]",
    labelClass: "text-[#bcd0ff]",
  },
  {
    title: "Opposite Alphabet",
    description: "Match letters from opposite ends of the alphabet, from A–Z to M–N.",
    category: "Verbal reasoning",
    href: "/games/opposite-alphabet",
    detail: "A ↔ Z",
    icon: ArrowLeftRight,
    cardClass: "bg-[#58352d]",
    accentClass: "bg-[#ffc6a8] text-[#58352d]",
    labelClass: "text-[#ffc6a8]",
  },
  {
    title: "Multiplication Quiz",
    description: "Solve products from the 7 to 20 times tables against the clock.",
    category: "Numerical reasoning",
    href: "/games/multiplication-quiz",
    detail: "7 × 1 to 20 × 12",
    icon: Calculator,
    cardClass: "bg-[#75402f]",
    accentClass: "bg-[#ffd0b8] text-[#75402f]",
    labelClass: "text-[#ffd0b8]",
  },
  {
    title: "Squares & Cubes Quiz",
    description: "Find the correct square or cube in one focused quiz.",
    category: "Numerical reasoning",
    href: "/games/squares-quiz",
    detail: "Squares 1²–30² + cubes 1³–12³",
    icon: Sigma,
    cardClass: "bg-[#303d70]",
    accentClass: "bg-[#cbd8ff] text-[#303d70]",
    labelClass: "text-[#cbd8ff]",
  },
  {
    title: "Sum Game",
    description: "Solve randomized sums one after another.",
    category: "Numerical reasoning",
    href: "/games/sum-and-count",
    detail: "4 random addends, one at a time",
    icon: Sigma,
    cardClass: "bg-[#315b52]",
    accentClass: "bg-[#dfff77] text-[#315b52]",
    labelClass: "text-[#dfff77]",
  },
  {
    title: "Currency Game",
    description: "Match countries with the currencies they use around the world.",
    category: "World knowledge",
    href: "/games/currency",
    detail: "Country → Currency",
    icon: Banknote,
    cardClass: "bg-[#315b52]",
    accentClass: "bg-[#dfff77] text-[#315b52]",
    labelClass: "text-[#dfff77]",
  },
  {
    title: "Country Capitals Game",
    description: "Match countries with the capital cities they call home.",
    category: "World knowledge",
    href: "/games/country-capitals",
    detail: "Country → Capital",
    icon: Globe2,
    cardClass: "bg-[#303d70]",
    accentClass: "bg-[#cbd8ff] text-[#303d70]",
    labelClass: "text-[#cbd8ff]",
  },
];

export default function Home() {
  return (
    <main className="relative min-h-screen overflow-hidden bg-background text-foreground">
      <div className="pointer-events-none absolute -right-32 -top-40 size-[32rem] rounded-full bg-[#d8ff63]/60 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-64 -left-32 size-[34rem] rounded-full bg-[#a9c4ff]/50 blur-3xl" />

      <div className="relative mx-auto flex min-h-screen w-full max-w-7xl flex-col px-5 py-6 sm:px-8 lg:px-12">
        <header className="flex items-center justify-between border-b border-border pb-5">
          <Link href="/" className="flex items-center gap-3 font-semibold tracking-tight">
            <span className="grid size-9 place-items-center rounded-xl bg-primary text-primary-foreground">
              <BrainCircuit className="size-5" aria-hidden="true" />
            </span>
            Quick Games
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/learn"
              className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-primary-foreground transition-colors hover:bg-primary/90 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-background"
            >
              <BookOpen className="size-3.5" aria-hidden="true" />
              Learn
            </Link>
            <span className="hidden rounded-full border border-border bg-muted px-3 py-1.5 text-xs font-semibold uppercase tracking-[0.16em] text-muted-foreground sm:inline-block">
              Reasoning Lab
            </span>
          </div>
        </header>

        <section className="flex-1 py-14 sm:py-20">
          <div className="max-w-4xl">
            <p className="mb-5 flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.2em] text-brand-soft">
              <span className="h-px w-8 bg-current" />
              Think fast, learn faster
            </p>
            <h1 className="text-balance text-5xl font-semibold leading-[0.95] tracking-[-0.055em] sm:text-7xl lg:text-[5rem]">
              Small games for a sharper mind.
            </h1>
            <p className="mt-6 max-w-xl text-lg leading-8 text-muted-foreground sm:text-xl">
              Practice everyday reasoning with quick challenges designed to be clear,
              focused, and fun.
            </p>
          </div>

          <div className="mt-16 sm:mt-20">
            <p className="mb-5 text-sm font-medium text-muted-foreground">{games.length} games available</p>
            <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {games.map((game) => {
                const Icon = game.icon;

                return (
                  <Link
                    key={game.href}
                    href={game.href}
                    className={`group flex min-h-[25rem] flex-col rounded-[2rem] border border-black/10 p-3 text-white shadow-[0_24px_80px_-36px_rgba(23,61,46,0.55)] transition-transform duration-300 hover:-translate-y-1 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-foreground/15 dark:border-white/10 ${game.cardClass}`}
                  >
                    <div className="flex flex-1 flex-col rounded-[1.4rem] border border-white/10 bg-white/[0.06] p-6">
                      <div className="flex items-start justify-between gap-6">
                        <span
                          className={`grid size-14 place-items-center rounded-2xl ${game.accentClass}`}
                        >
                          <Icon className="size-7" aria-hidden="true" />
                        </span>
                        <span className="grid size-11 place-items-center rounded-full border border-white/20 transition-colors group-hover:bg-white group-hover:text-black">
                          <ArrowUpRight className="size-5" aria-hidden="true" />
                        </span>
                      </div>

                      <div className="mt-auto pt-14">
                        <p
                          className={`text-xs font-semibold uppercase tracking-[0.2em] ${game.labelClass}`}
                        >
                           {game.category}
                        </p>
                        <h2 className="mt-3 text-3xl font-semibold tracking-[-0.035em]">
                          {game.title}
                        </h2>
                        <p className="mt-3 leading-7 text-white/65">{game.description}</p>
                      </div>

                      <div className="mt-8 flex items-center justify-between border-t border-white/15 pt-5 text-sm">
                        <span className="text-white/55">{game.detail}</span>
                        <span className="font-semibold">Play now</span>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
