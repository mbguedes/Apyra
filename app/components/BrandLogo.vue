<script setup lang="ts">
// Wordmark Octant (DESIGN.md §4): losango a 45° + "octant" em minúsculas, Geist 600.
const props = withDefaults(defineProps<{
  tone?: 'dark' | 'light'
  size?: number
  tag?: boolean
}>(), {
  tone: 'dark',
  size: 21,
  tag: false,
})

const markColor = computed(() => (props.tone === 'dark' ? '#FF7A45' : '#D9541E'))
</script>

<template>
  <span
    class="inline-flex items-center leading-none"
    :class="tone === 'dark' ? 'text-paper' : 'text-ink'"
    :style="{ fontSize: `${size}px`, gap: '0.42em' }"
  >
    <span
      aria-hidden="true"
      class="block shrink-0 rotate-45"
      :style="{ width: '0.4em', height: '0.4em', background: markColor }"
    />
    <span class="font-semibold tracking-[-0.035em]">octant</span>
    <span
      v-if="tag"
      class="rounded border px-1.5 py-[3px] font-mono text-[11px] font-normal tracking-normal"
      :class="tone === 'dark' ? 'border-paper/15 text-fog-400' : 'border-ink/15 text-muted'"
    >digital</span>
  </span>
</template>
