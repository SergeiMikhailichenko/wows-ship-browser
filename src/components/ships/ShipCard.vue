<script setup lang="ts">
import { localize } from "@/types/common";
import { computed } from 'vue';
import { storeToRefs } from 'pinia';

import type { Ship } from '@/types/ships';
import { useShipsStore } from '@/stores/shipsStore';
import { shipTiers } from '@/constants/shipTiers';
import { translations } from '@/locales';

const props = defineProps<{
  ship: Ship;
  mediaPath: string;
}>();

const emit = defineEmits<{
  select: [];
}>();

const shipsStore = useShipsStore();

const { 
    nations,
    selectedLanguage,
    shipTypes,
} = storeToRefs(shipsStore)

// SHIP
const shipNameText = computed(() => localize(props.ship.localization.mark, selectedLanguage.value));

const shipLevelText = computed(() => {
    return shipTiers.find(tier => tier.key === props.ship.level)?.label;
});

// TYPE
const shipType = computed(() => {
  return shipTypes.value.find(type => props.ship.tags.includes(type.key));
});

const shipTypeText = computed(() => {
  return shipType.value ? localize(shipType.value.localization.mark, selectedLanguage.value) : undefined;
});

const shipTypeIcon = computed(() => {
  return shipType.value?.icons.default;
});

// NATION
const shipNation = computed(() => {
  return nations.value.find(nation => nation.name === props.ship.nation);
});

const shipNationText = computed(() => {
  return shipNation.value ? localize(shipNation.value.localization.mark, selectedLanguage.value) : undefined;
});

const shipNationIcon = computed(() => {
  return shipNation.value?.icons.tiny;
});

// IMAGES
const shipImage = computed(() => props.mediaPath + props.ship.icons.medium);

const typeIcon = computed(() => shipTypeIcon.value ? props.mediaPath + shipTypeIcon.value : '');

const nationIcon = computed(() => shipNationIcon.value ? props.mediaPath + shipNationIcon.value : '');

// TEXT
const tierText = computed(() => translations[selectedLanguage.value].tier);

</script>

<template>
  <button
    class="ship-card"
    @click="emit('select')"
    >
    <div class="ship-card__image">
        <img
        :src="shipImage"
        :alt="shipNameText"
        loading="lazy"
        />
        
        <div class="ship-card__overlay"></div>
        
        <div class="ship-card__tier">
            {{ tierText }} {{ shipLevelText }}
        </div>
        
        <div class="ship-card__type">
            <img 
            :src="typeIcon" 
            :alt="shipTypeText"
            class="ship-card__type-icon"
            >
            {{ shipTypeText }}
        </div>
    </div>

    <div class="ship-card__content">
        <h2>{{ shipNameText }}</h2>

        <div class="ship-card__nation">
            <img 
                :src="nationIcon" 
                :alt="shipNationText"
                class="ship-card__nation-icon"
            >

            <p>{{ shipNationText }}</p>
        </div>
    </div>
  </button>
</template>

<style lang="scss" scoped>

</style>