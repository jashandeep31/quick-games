"use client";

import { ChoiceGame, type ChoiceQuestion } from "@/components/games/choice-game";
import { shuffle } from "@/lib/alphabet-games";
import { randomCurrencyRecordExcept, wrongCurrencies } from "@/lib/currency-games";

const QUESTION_COUNT = 10;

const INITIAL_QUESTION: ChoiceQuestion = {
  prompt: "Japan",
  promptAriaLabel: "Country Japan",
  correctAnswer: "Japanese yen",
  options: ["Chinese yuan", "Japanese yen", "South Korean won", "Thai baht"],
  explanation: "Japan uses the Japanese yen.",
};

function createQuestion(previousQuestion: ChoiceQuestion): ChoiceQuestion {
  const record = randomCurrencyRecordExcept(previousQuestion.prompt);
  const options = shuffle([record.currency, ...wrongCurrencies(record.currency)]);

  return {
    prompt: record.country,
    promptAriaLabel: `Country ${record.country}`,
    correctAnswer: record.currency,
    options,
    explanation: `${record.country} uses the ${record.currency}.`,
  };
}

export function CurrencyGame() {
  return (
    <ChoiceGame
      title="Currency Game"
      description="Match each country with its correct currency."
      category="World knowledge"
      promptLabel="Find the currency"
      promptHint="Choose the currency used by the country shown"
      optionPrefix="Currency"
      questionCount={QUESTION_COUNT}
      initialQuestion={INITIAL_QUESTION}
      createQuestion={createQuestion}
    />
  );
}
