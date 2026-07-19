"use client";

import { useEffect, useEffectEvent, useRef, useState } from "react";
import { Check, Clock3, RotateCcw, X } from "lucide-react";

import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export type ChoiceQuestion = {
  prompt: string;
  promptAriaLabel: string;
  correctAnswer: string;
  options: string[];
  explanation: string;
};

type ChoiceGameProps = {
  title: string;
  description: string;
  promptLabel: string;
  promptHint: string;
  optionPrefix?: string;
  initialQuestion: ChoiceQuestion;
  createQuestion: (previousQuestion: ChoiceQuestion) => ChoiceQuestion;
};

const OPTION_LABELS = ["A", "B", "C", "D"];

export function ChoiceGame({
  title,
  description,
  promptLabel,
  promptHint,
  optionPrefix,
  initialQuestion,
  createQuestion,
}: ChoiceGameProps) {
  const [question, setQuestion] = useState(initialQuestion);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [answered, setAnswered] = useState(false);
  const [elapsedMilliseconds, setElapsedMilliseconds] = useState(0);
  const startedAt = useRef<number | null>(null);

  const isCorrect = answered && selectedAnswer === question.correctAnswer;

  function answerQuestion(answer: string) {
    if (!answered) {
      if (startedAt.current !== null) {
        setElapsedMilliseconds(performance.now() - startedAt.current);
      }
      setSelectedAnswer(answer);
      setAnswered(true);
    }
  }

  function handleNextQuestion() {
    setQuestion(createQuestion(question));
    setSelectedAnswer(null);
    setAnswered(false);
    setElapsedMilliseconds(0);
    startedAt.current = null;
  }

  const handleKeyDown = useEffectEvent((event: KeyboardEvent) => {
    if (event.repeat) {
      return;
    }

    if (answered && event.key === "Enter") {
      event.preventDefault();
      handleNextQuestion();
      return;
    }

    const optionIndex = ["a", "b", "c", "d"].indexOf(event.key.toLowerCase());

    if (!answered && optionIndex !== -1) {
      event.preventDefault();
      answerQuestion(question.options[optionIndex]);
    }
  });

  useEffect(() => {
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  useEffect(() => {
    if (answered) {
      return;
    }

    startedAt.current = performance.now();
    const timer = window.setInterval(() => {
      if (startedAt.current !== null) {
        setElapsedMilliseconds(performance.now() - startedAt.current);
      }
    }, 100);

    return () => window.clearInterval(timer);
  }, [question, answered]);

  return (
    <section className="w-full max-w-2xl" aria-labelledby="game-title">
      <div className="mb-7 text-center">
        <div className="flex items-center justify-center gap-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#42604f]">
            Verbal reasoning
          </p>
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 font-mono text-xs font-semibold tabular-nums",
              answered
                ? "border-black/10 bg-white/60 text-black/55"
                : "border-[#173d2e]/15 bg-[#dfff77]/55 text-[#173d2e]",
            )}
            aria-label={`${answered ? "Response time" : "Elapsed time"}: ${(elapsedMilliseconds / 1000).toFixed(1)} seconds`}
          >
            <Clock3 className="size-3.5" aria-hidden="true" />
            {(elapsedMilliseconds / 1000).toFixed(1)}s
          </span>
        </div>
        <h1
          id="game-title"
          className="mt-2 text-3xl font-semibold tracking-[-0.04em] sm:text-4xl"
        >
          {title}
        </h1>
        <p className="mt-2 text-sm text-black/55 sm:text-base">{description}</p>
      </div>

      <div className="rounded-[2rem] border border-black/10 bg-white/85 p-5 shadow-[0_30px_90px_-48px_rgba(23,61,46,0.55)] backdrop-blur sm:p-8">
        <div className="flex items-center justify-between rounded-[1.5rem] bg-[#173d2e] px-6 py-7 text-white sm:px-8 sm:py-9">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#dfff77]">
              {promptLabel}
            </p>
            <p className="mt-2 text-sm text-white/60">{promptHint}</p>
          </div>
          <div
            className="grid size-24 place-items-center rounded-3xl bg-[#dfff77] text-6xl font-semibold text-[#173d2e] shadow-[inset_0_-5px_0_rgba(23,61,46,0.13)] sm:size-28 sm:text-7xl"
            aria-label={question.promptAriaLabel}
          >
            {question.prompt}
          </div>
        </div>

        <fieldset className="mt-5" disabled={answered}>
          <legend className="sr-only">Choose the correct answer</legend>
          <div className="grid gap-3 sm:grid-cols-2">
            {question.options.map((option, index) => {
              const isSelected = selectedAnswer === option;
              const isCorrectOption = option === question.correctAnswer;
              const showCorrect = answered && isCorrectOption;
              const showIncorrect = answered && isSelected && !isCorrectOption;

              return (
                <button
                  key={option}
                  type="button"
                  onClick={() => answerQuestion(option)}
                  onKeyDown={(event) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                    }
                  }}
                  aria-pressed={isSelected}
                  className={cn(
                    "flex min-h-16 items-center gap-4 rounded-2xl border-2 px-4 text-left transition-colors focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#173d2e]/20 disabled:cursor-default sm:min-h-20 sm:px-5",
                    !answered && !isSelected &&
                      "border-black/8 bg-[#f7f7f2] hover:border-[#173d2e]/30 hover:bg-white",
                    !answered && isSelected && "border-[#173d2e] bg-[#edf4e9]",
                    showCorrect && "border-emerald-600 bg-emerald-50 text-emerald-950",
                    showIncorrect && "border-red-500 bg-red-50 text-red-950",
                    answered && !showCorrect && !showIncorrect &&
                      "border-black/5 bg-[#f7f7f2] text-black/35",
                  )}
                >
                  <kbd
                    className={cn(
                      "grid size-9 shrink-0 place-items-center rounded-xl border text-sm font-bold",
                      !answered && isSelected
                        ? "border-[#173d2e] bg-[#173d2e] text-white"
                        : "border-black/10 bg-white",
                      showCorrect && "border-emerald-600 bg-emerald-600 text-white",
                      showIncorrect && "border-red-500 bg-red-500 text-white",
                    )}
                  >
                    {OPTION_LABELS[index]}
                  </kbd>
                  <span className="text-lg font-semibold">
                    {optionPrefix ? `${optionPrefix} ${option}` : option}
                  </span>
                  {showCorrect && <Check className="ml-auto size-5" aria-hidden="true" />}
                  {showIncorrect && <X className="ml-auto size-5" aria-hidden="true" />}
                </button>
              );
            })}
          </div>
        </fieldset>

        <div className="mt-5 min-h-16" aria-live="polite">
          {answered ? (
            <div
              className={cn(
                "flex min-h-16 items-center justify-between gap-4 rounded-2xl px-4 py-3 sm:px-5",
                isCorrect ? "bg-emerald-100 text-emerald-950" : "bg-red-100 text-red-950",
              )}
            >
              <div>
                <p className="font-semibold">{isCorrect ? "Correct!" : "Not quite."}</p>
                <p className="text-sm opacity-75">{question.explanation}</p>
              </div>
              <Button
                type="button"
                onClick={handleNextQuestion}
                onKeyDown={(event) => {
                  if (event.key === "Enter") {
                    event.preventDefault();
                  }
                }}
                className="shrink-0 bg-[#173d2e] text-white hover:bg-[#245a43]"
              >
                <RotateCcw data-icon="inline-start" aria-hidden="true" />
                Next question
                <kbd className="ml-1 rounded border border-white/25 px-1.5 py-0.5 text-[10px]">
                  Enter
                </kbd>
              </Button>
            </div>
          ) : (
            <div className="flex min-h-16 items-center justify-center rounded-2xl border border-dashed border-black/15 bg-[#f7f7f2] px-4 text-center text-sm text-black/55">
              Press{" "}
              <kbd className="mx-1 rounded-md border border-black/15 bg-white px-2 py-1 font-semibold text-black">
                A
              </kbd>
              <kbd className="mr-1 rounded-md border border-black/15 bg-white px-2 py-1 font-semibold text-black">
                B
              </kbd>
              <kbd className="mr-1 rounded-md border border-black/15 bg-white px-2 py-1 font-semibold text-black">
                C
              </kbd>
              or{" "}
              <kbd className="ml-1 rounded-md border border-black/15 bg-white px-2 py-1 font-semibold text-black">
                D
              </kbd>
              to answer
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
