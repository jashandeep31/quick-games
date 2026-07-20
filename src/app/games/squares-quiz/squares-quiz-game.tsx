"use client";

import { ChoiceGame, type ChoiceQuestion } from "@/components/games/choice-game";
import { shuffle } from "@/lib/alphabet-games";

const QUESTION_COUNT = 10;

const INITIAL_QUESTION: ChoiceQuestion = {
  prompt: "12² = ?",
  promptAriaLabel: "12 squared equals what?",
  correctAnswer: "144",
  options: ["121", "132", "144", "156"],
  explanation: "12² = 12 × 12 = 144.",
};

type Power = "square" | "cube";

function randomInteger(minimum: number, maximum: number) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function createQuestion(previousQuestion: ChoiceQuestion): ChoiceQuestion {
  const previousNumber = Number(previousQuestion.prompt.match(/^\d+/)?.[0]);
  const power: Power = previousQuestion.prompt.includes("²") ? "cube" : "square";
  const maximum = power === "square" ? 30 : 12;
  let number = randomInteger(1, maximum);

  while (number === previousNumber) {
    number = randomInteger(1, maximum);
  }

  const exponent = power === "square" ? 2 : 3;
  const correctAnswer = number ** exponent;
  const distractors = shuffle([-2, -1, 1, 2, 3].map((offset) => (number + offset) ** exponent)).filter(
    (answer, index, answers) => answer !== correctAnswer && answers.indexOf(answer) === index,
  );
  const options = shuffle([correctAnswer, ...distractors.slice(0, 3)]).map(String);
  const symbol = power === "square" ? "²" : "³";
  const word = power === "square" ? "squared" : "cubed";
  const multiplication = Array.from({ length: exponent }, () => number).join(" × ");

  return {
    prompt: `${number}${symbol} = ?`,
    promptAriaLabel: `${number} ${word} equals what?`,
    correctAnswer: String(correctAnswer),
    options,
    explanation: `${number}${symbol} = ${multiplication} = ${correctAnswer}.`,
  };
}

export function SquaresAndCubesQuizGame() {
  return (
    <ChoiceGame
      title="Squares & Cubes Quiz"
      description="Choose the square or cube of each number."
      category="Numerical reasoning"
      promptLabel="Find the power"
      promptHint="A square uses two factors; a cube uses three"
      optionPrefix="Answer"
      questionCount={QUESTION_COUNT}
      initialQuestion={INITIAL_QUESTION}
      createQuestion={createQuestion}
    />
  );
}
