<script setup lang="ts">
import SortSwitcher from '@/components/toolbar/SortSwitcher.vue';
import { computed } from 'vue';
import { translations } from '@/locales';
import { useShipsStore } from '@/stores/shipsStore';
import { storeToRefs } from 'pinia';

const shipsStore = useShipsStore();

const {
  selectedLanguage,
} = storeToRefs(shipsStore);

const sortByText = computed(() => translations[selectedLanguage.value].sortBy)

</script>

<template>
    <div class="sort-select">
        <div class="sort-select__title">{{ sortByText }}:</div>
        <SortSwitcher />
    </div>
</template>
<style lang="scss">

</style>