<script setup lang="ts">
  defineProps<{
    items: number;
  }>();
</script>

<template>
  <div class="filter-section">
    <div class="skeleton filter-skeleton__title"></div>

    <div class="tier-grid">
      <div
        v-for="tier in items"
        :key="tier"
        class="skeleton tier-skeleton"
      ></div>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>