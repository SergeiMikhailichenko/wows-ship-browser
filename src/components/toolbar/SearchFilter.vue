<script setup lang="ts">
import { translations } from '@/locales';
import { useShipsStore } from '@/stores/shipsStore';
import { storeToRefs } from 'pinia';
import { computed } from 'vue';

const shipsStore = useShipsStore();

const { 
    shipSearch,
    selectedLanguage, 
    } = storeToRefs(shipsStore);

// TEXT
const placeholderText = computed(() => translations[selectedLanguage.value].search)

</script>
<template>
    <div class="search-section">
        <div class="search">
            <svg class="" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m21 21-4.35-4.35m2.35-5.65a8 8 0 1 1-16 0 8 8 0 0 1 16 0Z"></path>
            </svg>
            <input
                v-model="shipSearch" 
                :aria-label="placeholderText" type="text"
                name="search"
                v-bind:placeholder="placeholderText"
                class="search__input"
            >
            <button 
                v-show="shipSearch"
                @click="shipSearch = ''" 
                :aria-label="translations[selectedLanguage].reset" class="search__reset"
            >
                <svg class="" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                    <path d="m6 6 12 12M18 6 6 18"></path>
                </svg>
            </button>
        </div>
    </div>
</template>
<style lang="scss" scoped>

</style>