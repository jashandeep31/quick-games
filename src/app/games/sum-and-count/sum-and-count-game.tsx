"use client";

import { useEffect, useRef, useState } from "react";
import { Check, Clock3, RotateCcw, Trophy, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { shuffle } from "@/lib/alphabet-games";
import { cn } from "@/lib/utils";

type Stage = "sum" | "count" | "complete";
type Feedback = "correct" | "incorrect" | null;
type SumQuestion = {
  numbers: number[];
  answer: number;
  options: number[];
};

const LAST_NUMBER = 7;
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

function getInitialState() {
  return {
    stage: "sum" as Stage,
    nextNumber: 1,
    sequence: [] as number[],
    feedback: null as Feedback,
  };
}

export function SumAndCountGame() {
  const [stage, setStage] = useState<Stage>("sum");
  const [sumQuestion, setSumQuestion] = useState(INITIAL_SUM_QUESTION);
  const [selectedSumAnswer, setSelectedSumAnswer] = useState<number | null>(null);
  const [nextNumber, setNextNumber] = useState(1);
  const [sequence, setSequence] = useState<number[]>([]);
  const [feedback, setFeedback] = useState<Feedback>(null);
  const [elapsedMilliseconds, setElapsedMilliseconds] = useState(0);
  const startedAt = useRef<number | null>(null);

  function reset() {
    const initialState = getInitialState();
    setStage(initialState.stage);
    setSumQuestion(createSumQuestion());
    setSelectedSumAnswer(null);
    setNextNumber(initialState.nextNumber);
    setSequence(initialState.sequence);
    setFeedback(initialState.feedback);
    setElapsedMilliseconds(0);
    startedAt.current = null;
  }

  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      setSumQuestion(createSumQuestion());
    });

    return () => window.cancelAnimationFrame(frame);
  }, []);

  useEffect(() => {
    if (stage === "complete") {
      return;
    }

    startedAt.current ??= performance.now();
    const timer = window.setInterval(() => {
      if (startedAt.current !== null) {
        setElapsedMilliseconds(performance.now() - startedAt.current);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, [stage]);

  function answerSum(answer: number) {
    setSelectedSumAnswer(answer);
    const isCorrect = answer === sumQuestion.answer;
    setFeedback(isCorrect ? "correct" : "incorrect");

    if (isCorrect) {
      setStage("count");
      setFeedback(null);
    }
  }

  function verifyNumber(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const answer = Number((event.currentTarget.elements.namedItem("next-number") as HTMLInputElement).value);

    if (answer !== nextNumber) {
      setFeedback("incorrect");
      return;
    }

    const updatedSequence = [...sequence, answer];
    setSequence(updatedSequence);
    setFeedback("correct");
    event.currentTarget.reset();

    if (answer === LAST_NUMBER) {
      setStage("complete");
      return;
    }

    setNextNumber(answer + 1);
    window.setTimeout(() => setFeedback(null), 500);
  }

  if (stage === "complete") {
    return (
      <section className="w-full max-w-2xl" aria-labelledby="game-title">
        <GameHeading />
        <div className="rounded-[2rem] border border-black/10 bg-white/85 p-5 text-center shadow-[0_30px_90px_-48px_rgba(23,61,46,0.55)] backdrop-blur sm:p-8">
          <div className="mx-auto grid size-20 place-items-center rounded-3xl bg-[#dfff77] text-[#173d2e] sm:size-24">
            <Trophy className="size-10 sm:size-12" aria-hidden="true" />
          </div>
          <p className="mt-6 text-xs font-semibold uppercase tracking-[0.22em] text-[#42604f]">
            Challenges complete
          </p>
          <h2 className="mt-2 text-4xl font-semibold tracking-[-0.04em] sm:text-5xl">2 / 2</h2>
          <p className="mt-3 text-black/60">
            You found the sum and counted from 1 to 7 in order.
          </p>
          <p className="mt-2 font-mono text-sm tabular-nums text-black/45">
            Time: {(elapsedMilliseconds / 1000).toFixed(1)}s
          </p>
          <Button
            type="button"
            onClick={reset}
            className="mt-7 bg-[#173d2e] text-white hover:bg-[#245a43]"
          >
            <RotateCcw data-icon="inline-start" aria-hidden="true" />
            Try again
          </Button>
        </div>
      </section>
    );
  }

  const isSumStage = stage === "sum";

  return (
    <section className="w-full max-w-2xl" aria-labelledby="game-title">
      <GameHeading />
      <div className="rounded-[2rem] border border-black/10 bg-white/85 p-5 shadow-[0_30px_90px_-48px_rgba(23,61,46,0.55)] backdrop-blur sm:p-8">
        <div className="mb-5 flex items-center justify-between gap-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#42604f]">
          <span>{isSumStage ? "Challenge 1 of 2" : "Challenge 2 of 2"}</span>
          <span className="inline-flex items-center gap-1.5 rounded-full border border-[#173d2e]/15 bg-[#dfff77]/55 px-2.5 py-1 font-mono tracking-normal text-[#173d2e]">
            <Clock3 className="size-3.5" aria-hidden="true" />
            {(elapsedMilliseconds / 1000).toFixed(1)}s
          </span>
        </div>

        {isSumStage ? (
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
            <fieldset className="mt-5" disabled={stage !== "sum"}>
              <legend className="sr-only">Choose the correct sum</legend>
              <div className="grid gap-3 sm:grid-cols-2">
                {sumQuestion.options.map((option, index) => {
                  const isSelected = selectedSumAnswer === option;
                  const isCorrectOption = option === sumQuestion.answer;
                  const showCorrect = feedback === "correct" && isCorrectOption;
                  const showIncorrect = feedback === "incorrect" && isSelected;

                  return (
                    <button
                      key={option}
                      type="button"
                      onClick={() => answerSum(option)}
                      aria-pressed={isSelected}
                      className={cn(
                        "flex min-h-16 items-center gap-4 rounded-2xl border-2 px-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#173d2e]/20 sm:min-h-20 sm:px-5",
                        !isSelected && !showCorrect && !showIncorrect && "border-black/8 bg-[#f7f7f2] hover:border-[#173d2e]/30 hover:bg-white",
                        isSelected && !showIncorrect && "border-[#173d2e] bg-[#edf4e9]",
                        showCorrect && "border-emerald-600 bg-emerald-50 text-emerald-950",
                        showIncorrect && "border-red-500 bg-red-50 text-red-950",
                      )}
                    >
                      <kbd className="grid size-9 shrink-0 place-items-center rounded-xl border border-black/10 bg-white text-sm font-bold">
                        {OPTION_LABELS[index]}
                      </kbd>
                      <span className="text-lg font-semibold">{option}</span>
                      {showCorrect && <Check className="ml-auto size-5" aria-hidden="true" />}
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
                    feedback === "correct" ? "bg-emerald-100 text-emerald-950" : "bg-red-100 text-red-950",
                  )}
                >
                  {feedback === "correct" ? <Check className="size-5 shrink-0" aria-hidden="true" /> : <X className="size-5 shrink-0" aria-hidden="true" />}
                  {feedback === "correct" ? "Correct. Moving to the counting challenge." : "Not quite. Choose another answer."}
                </div>
              )}
            </div>
          </div>
        ) : (
          <form onSubmit={verifyNumber}>
            <div className="rounded-[1.5rem] bg-[#173d2e] px-6 py-7 text-white sm:px-8 sm:py-9">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#dfff77]">
                Count in sequence
              </p>
              <p className="mt-2 text-sm text-white/60">Enter each number from 1 through 7, one at a time.</p>
              <div className="mt-6 flex min-h-16 flex-wrap items-center justify-center gap-2 rounded-2xl bg-[#dfff77] p-3 text-xl font-semibold text-[#173d2e] sm:text-2xl">
                {sequence.length > 0 ? sequence.map((number) => <span key={number}>{number},</span>) : <span className="text-base font-medium">Your sequence will appear here</span>}
                <span className="rounded-lg border-2 border-dashed border-[#173d2e]/40 px-3 py-1">?</span>
              </div>
            </div>
            <label htmlFor="next-number" className="mt-5 block text-sm font-semibold text-black/70">
              Next number
            </label>
            <div className="mt-2 flex flex-col gap-3 sm:flex-row">
              <input
                id="next-number"
                name="next-number"
                type="number"
                min="1"
                max="7"
                inputMode="numeric"
                autoFocus
                aria-describedby="count-feedback"
                className="h-12 min-w-0 flex-1 rounded-xl border-2 border-black/10 bg-[#f7f7f2] px-4 text-lg font-semibold outline-none transition focus:border-[#173d2e] focus:ring-4 focus:ring-[#173d2e]/15"
              />
              <Button type="submit" className="h-12 bg-[#173d2e] px-5 text-white hover:bg-[#245a43]">
                Verify number
              </Button>
            </div>
            <FeedbackMessage feedback={feedback} id="count-feedback" correctText={nextNumber === LAST_NUMBER ? "Correct. You counted all the way to 7." : "Correct. Enter the next number."} incorrectText={`Not quite. Enter ${nextNumber} next.`} />
          </form>
        )}
      </div>
    </section>
  );
}

function GameHeading() {
  return (
    <div className="mb-7 text-center">
      <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#42604f]">Numerical reasoning</p>
      <h1 id="game-title" className="mt-2 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl">
        Sum &amp; Count
      </h1>
      <p className="mt-2 text-sm text-black/55 sm:text-base">Add randomized numbers, then count from 1 to 7 in sequence.</p>
    </div>
  );
}

function FeedbackMessage({
  feedback,
  id,
  correctText,
  incorrectText,
}: {
  feedback: Feedback;
  id: string;
  correctText: string;
  incorrectText: string;
}) {
  return (
    <div id={id} className="mt-5 min-h-16" aria-live="polite">
      {feedback && (
        <div
          className={cn(
            "flex min-h-16 items-center gap-3 rounded-2xl px-4 py-3 text-sm font-semibold sm:px-5",
            feedback === "correct" ? "bg-emerald-100 text-emerald-950" : "bg-red-100 text-red-950",
          )}
        >
          {feedback === "correct" ? <Check className="size-5 shrink-0" aria-hidden="true" /> : <X className="size-5 shrink-0" aria-hidden="true" />}
          {feedback === "correct" ? correctText : incorrectText}
        </div>
      )}
    </div>
  );
}
