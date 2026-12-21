<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';
import { shipTiers } from '@/constants/shipTiers';
import { computed } from 'vue';
import { translations } from '@/locales';

const shipsStore = useShipsStore();

const {
  selectedLevel,
  selectedLanguage,
 } = storeToRefs(shipsStore);

const tierText = computed(() => translations[selectedLanguage.value].tier)


</script>

<template>
  <div class="filter-section">
    <span class="filter-section__title">
      {{ tierText }}
    </span>
    <div class="tier-grid">
        <button 
            v-for="tier in shipTiers"
            :key="tier.key"
            type="button"
            :aria-pressed="selectedLevel.includes(tier.key)" class="tier-button"
            :class="{ 'tier-button--active': selectedLevel.includes(tier.key) }"
            @click="shipsStore.toggleLevel(tier.key)"
        >
        {{ tier.label }}
        </button>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>