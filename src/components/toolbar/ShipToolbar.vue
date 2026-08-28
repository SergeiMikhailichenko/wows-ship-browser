<script setup lang="ts">
import SearchFilter from '@/components/toolbar/SearchFilter.vue';
import ResultCounter from '@/components/toolbar/ResultCounter.vue';
import SortSelect from '@/components/toolbar/SortSelect.vue';

</script>

<template>
    <div class="toolbar">
        
        <!-- SEARCH -->
        <SearchFilter />
        <div class="toolbar__right">
            
            <!-- COUNTER -->
            <ResultCounter />
            
            <!-- SORT -->
            <SortSelect />
        </div>
    </div>
</template>
<style lang="scss">

</style>