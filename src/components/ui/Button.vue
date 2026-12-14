<script setup lang="ts">
import { cva, type VariantProps } from 'class-variance-authority';
import { cn } from '../../lib/utils';

const button = cva(
  'small-caps inline-flex min-h-12 items-center justify-center rounded-xs border px-7 transition-colors',
  {
    variants: {
      variant: {
        default: 'border-red bg-red text-white hover:bg-transparent',
        outline: 'border-white/30 text-paper hover:border-paper hover:bg-paper hover:text-ink',
      },
    },
    defaultVariants: { variant: 'default' },
  },
);
type Props = VariantProps<typeof button>;
defineProps<{ href: string; variant?: Props['variant'] }>();
</script>

<template>
  <a :href="href" :class="cn(button({ variant }))"><slot /></a>
</template>
