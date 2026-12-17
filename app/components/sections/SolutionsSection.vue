<script setup lang="ts">
import { solutions } from '~/data/site'
</script>

<template>
  <section id="solucoes" aria-labelledby="solucoes-title" class="bg-paper text-ink">
    <div class="container-x section-y">
      <SectionHeading
        id="solucoes-title"
        tone="light"
        label="Nossas soluções"
        title="Especialidades que trabalham juntas."
        lead="Um portfólio completo para posicionar, escalar e consolidar marcas em diferentes estágios de maturidade digital."
      />

      <ul class="grid gap-px border border-line-light bg-line-light sm:grid-cols-2 lg:grid-cols-3">
        <li
          v-for="(item, i) in solutions"
          :key="item.title"
          v-reveal="i % 3"
          class="bg-paper p-6 md:p-8"
        >
          <p class="label-mono mb-5 text-signal-ink">
            {{ item.n }}
          </p>
          <h3 class="mb-3 text-h3-sm font-medium">
            {{ item.title }}
          </h3>
          <p class="text-[15px] leading-relaxed text-muted">
            {{ item.text }}
          </p>
        </li>
      </ul>
    </div>
  </section>
</template>
