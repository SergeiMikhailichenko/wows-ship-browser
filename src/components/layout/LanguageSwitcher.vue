<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';
import { storeToRefs } from 'pinia';

import { useShipsStore } from '@/stores/shipsStore';
import { languages } from '@/constants/languages';

const shipsStore = useShipsStore();

const { 
    selectedLanguage, 
} = storeToRefs(shipsStore);

const isLanguageMenuOpen = ref<boolean>(false);
    
const selectLanguage = (key: keyof typeof languages) => {
    shipsStore.setLanguage(key);
    isLanguageMenuOpen.value = false;
};

const handleClickOutside = (event: MouseEvent) => {
  const target = event.target as HTMLElement;

  if (!target.closest('.language-menu')) {
    isLanguageMenuOpen.value = false;
  }
};

onMounted(() => {
  document.addEventListener('click', handleClickOutside);
});

onBeforeUnmount(() => {
  document.removeEventListener('click', handleClickOutside);
});
</script>

<template>
    <div class="language-menu">
        <button 
            class="language-menu__button" 
            type="button"
            :aria-expanded="isLanguageMenuOpen"
            @click="isLanguageMenuOpen = !isLanguageMenuOpen"
        >
            <span class="language-menu__selected">{{ languages[selectedLanguage] }}</span>
            <svg class="app-icon" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                <path d="m7 10 5 5 5-5"></path>
            </svg>
        </button>
            <div
                v-if="isLanguageMenuOpen"
                class="language-list"
            >
                <button 
                    v-for="(label, key) in languages"
                    :key="key"
                    type="button" 
                    class="language-list__option"
                    :class="{active: selectedLanguage === key}"
                    @click="selectLanguage(key)"
                >
                    <span class="language-list__option-name">{{ label }}</span>
                </button>
            </div>
    </div>
</template>
<style lang="scss">

</style>