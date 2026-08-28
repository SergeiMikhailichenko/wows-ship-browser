<script setup lang="ts">
import { useShipsStore } from '@/stores/shipsStore';
import { storeToRefs } from 'pinia';
import FilterCounter from '@/components/filters/FilterCounter.vue';
import TypeFilter from '@/components/filters/TypeFilter.vue';
import TierFilter from '@/components/filters/TierFilter.vue';
import NationFilter from '@/components/filters/NationFilter.vue';

import FilterListSkeleton from '@/components/skeletons/FilterListSkeleton.vue';
import TierFilterSkeleton from '@/components/skeletons/TierFilterSkeleton.vue';

const shipsStore = useShipsStore();

const {
  isSidebarOpen,
  loading,
  error,
} = storeToRefs(shipsStore);

</script>

<template>
  <aside 
    class="sidebar"
    :class="{'sidebar--open': isSidebarOpen }"
    >

    <!-- COUNTER -->
    <FilterCounter />

    <!-- FILTERS -->
    <div class="sidebar__content">

        <!-- TYPE -->
        <FilterListSkeleton :items="5" v-if="loading || error" />
        <TypeFilter v-if="!loading && !error" />

        <!-- TIER -->
         <TierFilterSkeleton :items="11" v-if="loading || error" />
        <TierFilter v-if="!loading && !error" />

        <!-- NATION -->
        <FilterListSkeleton :items="12" v-if="loading || error" />
        <NationFilter v-if="!loading && !error" />
    </div>
  </aside>
</template>

<style lang="scss" scoped>

</style>