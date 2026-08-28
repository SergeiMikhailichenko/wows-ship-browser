<script setup lang="ts">
import { useShipsStore } from '@/stores/shipsStore';

const shipsStore = useShipsStore();

</script>

<template>
      <button 
        @click="shipsStore.toggleSidebar"
        type="button"
        class="burger">
        <svg class="burger-icon" width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
            <path d="M4 7h16M4 12h16M4 17h16"></path>
        </svg>
      </button>
</template>

<style lang="scss" scoped>

</style>