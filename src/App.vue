<script setup lang="ts">
import { onMounted, computed, watch } from 'vue';
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';

import ShipGrid from '@/components/ships/ShipGrid.vue';
import TopBar from '@/components/layout/TopBar.vue';
import SidebarFilters from '@/components/filters/SidebarFilters.vue';
import ShipToolbar from '@/components/toolbar/ShipToolbar.vue';
import ShipGridSkeleton from '@/components/skeletons/ShipGridSkeleton.vue';
import { translations } from './locales';

const shipsStore = useShipsStore();

const {
  loading,
  error,
  selectedLanguage,
  filteredShips,
  mediaPath,
} = storeToRefs(shipsStore);

const tryAgainText = computed(() => translations[selectedLanguage.value].tryAgain);
const noShipsFoundText = computed(() => translations[selectedLanguage.value].noShipsFound);

watch(selectedLanguage, language => {
  document.documentElement.lang = language.replace('_', '-');
}, { immediate: true });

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

      <div v-else-if="error" class="ships-page__state">
        
        <p role="alert" class="ships-page__error">
          {{ error }}
        </p>
        
        <button
          type="button"
          class="ships-page__retry"
          @click="shipsStore.initialize"
        >
        {{ tryAgainText }}
        </button>
      </div>
      <div
        v-else-if="filteredShips.length === 0"
        class="ships-page__state"
      >
        <p role="status" class="ships-page__empty">
          {{ noShipsFoundText }}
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

</style>