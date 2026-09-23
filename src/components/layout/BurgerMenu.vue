<script setup lang="ts">
import { useShipsStore } from '@/stores/shipsStore';
import { computed } from 'vue';
import { translations } from '@/locales';
import { storeToRefs } from 'pinia';
const shipsStore = useShipsStore();
const {
  selectedLanguage
} = storeToRefs(shipsStore);

const menuText = computed(() => translations[selectedLanguage.value].menu);
const closeText = computed(() => translations[selectedLanguage.value].close);
</script>

<template>
      <button 
        :aria-expanded="shipsStore.isSidebarOpen"
        :aria-label="shipsStore.isSidebarOpen ? closeText : menuText"
        @click="shipsStore.toggleSidebar"
        type="button"
        class="burger">
        <svg v-if="!shipsStore.isSidebarOpen" class="burger-icon" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16"></path>
        </svg>

        <svg v-else class="burger-icon" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
          <path d="M6 6l12 12M18 6L6 18" />
        </svg>
      </button>
</template>

<style lang="scss" scoped>

</style>