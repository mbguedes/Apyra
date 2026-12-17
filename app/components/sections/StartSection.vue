<script setup lang="ts">
import { startSteps } from '~/data/site'
</script>

<template>
  <section id="como-comecamos" aria-labelledby="comecamos-title" class="border-t border-line-dark">
    <div class="container-x section-y">
      <SectionHeading
        id="comecamos-title"
        label="Como começamos"
        title="Primeiro, entendemos. Depois, priorizamos. Então, aceleramos."
        lead="Um processo consultivo para encontrar o ponto de maior impacto antes de ampliar o investimento."
      />

      <ol class="relative">
        <li
          v-for="(step, i) in startSteps"
          :key="step.title"
          v-reveal="i"
          class="grid gap-2 border-t border-line-dark py-6 md:grid-cols-[80px_280px_1fr] md:items-baseline md:gap-8"
        >
          <span class="font-mono text-label" :class="i === 0 ? 'text-signal' : 'text-fog-400'">0{{ i + 1 }}</span>
          <h3 class="text-h3-sm font-medium">
            {{ step.title }}
          </h3>
          <p class="text-base leading-relaxed text-fog-300">
            {{ step.text }}
          </p>
        </li>
      </ol>

      <p class="mt-2 border-t border-line-dark pt-6 text-[15px] text-fog-400">
        Cada projeto começa com contexto, objetivos claros e uma recomendação proporcional ao momento do negócio.
      </p>
    </div>
  </section>
</template>
