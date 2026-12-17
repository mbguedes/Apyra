<script setup lang="ts">
import { methodSteps } from '~/data/site'
</script>

<template>
  <section id="metodo" aria-labelledby="metodo-title">
    <div class="container-x section-y">
      <SectionHeading
        id="metodo-title"
        label="O que fazemos"
        title="Transformamos presença digital em performance real."
        lead="Planejamos, ativamos, mensuramos e aprimoramos a jornada para gerar crescimento sustentável."
      />

      <ol class="grid gap-px overflow-hidden rounded-xl border border-line-dark bg-line-dark sm:grid-cols-2 lg:grid-cols-5">
        <li
          v-for="(step, i) in methodSteps"
          :key="step.title"
          v-reveal="i"
          class="flex flex-col bg-ink p-6 lg:min-h-[248px]"
        >
          <div class="mb-10 flex items-center justify-between font-mono text-label">
            <span class="text-fog-400">{{ step.n }}</span>
            <span :class="i === 1 ? 'text-signal' : 'text-fog-500'">{{ step.angle }}</span>
          </div>
          <h3 class="mb-2 text-h3-sm font-medium">
            {{ step.title }}
          </h3>
          <p class="text-[15px] leading-relaxed text-fog-300">
            {{ step.text }}
          </p>
        </li>
      </ol>

      <p class="label-mono mt-6 text-fog-400">
        Uma operação integrada, não um conjunto de ações isoladas.
      </p>
    </div>
  </section>
</template>
