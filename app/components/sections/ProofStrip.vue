<script setup lang="ts">
import { founderBrands, founderBrandsDisclaimer } from '~/data/site'
</script>

<template>
  <section aria-label="Repertório dos fundadores" class="border-y border-line-dark">
    <div class="container-x flex flex-wrap items-baseline justify-between gap-x-10 gap-y-4 py-7">
      <p class="text-sm text-fog-400">
        Repertório dos fundadores em contas globais
      </p>
      <ul class="flex flex-wrap gap-x-10 gap-y-2 text-xl font-medium tracking-[-0.01em] text-fog-200">
        <li v-for="brand in founderBrands" :key="brand">
          {{ brand }}
        </li>
      </ul>
      <p class="basis-full font-mono text-xs text-fog-500">
        {{ founderBrandsDisclaimer }}
      </p>
    </div>
  </section>
</template>
