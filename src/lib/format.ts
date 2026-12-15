/** "1 card", "0 cards", "3 cards". */
export function cardCountLabel(count: number): string {
  return `${count} ${count === 1 ? "card" : "cards"}`;
}
