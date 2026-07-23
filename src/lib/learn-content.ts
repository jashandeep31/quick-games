import { ALPHABET } from "@/lib/alphabet-games";
import { COUNTRY_CAPITAL_RECORDS } from "@/lib/country-capitals";
import { CURRENCY_RECORDS } from "@/lib/currency-games";

export type LetterPosition = {
  letter: string;
  position: number;
};

export type OppositePair = {
  left: string;
  right: string;
};

export type TimesTable = {
  factor: number;
  products: { multiplier: number; product: number }[];
};

export type PowerRecord = {
  base: number;
  result: number;
};

export const LETTER_POSITIONS: LetterPosition[] = ALPHABET.split("").map(
  (letter, index) => ({
    letter,
    position: index + 1,
  }),
);

export const OPPOSITE_PAIRS: OppositePair[] = Array.from(
  { length: ALPHABET.length / 2 },
  (_, index) => ({
    left: ALPHABET[index],
    right: ALPHABET[ALPHABET.length - 1 - index],
  }),
);

export const TIMES_TABLE_MIN_FACTOR = 7;
export const TIMES_TABLE_MAX_FACTOR = 20;
export const TIMES_TABLE_MAX_MULTIPLIER = 12;

export const TIMES_TABLES: TimesTable[] = Array.from(
  { length: TIMES_TABLE_MAX_FACTOR - TIMES_TABLE_MIN_FACTOR + 1 },
  (_, index) => {
    const factor = TIMES_TABLE_MIN_FACTOR + index;

    return {
      factor,
      products: Array.from(
        { length: TIMES_TABLE_MAX_MULTIPLIER },
        (_, multiplierIndex) => {
          const multiplier = multiplierIndex + 1;
          return { multiplier, product: factor * multiplier };
        },
      ),
    };
  },
);

export const SQUARES: PowerRecord[] = Array.from({ length: 30 }, (_, index) => {
  const base = index + 1;
  return { base, result: base ** 2 };
});

export const CUBES: PowerRecord[] = Array.from({ length: 12 }, (_, index) => {
  const base = index + 1;
  return { base, result: base ** 3 };
});

export const SUM_TIPS: { title: string; description: string }[] = [
  {
    title: "Pair numbers that make ten",
    description:
      "Scan the four numbers for pairs that sum to 10 or 20, like 7 + 13 or 18 + 2. Combining easy pairs first leaves you with fewer, friendlier additions.",
  },
  {
    title: "Add the tens, then the ones",
    description:
      "Split each number into tens and ones. Add all the tens together, then all the ones, then combine. For 18 + 19 + 3 + 20, think 10 + 10 + 0 + 20 = 40 and 8 + 9 + 3 + 0 = 20, giving 60.",
  },
  {
    title: "Round up, then compensate",
    description:
      "Treat numbers near a round value as that round value, then subtract what you added. 19 is 20 − 1, so adding 19 is adding 20 and then taking away 1.",
  },
  {
    title: "Count on from the largest number",
    description:
      "Start with the biggest number in the set and add the smaller ones onto it one at a time. Adding a small number onto a big one is easier than the other way around.",
  },
  {
    title: "Trust your first check",
    description:
      "Once you have an answer, quickly re-add the numbers in a different order. If both passes agree, lock it in instead of second-guessing and losing time.",
  },
];

export { COUNTRY_CAPITAL_RECORDS, CURRENCY_RECORDS };
