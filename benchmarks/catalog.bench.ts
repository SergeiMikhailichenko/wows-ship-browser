import { createPinia, setActivePinia } from 'pinia'
import { bench, describe } from 'vitest'
import { useShipsStore } from '@/stores/shipsStore'
import type { Ship } from '@/types/ships'

// Only fields read by the selectors are needed. No network, images or timers.
const fleet = Array.from({ length: 2000 }, (_, i) => ({
  name: 'id_' + i,
  level: 1 + i % 10,
  tags: [i % 3 ? 'Cruiser' : 'Destroyer'],
  nation: 'nation_' + i % 7,
  localization: { mark: Object.fromEntries(
    Array.from({ length: 19 }, (_, j) => ['locale_' + j, 'Ship ' + i + '-' + j])
  ) }
})) as Ship[]

describe('2,000 ships, 19 localised names each', () => {
  setActivePinia(createPinia())
  const store = useShipsStore()
  store.ships = fleet
  store.selectedType = ['Cruiser']
  bench('alternate search and read sorted results + facets', () => {
    store.shipSearch = store.shipSearch === 'ship 10' ? 'ship 11' : 'ship 10'
    void store.filteredShips.length
    void store.filterCounts.nations
  }, { time: 750, iterations: 15 })
})
