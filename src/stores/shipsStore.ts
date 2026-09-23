import { computed, ref } from 'vue';
import { defineStore } from 'pinia';

import type { Ship } from '@/types/ships';
import type { Nation } from '@/types/nations';
import type { ShipTypeItem } from '@/types/shipTypes';
import type { Sort, Language } from '@/types/common';
import { 
    getShips, 
    getNations, 
    getShipTypes, 
    getMediaPath 
} from '@/api/shipsApi';

export const useShipsStore = defineStore('shipsStore', () => {
    // State
    const loading = ref<boolean>(false);
    const error = ref<string | null>(null);

    const ships = ref<Ship[]>([]);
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
    
    const shipTypeKeys = ref<string[]>([]);

    // Computed
    const filteredShips = computed(() => {
        return ships.value
            .filter((ship) => {
                const nationMatch = selectedNation.value.length === 0 || selectedNation.value.includes(ship.nation);
                
                const typeMatch = selectedType.value.length === 0 || ship.tags.some(tag => selectedType.value.includes(tag));
                
                const levelMatch = selectedLevel.value.length === 0 || selectedLevel.value.includes(ship.level);
                
                const textMatch = shipSearch.value === '' || 
                    ship.tags.some(tag => tag.toLowerCase().includes(shipSearch.value?.toLowerCase())) ||
                    ship.name.toLowerCase().includes(shipSearch.value.toLowerCase()) ||
                    Object.values(ship.localization.mark).some(mark => mark.toLowerCase().includes(shipSearch.value?.toLowerCase()))

                return nationMatch && typeMatch && levelMatch && textMatch;
            })
            .sort((a, b) => {
                if (selectedSort.value === 'desc') {
                    return b.level - a.level;
                }
            return a.level - b.level;
        });
    });

    const activeFiltersCount = computed(() => {
        return (
            selectedNation.value.length +
            selectedType.value.length +
            selectedLevel.value.length +
            (shipSearch.value ? 1 : 0)
        );
    });

    const filterCounts = computed(() => {
        const types: Record<string, number> = {};
        const nations: Record<string, number> = {};

        filterShips('type').forEach((ship) => {
            ship.tags.forEach((tag) => {
                if (shipTypeKeys.value.includes(tag)) {
                    types[tag] = (types[tag] || 0) + 1;
                }
            });
        });

        filterShips('nation').forEach((ship) => {
            nations[ship.nation] = (nations[ship.nation] || 0) + 1;
        });

        return {
            types: types,
            nations: nations,
        };
    });

    // Data loading
    async function fetchShips() {
        const response = await getShips();
        ships.value = Object.values(response.data);
    }
    
    async function fetchNations() {
        const response = await getNations();
        nations.value = response.data;
    }
    
    async function fetchShipTypes() {
        const response = await getShipTypes();
        shipTypes.value = Object.entries(response.data)
            .map(([key, type]) => ({
                key,
                ...type,
            }))
            .sort((a, b) => a.sort_order - b.sort_order);

        shipTypeKeys.value = shipTypes.value.map(type => type.key);
    }

    async function fetchMediaPath() {
        const response = await getMediaPath();
        mediaPath.value = response.data;
    }
    
    async function initialize() {
        loading.value = true;
        error.value = null;
        try {
          await Promise.all([
            fetchShips(),
            fetchNations(),
            fetchShipTypes(),
            fetchMediaPath(),
          ]);
        } catch (err) {
          console.error(err);
          error.value = 'Failed to load data';
        } finally {
          loading.value = false;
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

    function filterShips(
        exclude?: 'nation' | 'type' | 'level'
    ) {
        return ships.value.filter((ship) => {
            const nationMatch =
                exclude === 'nation' ||
                selectedNation.value.length === 0 ||
                selectedNation.value.includes(ship.nation);

            const typeMatch =
                exclude === 'type' ||
                selectedType.value.length === 0 ||
                ship.tags.some(tag => selectedType.value.includes(tag));

            const levelMatch =
                exclude === 'level' ||
                selectedLevel.value.length === 0 ||
                selectedLevel.value.includes(ship.level);

            const textMatch =
                shipSearch.value === '' ||
                ship.tags.some(tag =>
                    tag.toLowerCase().includes(shipSearch.value.toLowerCase())
                ) ||
                ship.name.toLowerCase().includes(shipSearch.value.toLowerCase()) ||
                Object.values(ship.localization.mark).some(mark =>
                    mark.toLowerCase().includes(shipSearch.value.toLowerCase())
                );

            return nationMatch && typeMatch && levelMatch && textMatch;
        });
    };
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