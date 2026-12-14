<script setup lang="ts">
import { AccordionContent, AccordionHeader, AccordionItem, AccordionRoot, AccordionTrigger } from 'reka-ui';

defineProps<{ items: { q: string; a: string }[] }>();
</script>

<template>
  <AccordionRoot type="single" collapsible class="border-t border-white/10">
    <AccordionItem v-for="item in items" :key="item.q" :value="item.q" class="border-b border-white/10">
      <AccordionHeader>
        <AccordionTrigger class="group flex w-full cursor-pointer items-center justify-between gap-4 py-6 text-left text-xl font-semibold">
          {{ item.q }}
          <span aria-hidden="true" class="text-2xl text-red transition-transform group-data-[state=open]:rotate-45">+</span>
        </AccordionTrigger>
      </AccordionHeader>
      <AccordionContent class="pb-6 text-muted">{{ item.a }}</AccordionContent>
    </AccordionItem>
  </AccordionRoot>
</template>
