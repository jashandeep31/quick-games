"use client";

import { ChoiceGame, type ChoiceQuestion } from "@/components/games/choice-game";
import { shuffle } from "@/lib/alphabet-games";
import {
  randomCountryCapitalExcept,
  wrongCapitals,
} from "@/lib/country-capitals";

const QUESTION_COUNT = 10;

const INITIAL_QUESTION: ChoiceQuestion = {
  prompt: "France",
  promptAriaLabel: "Country France",
  correctAnswer: "Paris",
  options: ["Berlin", "Madrid", "Paris", "Rome"],
  explanation: "Paris is the capital city of France.",
};

function createQuestion(previousQuestion: ChoiceQuestion): ChoiceQuestion {
  const record = randomCountryCapitalExcept(previousQuestion.prompt);
  const options = shuffle([record.capital, ...wrongCapitals(record.capital)]);

  return {
    prompt: record.country,
    promptAriaLabel: `Country ${record.country}`,
    correctAnswer: record.capital,
    options,
    explanation: `${record.capital} is the capital city of ${record.country}.`,
  };
}

export function CountryCapitalsGame() {
  return (
    <ChoiceGame
      title="Country Capitals Game"
      description="Match each country with its correct capital city."
      category="World knowledge"
      promptLabel="Find the capital"
      promptHint="Choose the capital city of the country shown"
      optionPrefix="Capital"
      questionCount={QUESTION_COUNT}
      initialQuestion={INITIAL_QUESTION}
      createQuestion={createQuestion}
    />
  );
}
