<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';

const shipsStore = useShipsStore();

const {
  shipTypes,
  mediaPath,
  selectedLanguage,
  selectedType,
  filterCounts,
} = storeToRefs(shipsStore);


</script>

<template>
  <div class="filter-section">
    <span class="filter-section__title">
      Ship Type
    </span>
    <div class="filter-list">
      <label 
        v-for="shipType in shipTypes"
        :key="shipType.key"
        class="filter-item"
        :class="{ 'filter-item--active': selectedType.includes(shipType.key) }"            
        @click="shipsStore.toggleType(shipType.key)"
        >
        <div class="filter-item__content">
          <img 
            :src="mediaPath + shipType.icons.default" 
            :alt="shipType.localization.mark[selectedLanguage]"
            class="filter-item__icon"
          >
          <span>{{ shipType.localization.mark[selectedLanguage] }}</span>
        </div>

        <span class="filter-item__count">
          {{ filterCounts.types[shipType.key] || 0 }}
        </span>
      </label>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>