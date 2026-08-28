<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';
import { shipTiers } from '@/constants/shipTiers';

const shipsStore = useShipsStore();

const { selectedLevel } = storeToRefs(shipsStore);


</script>

<template>
  <div class="filter-section">
    <span class="filter-section__title">
      Tier
    </span>
    <div class="tier-grid">
        <button 
            v-for="tier in shipTiers"
            :key="tier.key"
            type="button"
            class="tier-button"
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