<script setup lang="ts">
import { ref, onMounted, onBeforeUnmount } from 'vue';

const grid = ref<HTMLElement | null>(null);

const columns = ref(1);

const cardMinWidth = 280;
const gap = 20;

const updateColumns = (width: number) => {
  columns.value = Math.max(
    1,
    Math.floor((width + gap) / (cardMinWidth + gap))
  );
};

let resizeObserver: ResizeObserver;

onMounted(() => {
  if (!grid.value) return;

  resizeObserver = new ResizeObserver(([entry]) => {
    updateColumns(entry.contentRect.width);
  });

  resizeObserver.observe(grid.value);
});

onBeforeUnmount(() => {
  resizeObserver?.disconnect();
});
</script>

<template>
  <div
    ref="grid"
    class="ships-grid-skeleton"
  >
    <div
      v-for="row in 4"
      :key="row"
      class="ships-grid-skeleton__row"
      :style="{ '--columns': columns }"
    >
      <div
        v-for="column in columns"
        :key="column"
        class="ships-grid-skeleton__card"
      >
        <div class="ships-grid-skeleton__image"></div>

        <div class="ships-grid-skeleton__info">
          <div class="ships-grid-skeleton__title"></div>
          <div class="ships-grid-skeleton__text"></div>
        </div>
      </div>
    </div>
  </div>
</template>

<style lang="scss" scoped>

</style>