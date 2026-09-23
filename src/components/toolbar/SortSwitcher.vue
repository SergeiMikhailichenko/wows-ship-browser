<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount, computed } from 'vue';
import { storeToRefs } from 'pinia';
import { translations } from '@/locales';

import { useShipsStore } from '@/stores/shipsStore';
import type { Sort } from '@/types/common';

const shipsStore = useShipsStore();
const isSortMenuOpen = ref<boolean>(false);

const { 
    selectedSort,
    selectedLanguage,
} = storeToRefs(shipsStore);

const sortOptions = computed(() => ({
    desc: translations[selectedLanguage.value].desc,
    asc: translations[selectedLanguage.value].asc,
}));

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement;

  if (!target.closest('.sort-menu')) {
    isSortMenuOpen.value = false;
  }
};

const selectSort = (key: Sort) => {
  shipsStore.setSort(key);
  isSortMenuOpen.value = false;
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<template>
    <div class="sort-menu">
        <button 
            class="sort-menu__button" 
            type="button"
            :aria-expanded="isSortMenuOpen"
            @click="isSortMenuOpen = !isSortMenuOpen"
        >
            <span class="sort-menu__selected">{{ sortOptions[selectedSort] }}</span>
            <svg class="app-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m7 10 5 5 5-5"></path>
            </svg>
        </button>
            <div
                v-if="isSortMenuOpen"
                class="sort-list"
            >
                <button 
                    v-for="(label, key) in sortOptions"
                    :key="key"
                    type="button" 
                    class="sort-list__option"
                    :class="{active: selectedSort === key}"
                    @click="selectSort(key)"
                >
                    <span class="language-list__option-name">{{ label }}</span>
                </button>
            </div>
    </div>
</template>
<style lang="scss">

</style>