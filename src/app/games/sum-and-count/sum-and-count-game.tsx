"use client";

import { useEffect, useRef, useState } from "react";
import { Clock3, X } from "lucide-react";

import { shuffle } from "@/lib/alphabet-games";
import { cn } from "@/lib/utils";

type Feedback = "incorrect" | null;
type SumQuestion = {
  numbers: number[];
  answer: number;
  options: number[];
};

const OPTION_LABELS = ["A", "B", "C", "D"];
const INITIAL_SUM_QUESTION: SumQuestion = {
  numbers: [18, 19, 3, 20],
  answer: 60,
  options: [58, 60, 61, 63],
};

function createSumQuestion(): SumQuestion {
  const numbers = shuffle(Array.from({ length: 20 }, (_, index) => index + 1)).slice(0, 4);
  const answer = numbers.reduce((total, number) => total + number, 0);
  const distractors = shuffle([-3, -2, -1, 1, 2, 3].map((offset) => answer + offset));

  return {
    numbers,
    answer,
    options: shuffle([answer, ...distractors.slice(0, 3)]),
  };
}

export function SumGame() {
  const [sumQuestion, setSumQuestion] = useState(INITIAL_SUM_QUESTION);
  const [selectedSumAnswer, setSelectedSumAnswer] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [elapsedMilliseconds, setElapsedMilliseconds] = useState(0);
  const startedAt = useRef<number | null>(null);

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setSumQuestion(createSumQuestion());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    startedAt.current ??= performance.now();
    const timer = window.setInterval(() => {
      if (startedAt.current !== null) {
        setElapsedMilliseconds(performance.now() - startedAt.current);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, []);

  function answerSum(answer: number) {
    const isCorrect = answer === sumQuestion.answer;

    if (isCorrect) {
      setSumQuestion(createSumQuestion());
      setSelectedSumAnswer(null);
      setFeedback(null);
      return;
    }

    setSelectedSumAnswer(answer);
    setFeedback("incorrect");
  }

  return (
    <section className="w-full max-w-2xl" aria-labelledby="game-title">
      <GameHeading />
      <div className="rounded-[2rem] border border-black/10 bg-white/85 p-5 shadow-[0_30px_90px_-48px_rgba(23,61,46,0.55)] backdrop-blur sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#42604f]">
          <span>Keep solving</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#173d2e]/15 bg-[#dfff77]/55 px-2.5 py-1 font-mono tracking-normal text-[#173d2e]">
            <Clock3 className="size-3.5" aria-hidden="true" />
            {(elapsedMilliseconds / 1000).toFixed(1)}s
          </span>
        </div>

        <div>
          <div className="rounded-[1.5rem] bg-[#173d2e] px-6 py-7 text-white sm:px-8 sm:py-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#dfff77]">
                Calculate the sum
              </p>
              <p className="mt-2 text-sm text-white/60">Add the four whole numbers shown below.</p>
              <div className="mt-6 text-center text-3xl font-semibold tracking-tight sm:text-4xl">
                {sumQuestion.numbers.join(" + ")} = ?
              </div>
            </div>
            <fieldset className="mt-5">
              <legend className="sr-only">Choose the correct sum</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {sumQuestion.options.map((option, index) => {
                  const isSelected = selectedSumAnswer === option;
                  const showIncorrect = feedback === "incorrect" && isSelected;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => answerSum(option)}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex min-h-16 items-center gap-4 rounded-2xl border-2 px-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#173d2e]/20 sm:min-h-20 sm:px-5",
                        !isSelected && !showIncorrect && "border-black/8 bg-[#f7f7f2] hover:border-[#173d2e]/30 hover:bg-white",
                        isSelected && !showIncorrect && "border-[#173d2e] bg-[#edf4e9]",
                        showIncorrect && "border-red-500 bg-red-50 text-red-950",
                      )}
                    >
                      <kbd className="grid size-9 shrink-0 place-items-center rounded-xl border border-black/10 bg-white text-sm font-bold">
                        {OPTION_LABELS[index]}
                      </kbd>
                      <span className="text-lg font-semibold">{option}</span>
                      {showIncorrect && <X className="ml-auto size-5" aria-hidden="true" />}
                    </button>
                  );
                })}
              </div>
            </fieldset>
            <div id="sum-feedback" className="mt-5 min-h-16" aria-live="polite">
              {feedback && (
                <div
                  className={cn(
                    "flex min-h-16 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold sm:px-5",
                    "bg-red-100 text-red-950",
                  )}
                >
                  <X className="size-5 shrink-0" aria-hidden="true" />
                  Not quite. Choose another answer.
                </div>
              )}
            </div>
          </div>
        </div>
    </section>
  );
}

function GameHeading() {
  return (
    <div className="mb-7 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#42604f]">Numerical reasoning</p>
      <h1 id="game-title" className="mt-2 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
        Sum Game
      </h1>
      <p className="mt-2 text-sm text-black/55 sm:text-base">Solve each randomized sum to reveal the next one.</p>
    </div>
  );
}
