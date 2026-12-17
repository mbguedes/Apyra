<script setup lang="ts">
import { challenges } from '~/data/site'
</script>

<template>
  <section id="desafio" aria-labelledby="desafio-title" class="bg-paper text-ink">
    <div class="container-x section-y">
      <SectionHeading
        id="desafio-title"
        tone="light"
        title="Crescer não é apenas gerar mais leads."
        lead="É fazer cada investimento trabalhar melhor, da primeira impressão ao fechamento."
      />

      <div class="grid border-t border-line-light md:grid-cols-3">
        <article
          v-for="(item, i) in challenges"
          :key="item.title"
          v-reveal="i"
          class="border-b border-line-light py-8 md:border-b-0 md:px-8 md:first:pl-0 md:last:pr-0 [&:not(:last-child)]:md:border-r"
        >
          <p class="label-mono mb-5 text-signal-ink">
            {{ item.label }}
          </p>
          <h3 class="mb-3 text-h3-sm font-medium md:text-h3">
            {{ item.title }}
          </h3>
          <p class="text-base leading-relaxed text-muted">
            {{ item.text }}
          </p>
        </article>
      </div>

      <p v-reveal class="mt-12 max-w-[760px] text-h3-sm font-medium md:mt-16 md:text-h3">
        A Octant conecta aquisição, dados e operação comercial em um ecossistema contínuo.
      </p>
    </div>
  </section>
</template>
