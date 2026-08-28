<script setup lang="ts">
import { useShipsStore } from '@/stores/shipsStore';
import { storeToRefs } from 'pinia';

const shipsStore = useShipsStore();

const {
  activeFiltersCount,
} = storeToRefs(shipsStore);

</script>

<template>
  <div class="active-filters">
    <h2 class="active-filters__title">
        Filters: {{ activeFiltersCount }}
      </h2>
    <button 
      @click="shipsStore.resetAllFilters"
      class="active-filters__reset">
    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
        <path d="M21.5 2v6h-6M21.34 15.57a10 10 0 1 1-.57-8.38l5.73-5.73"/>
    </svg>
    Reset
  </button>

  </div>
</template>

<style lang="scss" scoped>

</style>