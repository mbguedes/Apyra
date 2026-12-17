<script setup lang="ts">
withDefaults(defineProps<{
  title: string
  lead?: string
  label?: string
  tone?: 'dark' | 'light'
  id?: string
}>(), {
  tone: 'dark',
})
</script>

<template>
  <div class="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-5 md:mb-14">
    <div class="max-w-[680px]">
      <p
        v-if="label"
        class="label-mono mb-4"
        :class="tone === 'dark' ? 'text-signal' : 'text-signal-ink'"
      >
        {{ label }}
      </p>
      <h2 :id="id" class="text-h2-sm font-medium md:text-h2">
        {{ title }}
      </h2>
    </div>
    <p
      v-if="lead"
      class="max-w-[400px] text-lead-sm"
      :class="tone === 'dark' ? 'text-fog-300' : 'text-muted'"
    >
      {{ lead }}
    </p>
  </div>
</template>
