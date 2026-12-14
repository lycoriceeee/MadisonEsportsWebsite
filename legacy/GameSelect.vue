<script setup lang="ts">
import { computed, ref } from 'vue';

const props = defineProps<{ games: { name: string; genre: string }[] }>();
const index = ref(0);
const game = computed(() => props.games[index.value]);
</script>

<template>
  <div class="overflow-hidden rounded-2xl border-2 border-red bg-panel/90 shadow-[0_0_60px_rgb(255_45_61/0.3)]">
    <div class="flex min-h-56 flex-col justify-end overflow-hidden bg-red p-6 text-ink" aria-live="polite">
      <Transition
        mode="out-in"
        enter-active-class="transition duration-200"
        enter-from-class="-translate-x-8 opacity-0"
        leave-active-class="transition duration-100"
        leave-to-class="translate-x-8 opacity-0"
      >
        <div :key="game.name">
          <p class="font-display text-5xl leading-none font-extrabold">{{ game.name }}</p>
          <p class="mt-2 font-bold">{{ game.genre }}</p>
        </div>
      </Transition>
    </div>
    <div class="grid grid-cols-2 gap-2 p-3" role="group" aria-label="Pick a game">
      <button
        v-for="(g, i) in games"
        :key="g.name"
        type="button"
        class="min-h-12 cursor-pointer rounded-lg border-2 px-3 text-left text-sm font-bold transition-colors"
        :class="i === index ? 'border-red bg-red text-ink' : 'border-white/10 hover:border-red'"
        :aria-pressed="i === index"
        @click="index = i"
        @mouseenter="index = i"
      >
        {{ g.name }}
      </button>
    </div>
  </div>
</template>
