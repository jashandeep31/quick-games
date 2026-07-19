"use client";

import { ChoiceGame, type ChoiceQuestion } from "@/components/games/choice-game";
import {
  letterForPosition,
  randomPositionExcept,
  shuffle,
  wrongPositions,
} from "@/lib/alphabet-games";

const INITIAL_QUESTION: ChoiceQuestion = {
  prompt: "B",
  promptAriaLabel: "Letter B",
  correctAnswer: "Y",
  options: ["W", "Y", "T", "Z"],
  explanation: "B and Y are opposite letters.",
};

function createQuestion(previousQuestion: ChoiceQuestion): ChoiceQuestion {
  const previousPosition = previousQuestion.prompt.charCodeAt(0) - 64;
  const position = randomPositionExcept(previousPosition);
  const oppositePosition = 27 - position;
  const letter = letterForPosition(position);
  const oppositeLetter = letterForPosition(oppositePosition);
  const options = shuffle([oppositePosition, ...wrongPositions(oppositePosition)]).map(
    letterForPosition,
  );

  return {
    prompt: letter,
    promptAriaLabel: `Letter ${letter}`,
    correctAnswer: oppositeLetter,
    options,
    explanation: `${letter} and ${oppositeLetter} are opposite letters.`,
  };
}

export function OppositeAlphabetGame() {
  return (
    <ChoiceGame
      title="Opposite Alphabet"
      description="Choose the letter at the opposite end of the alphabet."
      promptLabel="Find its opposite"
      promptHint="A ↔ Z, B ↔ Y, C ↔ X..."
      initialQuestion={INITIAL_QUESTION}
      createQuestion={createQuestion}
    />
  );
}
