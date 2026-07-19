"use client";

import { ChoiceGame, type ChoiceQuestion } from "@/components/games/choice-game";
import {
  letterForPosition,
  randomPositionExcept,
  shuffle,
  wrongPositions,
} from "@/lib/alphabet-games";

const INITIAL_QUESTION: ChoiceQuestion = {
  prompt: "G",
  promptAriaLabel: "Letter G",
  correctAnswer: "7",
  options: ["5", "7", "9", "12"],
  explanation: "G is position 7 in the alphabet.",
};

function createQuestion(previousQuestion: ChoiceQuestion): ChoiceQuestion {
  const previousPosition = previousQuestion.prompt.charCodeAt(0) - 64;
  const position = randomPositionExcept(previousPosition);
  const letter = letterForPosition(position);
  const options = shuffle([position, ...wrongPositions(position)]).map(String);

  return {
    prompt: letter,
    promptAriaLabel: `Letter ${letter}`,
    correctAnswer: String(position),
    options,
    explanation: `${letter} is position ${position} in the alphabet.`,
  };
}

export function AlphabetPositionGame() {
  return (
    <ChoiceGame
      title="Alphabet Position"
      description="Choose the position of the letter in the English alphabet."
      promptLabel="Find its place"
      promptHint="A = 1, B = 2, C = 3..."
      optionPrefix="Position"
      initialQuestion={INITIAL_QUESTION}
      createQuestion={createQuestion}
    />
  );
}
