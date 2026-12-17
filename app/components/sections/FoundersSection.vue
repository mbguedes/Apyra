<script setup lang="ts">
import { founderBrands, founderBrandsDisclaimer } from '~/data/site'
</script>

<template>
  <section id="fundadores" aria-labelledby="fundadores-title">
    <div class="container-x section-y">
      <div class="grid gap-12 lg:grid-cols-[1.1fr_1fr] lg:gap-20">
        <div>
          <p class="label-mono mb-4 text-signal">
            Quem conduz
          </p>
          <h2 id="fundadores-title" class="text-h2-sm font-medium md:text-h2">
            Rigor de operação em ambientes de alta exigência.
          </h2>
          <p class="mt-6 max-w-prose text-lead-sm text-fog-300">
            Fundada por Stefan Fagury e Márcio B. Guedes, a Octant combina experiência em gestão de contas
            globais com uma abordagem orientada a dados, eficiência operacional e resultado de negócio.
          </p>
          <div class="mt-10 grid gap-px overflow-hidden rounded-xl border border-line-dark bg-line-dark sm:grid-cols-2">
            <div class="bg-ink p-6">
              <p class="text-h3-sm font-medium">Stefan Fagury</p>
              <p class="mt-1 text-sm text-fog-400">Sócio-fundador</p>
            </div>
            <div class="bg-ink p-6">
              <p class="text-h3-sm font-medium">Márcio B. Guedes</p>
              <p class="mt-1 text-sm text-fog-400">Sócio-fundador</p>
            </div>
          </div>
        </div>

        <div v-reveal class="self-end rounded-xl border border-line-dark p-7 md:p-9">
          <p class="label-mono mb-6 text-fog-400">
            Repertório em contas globais
          </p>
          <ul class="grid grid-cols-2 gap-x-8 gap-y-6 text-h3 font-medium tracking-[-0.01em]">
            <li v-for="brand in founderBrands" :key="brand">
              {{ brand }}
            </li>
          </ul>
          <p class="mt-8 border-t border-line-dark pt-5 font-mono text-xs text-fog-500">
            {{ founderBrandsDisclaimer }}
          </p>
        </div>
      </div>
    </div>
  </section>
</template>
