<script setup lang="ts">
import { onMounted } from 'vue';
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';

import ShipGrid from '@/components/ships/ShipGrid.vue';
import TopBar from '@/components/layout/TopBar.vue';
import SidebarFilters from '@/components/filters/SidebarFilters.vue';
import ShipToolbar from '@/components/toolbar/ShipToolbar.vue';
import ShipGridSkeleton from '@/components/skeletons/ShipGridSkeleton.vue';

const shipsStore = useShipsStore();

const {
  loading,
  error,
  filteredShips,
  mediaPath,
} = storeToRefs(shipsStore);


onMounted(() => {
  shipsStore.initialize();
});
</script>

<template>
  <TopBar />
  <SidebarFilters />

  <div class="main-layout">
    <main class="ships-page">
      <ShipToolbar />

      <ShipGridSkeleton v-if="loading" />

      <div v-if="error" class="ships-page__state">
        
        <p class="ships-page__error">
          {{ error }}
        </p>
        
        <button
          type="button"
          class="ships-page__retry"
          @click="shipsStore.initialize"
        >
        Try again
        </button>
      </div>
      <div
        v-else-if="filteredShips.length === 0 && !loading"
        class="ships-page__state"
      >
        <p class="ships-page__empty">
          No ships found
        </p>
      </div>
      <ShipGrid 
        v-else
        :ships="filteredShips"
        :media-path="mediaPath"
      />

    </main>
  </div>
</template>
<style lang="scss" scoped>
.ships-page {
  &__state {
    min-height: 400px;

    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    gap: 16px;

    color: #94a3b8;
    text-align: center;
  }

  &__error {
    margin: 0;

    font-size: 13px;
    font-weight: 600;
    letter-spacing: 0.05em;
    text-transform: uppercase;
    color: #cbd5e1;
  }

  &__empty {
    font-size: 16px;
  }
  &__retry {
    min-width: 120px;
    padding: 8px 16px;

    background: rgba(8, 47, 73, 0.6);
    border: 1px solid #164e63;
    border-radius: 2px;

    color: #22d3ee;

    font-family: inherit;
    font-size: 11px;
    font-weight: 700;
    letter-spacing: 0.1em;
    text-transform: uppercase;

    cursor: pointer;

    transition:
      background 150ms ease,
      border-color 150ms ease,
      color 150ms ease;

    &:hover {
      background: rgba(8, 47, 73, 0.9);
      border-color: #22d3ee;
      color: #cffafe;
    }

    &:active {
      transform: translateY(1px);
    }

    &:focus-visible {
      outline: 2px solid #22d3ee;
      outline-offset: 2px;
    }
  }
}
</style>