<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';
import { computed } from 'vue';
import { translations } from '@/locales';

const shipsStore = useShipsStore();

const {
  filteredShips,
  selectedLanguage,
} = storeToRefs(shipsStore);

// TEXT
const totalText = computed(() => translations[selectedLanguage.value].total)

</script>
<template>
    <div class="result-count" aria-live="polite">
        {{ totalText }}: {{ filteredShips.length }} 
    </div>
</template>
<style lang="scss">

</style>