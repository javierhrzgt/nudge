export interface PositionedItem {
  id: string;
  position: number;
}

export type MoveDirection = "up" | "down";

export function moveItem(
  items: PositionedItem[],
  id: string,
  direction: MoveDirection,
): PositionedItem[] {
  const sortedItems = items.toSorted((a, b) => a.position - b.position);
  const index = sortedItems.findIndex((item) => item.id === id);

  if (index < 0) return [];

  const neighborIndex = direction === "up" ? index - 1 : index + 1;

  if (neighborIndex < 0 || neighborIndex > sortedItems.length - 1) return [];

  const current = sortedItems[index];
  const neighbor = sortedItems[neighborIndex];

  const swapped = [
    { ...current, position: neighbor.position },
    { ...neighbor, position: current.position },
  ];

  return swapped.toSorted((a, b) => a.position - b.position);
}
