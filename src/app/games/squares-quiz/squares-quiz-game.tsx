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

function randomInteger(minimum: number, maximum: number) {
  return Math.floor(Math.random() * (maximum - minimum + 1)) + minimum;
}

function createQuestion(previousQuestion: ChoiceQuestion): ChoiceQuestion {
  const previousNumber = Number(previousQuestion.prompt.match(/^\d+/)?.[0]);
  let number = randomInteger(1, 30);

  while (number === previousNumber) {
    number = randomInteger(1, 30);
  }

  const correctAnswer = number * number;
  const distractors = shuffle([-2, -1, 1, 2, 3].map((offset) => (number + offset) ** 2)).filter(
    (answer, index, answers) => answer !== correctAnswer && answers.indexOf(answer) === index,
  );
  const options = shuffle([correctAnswer, ...distractors.slice(0, 3)]).map(String);

  return {
    prompt: `${number}² = ?`,
    promptAriaLabel: `${number} squared equals what?`,
    correctAnswer: String(correctAnswer),
    options,
    explanation: `${number}² = ${number} × ${number} = ${correctAnswer}.`,
  };
}

export function SquaresQuizGame() {
  return (
    <ChoiceGame
      title="Squares Quiz"
      description="Choose the square of each number from 1 to 30."
      category="Numerical reasoning"
      promptLabel="Find the square"
      promptHint="A square is a number multiplied by itself"
      optionPrefix="Answer"
      questionCount={QUESTION_COUNT}
      initialQuestion={INITIAL_QUESTION}
      createQuestion={createQuestion}
    />
  );
}
