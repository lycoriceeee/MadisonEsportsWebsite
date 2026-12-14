<script setup lang="ts">
import { computed, ref } from 'vue';

type Game = { name: string; genre: string; size: number; about: string; royale?: boolean };
const props = defineProps<{ games: Game[] }>();

const genres = ['All', ...new Set(props.games.map((g) => g.genre))];
const genre = ref('All');
const shown = computed(() => props.games.filter((g) => genre.value === 'All' || g.genre === genre.value));
const picked = ref(props.games[0].name);
const game = computed(() => shown.value.find((g) => g.name === picked.value) ?? shown.value[0]);
</script>

<template>
  <div>
    <div class="flex flex-wrap gap-2" role="group" aria-label="Filter by type">
      <button
        v-for="g in genres"
        :key="g"
        type="button"
        class="small-caps min-h-11 cursor-pointer border px-5 transition-colors"
        :class="genre === g ? 'border-red bg-red text-white' : 'border-white/20 hover:border-paper'"
        :aria-pressed="genre === g"
        @click="genre = g"
      >
        {{ g }}
      </button>
    </div>

    <div class="mt-8 grid gap-6 lg:grid-cols-[1fr_1.3fr]">
      <ul class="grid grid-cols-2 gap-x-4 self-start border-t border-white/10 lg:grid-cols-1">
        <li v-for="g in shown" :key="g.name" class="border-b border-white/10">
          <button
            type="button"
            class="flex w-full cursor-pointer items-center justify-between h-full min-h-12 py-2 text-left text-base lg:py-4 lg:text-2xl font-bold uppercase transition-all"
            :class="g.name === game.name ? 'pl-4 text-red' : 'text-muted hover:pl-2 hover:text-paper'"
            :aria-pressed="g.name === game.name"
            @click="picked = g.name"
            @mouseenter="picked = g.name"
            @focus="picked = g.name"
          >
            {{ g.name }}
          </button>
        </li>
      </ul>

      <div class="relative overflow-hidden border border-white/10 bg-panel p-6 sm:p-10 lg:sticky lg:top-24 lg:self-start" aria-live="polite">
        <div aria-hidden="true" class="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgb(225_20_31/0.35),transparent_60%)]" />
        <Transition
          mode="out-in"
          enter-active-class="transition duration-200"
          enter-from-class="translate-y-3 opacity-0"
          leave-active-class="transition duration-100"
          leave-to-class="opacity-0"
        >
          <div :key="game.name" class="relative flex min-h-80 flex-col">
            <p class="small-caps text-red">{{ game.genre }}</p>
            <h2 class="mt-3 text-4xl sm:text-6xl">{{ game.name }}</h2>
            <p class="mt-4 max-w-md text-muted">{{ game.about }}</p>
            <div class="mt-auto pt-8">
              <p class="small-caps text-muted">{{ game.royale ? `Squads of ${game.size}` : `${game.size} vs ${game.size}` }}</p>
              <div class="mt-3 flex items-center gap-4" aria-hidden="true">
                <span class="flex gap-2"><i v-for="n in game.size" :key="n" class="size-4 rotate-45 bg-red" /></span>
                <template v-if="!game.royale">
                <span class="text-muted">vs</span>
                <span class="flex gap-2"><i v-for="n in game.size" :key="n" class="size-4 rotate-45 border border-paper/60" /></span>
                </template>
              </div>
              <a href="/join" class="small-caps mt-8 inline-flex min-h-12 items-center border border-white/30 px-6 hover:border-red hover:bg-red">Join for {{ game.name }}</a>
            </div>
          </div>
        </Transition>
      </div>
    </div>
  </div>
</template>
