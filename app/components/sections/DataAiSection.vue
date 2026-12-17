<script setup lang="ts">
import { aiGuarantees, dataLayers } from '~/data/site'
</script>

<template>
  <section id="dados" aria-labelledby="dados-title" class="border-t border-line-dark">
    <div class="container-x section-y">
      <SectionHeading
        id="dados-title"
        label="Dados, tecnologia & receita"
        title="Inteligência que não termina no clique."
        lead="Conectamos mensuração e operação comercial para fechar o ciclo entre marketing e vendas."
      />

      <div class="grid gap-px overflow-hidden rounded-xl border border-line-dark bg-line-dark md:grid-cols-3">
        <article v-for="(layer, i) in dataLayers" :key="layer.title" v-reveal="i" class="bg-ink p-7">
          <p class="label-mono mb-8 text-fog-400">
            {{ layer.label }}
          </p>
          <h3 class="mb-3 text-h3-sm font-medium">
            {{ layer.title }}
          </h3>
          <p class="text-[15px] leading-relaxed text-fog-300">
            {{ layer.text }}
          </p>
        </article>
      </div>

      <div class="mt-16 flex flex-wrap gap-x-16 gap-y-8 border-t border-line-dark pt-10 md:mt-20">
        <div class="min-w-0 flex-[1_1_340px]">
          <h3 class="mb-4 text-h2-sm font-medium">
            IA na operação. Pessoas nas decisões.
          </h3>
          <p class="max-w-prose text-lead-sm text-fog-300">
            Usamos IA para monitorar contas e preparar campanhas, o que libera o time para estratégia.
            Nada vai ao ar sem revisão humana.
          </p>
        </div>
        <ol class="min-w-0 flex-[1_1_420px]">
          <li
            v-for="(item, i) in aiGuarantees"
            :key="item"
            v-reveal="i"
            class="flex gap-5 border-b border-line-dark py-4 text-lg last:border-b-0"
          >
            <span class="w-7 shrink-0 pt-1 font-mono text-label text-signal">0{{ i + 1 }}</span>
            {{ item }}
          </li>
        </ol>
      </div>
    </div>
  </section>
</template>
