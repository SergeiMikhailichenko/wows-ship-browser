<script setup lang="ts">
import { localize } from "@/types/common";
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';
import { computed } from 'vue';
import { translations } from '@/locales';

const shipsStore = useShipsStore();

const {
  shipTypes,
  mediaPath,
  selectedLanguage,
  selectedType,
  filterCounts,
} = storeToRefs(shipsStore);

const shipTypeText = computed(() => translations[selectedLanguage.value].shipType)

</script>

<template>
  <div class="filter-section">
    <span class="filter-section__title">
      {{ shipTypeText }}
    </span>
    <div class="filter-list">
      <button type="button"
        :aria-pressed="selectedType.includes(shipType.key)"
        v-for="shipType in shipTypes"
        :key="shipType.key"
        class="filter-item"
        :class="{ 'filter-item--active': selectedType.includes(shipType.key) }"            
        @click="shipsStore.toggleType(shipType.key)"
        >
        <span class="filter-item__content">
          <img 
            :src="mediaPath + shipType.icons.default" 
            :alt="localize(shipType.localization.mark, selectedLanguage)"
            class="filter-item__icon"
          >
          <span>{{ localize(shipType.localization.mark, selectedLanguage) }}</span>
        </span>

        <span class="filter-item__count">
          {{ filterCounts.types[shipType.key] || 0 }}
        </span>
      </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>