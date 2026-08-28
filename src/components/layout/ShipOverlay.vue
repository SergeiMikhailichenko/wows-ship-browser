<script setup lang="ts">
import { storeToRefs } from 'pinia';
import { useShipsStore } from '@/stores/shipsStore';


const shipsStore = useShipsStore();

const {
  isSidebarOpen,
} = storeToRefs(shipsStore);

</script>
<template>
    <div
      :class="{ 'overlay--hidden': !isSidebarOpen }"
      @click="shipsStore.toggleSidebar" 
      class="overlay"
      >
    </div>
</template>
<style lang="scss" scoped>

</style>