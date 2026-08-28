<script setup lang="ts">
import LanguageSwitcher from '@/components/layout/LanguageSwitcher.vue';
import BurgerMenu from '@/components/layout/BurgerMenu.vue';
import ShipOverlay from './ShipOverlay.vue';

</script>

<template>
  <header class="header">
    <div class="header__left">
        <BurgerMenu />

        <h1 class="header__title">
            World of Warships
        </h1>
    </div>

    <div class="header__right">
        <LanguageSwitcher />
    </div>
  </header>
  <ShipOverlay />
</template>

<style lang="scss" scoped>

</style>