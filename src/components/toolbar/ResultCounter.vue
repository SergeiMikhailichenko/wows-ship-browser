<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';

const shipsStore = useShipsStore();

const {
  filteredShips,
} = storeToRefs(shipsStore);
</script>
<template>
    <div class="result-count">
        {{ filteredShips.length }} Ships
    </div>
</template>
<style lang="scss">

</style>