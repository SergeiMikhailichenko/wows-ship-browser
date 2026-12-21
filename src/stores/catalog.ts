import type { Ship } from '@/types/ships';

interface Filters {
  nations: string[];
  types: string[];
  levels: number[];
  query: string;
}

export function indexShip(ship: Ship) {
  const terms = [ship.name, ...ship.tags, ...Object.values(ship.localization.mark)];
  return { ship, terms: terms.map(term => term.toLowerCase()) };
}

export function selectShips(
  index: ReturnType<typeof indexShip>[],
  typeKeys: Set<string>,
  filters: Filters,
) {
  const query = filters.query.trim().toLowerCase();
  const matches: Ship[] = [];
  const types: Record<string, number> = Object.create(null);
  const nations: Record<string, number> = Object.create(null);

  for (const { ship, terms } of index) {
    if (filters.levels.length && !filters.levels.includes(ship.level)) continue;
    if (query && !terms.some(term => term.includes(query))) continue;

    const nationMatch = !filters.nations.length || filters.nations.includes(ship.nation);
    const typeMatch = !filters.types.length || ship.tags.some(tag => filters.types.includes(tag));

    // Each facet ignores its own selection so alternatives stay discoverable.
    if (typeMatch) nations[ship.nation] = (nations[ship.nation] ?? 0) + 1;
    if (nationMatch) {
      for (const tag of ship.tags) {
        if (typeKeys.has(tag)) types[tag] = (types[tag] ?? 0) + 1;
      }
    }
    if (nationMatch && typeMatch) matches.push(ship);
  }
  return { matches, counts: { types, nations } };
}
