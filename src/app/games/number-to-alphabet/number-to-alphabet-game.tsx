"use client";

import { ChoiceGame, type ChoiceQuestion } from "@/components/games/choice-game";
import {
  letterForPosition,
  randomPositionExcept,
  shuffle,
  wrongPositions,
} from "@/lib/alphabet-games";

const INITIAL_QUESTION: ChoiceQuestion = {
  prompt: "7",
  promptAriaLabel: "Position 7",
  correctAnswer: "G",
  options: ["E", "G", "I", "L"],
  explanation: "The letter at position 7 is G.",
};

function createQuestion(previousQuestion: ChoiceQuestion): ChoiceQuestion {
  const position = randomPositionExcept(Number(previousQuestion.prompt));
  const letter = letterForPosition(position);
  const options = shuffle([position, ...wrongPositions(position)]).map(letterForPosition);

  return {
    prompt: String(position),
    promptAriaLabel: `Position ${position}`,
    correctAnswer: letter,
    options,
    explanation: `The letter at position ${position} is ${letter}.`,
  };
}

export function NumberToAlphabetGame() {
  return (
    <ChoiceGame
      title="Number to Letter"
      description="Choose the letter that belongs at the shown alphabet position."
      promptLabel="Find the letter"
      promptHint="1 = A, 2 = B, 3 = C..."
      initialQuestion={INITIAL_QUESTION}
      createQuestion={createQuestion}
    />
  );
}
