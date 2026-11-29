export function movePlanItem<T extends { orderIndex: number }>(
  items: T[],
  from: number,
  to: number
): T[] {
  if (
    !Number.isInteger(from) ||
    !Number.isInteger(to) ||
    from < 0 ||
    to < 0 ||
    from >= items.length ||
    to >= items.length ||
    from === to
  )
    return items;
  const next = [...items];
  next.splice(to, 0, next.splice(from, 1)[0]);
  return next.map((item, index) => ({ ...item, orderIndex: index + 1 }));
}

export function getCeremonyPhases(
  ...collections: { phase?: string | null }[][]
): string[] {
  const phases = new Map<string, string>();
  for (const item of collections.flat()) {
    const phase = item.phase?.trim() || "Puncak Acara";
    if (!phases.has(phase.toLowerCase()))
      phases.set(phase.toLowerCase(), phase);
  }
  return phases.size ? [...phases.values()] : ["Puncak Acara"];
}
