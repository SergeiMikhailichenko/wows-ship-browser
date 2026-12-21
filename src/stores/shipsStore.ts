import { computed, ref, shallowRef, onScopeDispose } from 'vue';
import { defineStore } from 'pinia';

import type { Ship } from '@/types/ships';
import type { Nation } from '@/types/nations';
import type { ShipTypeItem } from '@/types/shipTypes';
import type { Sort, Language } from '@/types/common';
import { loadCatalog } from '@/api/shipsApi';
import { indexShip, selectShips } from './catalog';
import { translations } from '@/locales';

export const useShipsStore = defineStore('shipsStore', () => {
    // State
    const loading = ref<boolean>(false);
    const failed = ref(false);

    // Catalog rows are immutable. Replace the array to rebuild the search index.
    const ships = shallowRef<Ship[]>([]);
    const nations = ref<Nation[]>([]);
    const shipTypes = ref<ShipTypeItem[]>([]);
    const mediaPath = ref<string>('');

    const selectedLanguage = ref<Language>('en');
    const selectedSort = ref<Sort>('asc');

    const selectedNation = ref<string[]>([]);
    const selectedType = ref<string[]>([]);
    const selectedLevel = ref<number[]>([]);

    const shipSearch = ref<string>('');

    const isSidebarOpen = ref<boolean>(false);

    const error = computed(() => failed.value ? translations[selectedLanguage.value].loadError : null);
    const index = computed(() => ships.value.map(indexShip));
    const typeKeys = computed(() => new Set(shipTypes.value.map(type => type.key)));
    const selection = computed(() => selectShips(index.value, typeKeys.value, {
        nations: selectedNation.value,
        types: selectedType.value,
        levels: selectedLevel.value,
        query: shipSearch.value,
    }));
    const filterCounts = computed(() => selection.value.counts);
    const filteredShips = computed(() => {
        const direction = selectedSort.value === 'asc' ? 1 : -1;
        return [...selection.value.matches].sort((a, b) => direction * (a.level - b.level));
    });
    const activeFiltersCount = computed(() =>
        selectedNation.value.length + selectedType.value.length +
        selectedLevel.value.length + Number(Boolean(shipSearch.value.trim()))
    );

    let current: AbortController | undefined;
    onScopeDispose(() => current?.abort());

    async function initialize() {
        current?.abort();
        const attempt = new AbortController();
        current = attempt;
        loading.value = true;
        failed.value = false;
        try {
            const catalog = await loadCatalog(attempt.signal);
            if (attempt.signal.aborted) return;
            ships.value = catalog.ships;
            nations.value = catalog.nations;
            shipTypes.value = catalog.shipTypes;
            mediaPath.value = catalog.mediaPath;
        } catch {
            if (attempt.signal.aborted) return;
            attempt.abort();
            failed.value = true;
        } finally {
            if (current === attempt) {
                current = undefined;
                loading.value = false;
            }
        }
    }

    // Filters
    function resetAllFilters() {
        selectedNation.value = [];
        selectedType.value = [];
        selectedLevel.value = [];
        shipSearch.value = '';
    }

    function toggleNations(nation: string) {
        if (selectedNation.value.includes(nation)) {
            selectedNation.value = selectedNation.value.filter(item => item !== nation);
        } else {
            selectedNation.value.push(nation);
        }
    }

    function toggleType(type: string) {
        if (selectedType.value.includes(type)) {
            selectedType.value = selectedType.value.filter(item => item !== type);
        } else {
            selectedType.value.push(type);
        }
    }

    function toggleLevel(level: number) {
        if (selectedLevel.value.includes(level)) {
            selectedLevel.value = selectedLevel.value.filter(item => item !== level);
        } else {
            selectedLevel.value.push(level);
        }
    }

    // UI
    function toggleSidebar() {
        isSidebarOpen.value = !isSidebarOpen.value;
    }

    // Settings
    function setLanguage(language: Language) {
        selectedLanguage.value = language;
    }

    function setSort(sort: Sort) {
        selectedSort.value = sort;
    }

    return {
        // State
        ships,
        nations,
        shipTypes,
        mediaPath,

        loading,
        error,

        selectedLanguage,
        selectedSort,

        selectedNation,
        selectedType,
        selectedLevel,
        shipSearch,

        isSidebarOpen,

        // Computed
        filteredShips,
        activeFiltersCount,
        filterCounts,

        // Loading
        initialize,

        // Filters
        resetAllFilters,
        toggleNations,
        toggleType,
        toggleLevel,

        // UI
        toggleSidebar,

        // Settings
        setLanguage,
        setSort,
    };
});
