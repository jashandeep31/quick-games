"use client";

import { ChoiceGame, type ChoiceQuestion } from "@/components/games/choice-game";
import { shuffle } from "@/lib/alphabet-games";

const QUESTION_COUNT = 10;

const INITIAL_QUESTION: ChoiceQuestion = {
  prompt: "11 × 10 = ?",
  promptAriaLabel: "11 times 10 equals what?",
  correctAnswer: "110",
  options: ["99", "110", "121", "100"],
  explanation: "11 × 10 = 110.",
};

function randomInteger(minimum: number, maximum: number) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function createQuestion(previousQuestion: ChoiceQuestion): ChoiceQuestion {
  const previousFactors = previousQuestion.prompt.match(/^(\d+) × (\d+)/);
  let firstFactor = randomInteger(7, 20);
  let secondFactor = randomInteger(1, 12);

  while (
    previousFactors &&
    firstFactor === Number(previousFactors[1]) &&
    secondFactor === Number(previousFactors[2])
  ) {
    firstFactor = randomInteger(7, 20);
    secondFactor = randomInteger(1, 12);
  }

  const correctAnswer = firstFactor * secondFactor;
  const distractors = shuffle([
    correctAnswer + firstFactor,
    correctAnswer - firstFactor,
    correctAnswer + secondFactor,
    correctAnswer - secondFactor,
    correctAnswer + 10,
    correctAnswer - 10,
    correctAnswer + 20,
    correctAnswer - 20,
  ]).filter((answer, index, answers) => answer > 0 && answers.indexOf(answer) === index);

  const options = shuffle([correctAnswer, ...distractors.slice(0, 3)]).map(String);

  return {
    prompt: `${firstFactor} × ${secondFactor} = ?`,
    promptAriaLabel: `${firstFactor} times ${secondFactor} equals what?`,
    correctAnswer: String(correctAnswer),
    options,
    explanation: `${firstFactor} × ${secondFactor} = ${correctAnswer}.`,
  };
}

export function MultiplicationQuizGame() {
  return (
    <ChoiceGame
      title="Multiplication Quiz"
      description="Choose the correct product from the 7 to 20 times tables."
      category="Numerical reasoning"
      promptLabel="Solve the multiplication"
      promptHint="Tables from 7 × 1 through 20 × 12"
      optionPrefix="Answer"
      questionCount={QUESTION_COUNT}
      initialQuestion={INITIAL_QUESTION}
      createQuestion={createQuestion}
    />
  );
}
