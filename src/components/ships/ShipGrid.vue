<script setup lang="ts">
import { ref, computed, onMounted, onBeforeUnmount } from 'vue';
import type { Ship } from '@/types/ships.ts';
import ShipCard from '@/components/ships/ShipCard.vue';
import ShipDetails from '@/components/ships/ShipDetails.vue';
import { RecycleScroller } from 'vue-virtual-scroller';

const props = defineProps<{
  ships: Ship[];
  mediaPath: string;
}>();

const selectedShip = ref<Ship | null>(null);

const columns = ref(1);
const rows = computed(() => {
  const result: { id: number; ships: Ship[] }[] = [];

  for (let i = 0; i < props.ships.length; i += columns.value) {
    result.push({
      id: i / columns.value,
      ships: props.ships.slice(i, i + columns.value),
    });
  }

  return result;
});

const grid = ref<HTMLElement | null>(null);

let resizeObserver: ResizeObserver;

const cardMinWidth = 280;
const cardHeight = 326;
const gap = 20;

const updateColumns = (width: number) => {
  columns.value = Math.max(
    1,
    Math.floor((width + gap) / (cardMinWidth + gap))
  );
};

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


const openShipDetails = (ship: Ship) => {
  selectedShip.value = ship;
};
</script>

<template>
<div
    ref="grid"
    class="ships-grid-container"
  >
  <RecycleScroller
    class="ships-grid"
    :items="rows"
    :item-size="cardHeight + gap"
    v-slot="{ item: row }"
  >
    <div class="ships-grid__row"
        :style="{ '--columns': columns }"
    >

      <ShipCard
        v-for="ship in row.ships"
        :key="ship.name"
        :ship="ship"
        :media-path="mediaPath"
        @select="openShipDetails(ship)"
      />

    </div>
  </RecycleScroller>
</div>

  <Transition name="ship-modal">
    <ShipDetails
      v-if="selectedShip"
      :ship="selectedShip"
      @close="selectedShip = null"
    />
  </Transition>

</template>
<style lang="scss">

</style>