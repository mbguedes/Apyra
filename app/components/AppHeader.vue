<script setup lang="ts">
import { contact, nav } from '~/data/site'

const open = ref(false)
const close = () => { open.value = false }

function onKey(e: KeyboardEvent) {
  if (e.key === 'Escape') close()
}
onMounted(() => window.addEventListener('keydown', onKey))
onBeforeUnmount(() => window.removeEventListener('keydown', onKey))
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-line-dark bg-ink">
    <div class="container-x flex h-[72px] items-center justify-between gap-6">
      <a href="#topo" aria-label="Octant Digital, voltar ao início" class="rounded-sm" @click="close">
        <BrandLogo :size="21" tag />
      </a>

      <nav aria-label="Principal" class="hidden lg:block">
        <ul class="flex gap-8 text-sm">
          <li v-for="item in nav" :key="item.href">
            <a :href="item.href" class="text-fog-300 transition-colors duration-200 ease-out hover:text-paper">{{ item.label }}</a>
          </li>
        </ul>
      </nav>

      <div class="flex items-center gap-3">
        <a
          :href="contact.whatsappUrl"
          target="_blank"
          rel="noopener noreferrer"
          class="hidden min-h-[44px] items-center rounded-lg border border-paper/30 px-4 text-sm font-medium transition-colors duration-200 ease-out hover:border-signal sm:inline-flex"
          @click="trackCta('header')"
        >Falar no WhatsApp</a>

        <button
          type="button"
          class="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-paper/20 lg:hidden"
          :aria-expanded="open"
          aria-controls="menu-mobile"
          :aria-label="open ? 'Fechar menu' : 'Abrir menu'"
          @click="open = !open"
        >
          <svg class="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.75" stroke-linecap="round" aria-hidden="true">
            <path v-if="!open" d="M4 8h16M4 16h16" />
            <path v-else d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>
      </div>
    </div>

    <Transition
      enter-active-class="transition-[opacity,transform] duration-[280ms] ease-out"
      enter-from-class="opacity-0 -translate-y-2"
      leave-active-class="transition-[opacity,transform] duration-200 ease-out"
      leave-to-class="opacity-0 -translate-y-1"
    >
      <nav
        v-if="open"
        id="menu-mobile"
        aria-label="Menu"
        class="absolute inset-x-0 top-full border-b border-line-dark bg-ink lg:hidden"
      >
        <ul class="container-x flex flex-col py-4">
          <li v-for="item in nav" :key="item.href" class="border-b border-line-dark last:border-b-0">
            <a :href="item.href" class="flex min-h-[52px] items-center text-lg" @click="close">{{ item.label }}</a>
          </li>
        </ul>
        <div class="container-x pb-6">
          <CtaButton :href="contact.whatsappUrl" track="menu-mobile" class="w-full">
            Agendar diagnóstico
          </CtaButton>
        </div>
      </nav>
    </Transition>
  </header>
</template>
