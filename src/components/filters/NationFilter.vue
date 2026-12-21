<script setup lang="ts">
import { localize } from "@/types/common";
import { useShipsStore } from '@/stores/shipsStore';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';
import { translations } from '@/locales';

const shipsStore = useShipsStore();

const {
  nations,
  mediaPath,
  selectedLanguage,
  selectedNation,
  filterCounts,
} = storeToRefs(shipsStore);

const nationText = computed(() => translations[selectedLanguage.value].nation)

</script>

<template>
  <div class="filter-section">
    <span class="filter-section__title">
      {{ nationText }}
    </span>
    <div class="filter-list">
      <button type="button"
        :aria-pressed="selectedNation.includes(nation.name)"
        v-for="nation in nations"
        :key="nation.name"
        class="filter-item"
        :class="{ 'filter-item--active': selectedNation.includes(nation.name) }"            
         @click="shipsStore.toggleNations(nation.name)"
        >
        <span class="filter-item__content">
          <img 
            :src="`${mediaPath}${nation.icons.tiny}`" 
            :alt="localize(nation.localization.mark, selectedLanguage)"
            class="filter-item__icon"
          >
          <span>{{ localize(nation.localization.mark, selectedLanguage) }}</span>
        </span>

        <span class="filter-item__count">
          {{ filterCounts.nations[nation.name] || 0 }}
        </span>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>