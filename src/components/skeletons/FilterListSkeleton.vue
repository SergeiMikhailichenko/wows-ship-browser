<script setup lang="ts">
  defineProps<{
    items: number;
  }>();
</script>

<template>
  <div class="filter-section">
    <div class="skeleton filter-skeleton__title"></div>

    <div class="filter-skeleton__list">
      <div
        v-for="n in items"
        :key="n"
        class="filter-skeleton__item"
      >
        <div class="filter-skeleton__content">
          <div class="skeleton filter-skeleton__icon"></div>
          <div class="skeleton filter-skeleton__label"></div>
        </div>

        <div class="skeleton filter-skeleton__count"></div>
      </div>
    </div>
  </div>
</template>



<style lang="scss" scoped>

</style>