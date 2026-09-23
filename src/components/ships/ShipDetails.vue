<script setup lang="ts">
import { computed } from 'vue';
import { storeToRefs } from 'pinia';

import type { Ship } from '@/types/ships';
import { useShipsStore } from '@/stores/shipsStore';
import { shipTiers } from '@/constants/shipTiers';
import { translations } from '@/locales';


const props = defineProps<{
    ship: Ship;
}>();

const emit = defineEmits<{
    close: [];
}>();

const shipsStore = useShipsStore();

const {
    nations,
    shipTypes,
    mediaPath,
    selectedLanguage,
} = storeToRefs(shipsStore);

// SHIP
const shipNameText = computed(() => props.ship.localization.mark[selectedLanguage.value]);

const shipDescriptionText = computed(() =>  props.ship.localization.description[selectedLanguage.value]);

const shipLevelText = computed(() => {
  return shipTiers
    .find(tier => tier.key === props.ship.level)
    ?.label;
});

// TYPE
const shipType = computed(() => {
  return shipTypes.value.find(type => props.ship.tags.includes(type.key));
});

const shipTypeText = computed(() => {
  return shipType.value?.localization.mark[selectedLanguage.value];
});

const shipTypeIcon = computed(() => {
  return shipType.value?.icons.default;
});

// NATION
const shipNation = computed(() => {
  return nations.value.find(nation => nation.name === props.ship.nation);
});

const shipNationText = computed(() => {;
  return shipNation.value?.localization.mark[selectedLanguage.value];
});

const shipNationIcon = computed(() => {
    return shipNation.value?.icons.tiny;
});

// IMAGES
const shipImage = computed(() => mediaPath.value + props.ship.icons.large);

const typeIcon = computed(() => shipTypeIcon.value ? mediaPath.value + shipTypeIcon.value : '');

const nationIcon = computed(() => shipNationIcon.value ? mediaPath.value + shipNationIcon.value : '');

// TEXT
const tierText = computed(() => translations[selectedLanguage.value].tier);

</script>
<template>
  <div class="ship-modal">
    <div
      class="ship-modal__backdrop"
      @click="emit('close')"
    ></div>

    <div 
    class="ship-modal__content"
    role="dialog"
    aria-modal="true"
    :aria-labelledby="`ship-modal-title-${ship.name}`"
    >
      <button
        class="ship-modal__close"
        type="button"
        aria-label="Close"
        @click="emit('close')"
      >
        ×
      </button>

      <!-- SHIP IMAGE -->
      <div class="ship-modal__ship">
          <img
            :src="shipImage"
            :alt="shipNameText"
            class="ship-modal__image"
          >
          
          <!-- TYPE -->
          <div class="ship-modal__type">
            <img 
              :src="typeIcon" 
              :alt="shipTypeText"
              class="ship-modal__type-icon"
            >
            {{ shipTypeText }}
          </div>
      </div>
      
      <!-- TIER -->
      <div class="ship-modal__tier">
          {{ tierText }} {{ shipLevelText }}
      </div>

      <!-- INFO -->
      <div class="ship-modal__info">

          <!-- NAME SHIP -->
          <h2 :id="`ship-modal-title-${ship.name}`">
            {{ shipNameText }}
          </h2>
          
          <!-- NATION -->
          <div class="ship-modal__nation">
              <div class="ship-modal__flag">
                  <img 
                    :src="nationIcon"
                    :alt="shipNationText"
                  >
              </div>
              <p>{{shipNationText}}</p>
          </div>

          <!-- DESCRIPTION -->
          <p>{{ shipDescriptionText }}</p>
      </div>
    </div>
  </div>
</template>
<style lang="scss">

</style>