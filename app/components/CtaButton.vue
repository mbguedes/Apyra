<script setup lang="ts">
const props = withDefaults(defineProps<{
  href: string
  variant?: 'primary' | 'secondary'
  tone?: 'dark' | 'light'
  // Seção de origem para o evento cta_whatsapp_click. Sem valor, não rastreia.
  track?: string
  arrow?: boolean
}>(), {
  variant: 'primary',
  tone: 'dark',
  arrow: true,
})

const external = computed(() => /^https?:\/\//.test(props.href))

const classes = computed(() => {
  const base = 'group inline-flex min-h-[48px] items-center justify-center gap-2.5 rounded-lg px-6 py-3.5 text-base font-semibold transition-[transform,background-color,border-color,color] duration-200 ease-out active:scale-[0.97]'
  const map = {
    'primary-dark': 'bg-paper text-ink hover:bg-white',
    'primary-light': 'bg-ink text-paper hover:bg-ink-raised',
    'secondary-dark': 'border border-paper/30 text-paper hover:border-signal',
    'secondary-light': 'border border-ink/30 text-ink hover:border-signal-ink',
  } as const
  return [base, map[`${props.variant}-${props.tone}`]]
})

function onClick() {
  if (props.track) trackCta(props.track)
}
</script>

<template>
  <a
    :href="href"
    :class="classes"
    :target="external ? '_blank' : undefined"
    :rel="external ? 'noopener noreferrer' : undefined"
    @click="onClick"
  >
    <slot />
    <svg
      v-if="arrow"
      class="h-4 w-4 transition-transform duration-200 ease-out group-hover:translate-x-0.5"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      stroke-width="2"
      stroke-linecap="round"
      stroke-linejoin="round"
      aria-hidden="true"
    ><path d="M5 12h14M13 6l6 6-6 6" /></svg>
  </a>
</template>
