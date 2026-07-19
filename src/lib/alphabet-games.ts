export const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";

export function letterForPosition(position: number) {
  return ALPHABET[position - 1];
}

export function shuffle<T>(items: T[]) {
  const shuffled = [...items];

  for (let index = shuffled.length - 1; index > 0; index -= 1) {
    const randomIndex = Math.floor(Math.random() * (index + 1));
    [shuffled[index], shuffled[randomIndex]] = [
      shuffled[randomIndex],
      shuffled[index],
    ];
  }

  return shuffled;
}

export function randomPositionExcept(excludedPosition: number) {
  const positions = Array.from({ length: 26 }, (_, index) => index + 1).filter(
    (position) => position !== excludedPosition,
  );

  return positions[Math.floor(Math.random() * positions.length)];
}

export function wrongPositions(correctPosition: number) {
  return shuffle(
    Array.from({ length: 26 }, (_, index) => index + 1).filter(
      (position) => position !== correctPosition,
    ),
  ).slice(0, 3);
}
