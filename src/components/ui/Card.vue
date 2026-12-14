<script setup lang="ts">
defineProps<{ title: string; description?: string }>();
</script>

<template>
  <div data-reveal class="group relative flex min-h-64 flex-col justify-end overflow-hidden border border-white/10 bg-panel p-6 transition-colors hover:border-red">
    <div aria-hidden="true" class="absolute inset-0 translate-y-full bg-gradient-to-t from-red/50 to-transparent transition-transform duration-500 group-hover:translate-y-0" />
    <h2 class="relative text-3xl">{{ title }}</h2>
    <p v-if="description" class="small-caps relative mt-2 text-muted">{{ description }}</p>
    <slot />
  </div>
</template>
