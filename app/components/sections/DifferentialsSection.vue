<script setup lang="ts">
import { differentials } from '~/data/site'
</script>

<template>
  <section id="diferenciais" aria-labelledby="diferenciais-title" class="border-t border-line-light bg-paper text-ink">
    <div class="container-x section-y">
      <SectionHeading
        id="diferenciais-title"
        tone="light"
        label="Nossos diferenciais"
        title="Estratégia com profundidade técnica. Execução com transparência."
        lead="Não entregamos apenas tarefas: estruturamos uma operação que evolui junto com o negócio."
      />

      <ol class="grid gap-x-16 md:grid-cols-2">
        <li
          v-for="(item, i) in differentials"
          :key="item.title"
          v-reveal="i % 2"
          class="flex gap-6 border-t border-line-light py-7"
        >
          <span class="w-8 shrink-0 pt-1 font-mono text-label text-signal-ink">0{{ i + 1 }}</span>
          <div>
            <h3 class="mb-2 text-h3-sm font-medium">
              {{ item.title }}
            </h3>
            <p class="text-base leading-relaxed text-muted">
              {{ item.text }}
            </p>
          </div>
        </li>
      </ol>

      <p v-reveal class="mt-14 max-w-[820px] text-h2-sm font-medium md:mt-20 md:text-h2">
        Não é sobre fazer mais marketing. É sobre fazer o investimento gerar mais valor.
      </p>
    </div>
  </section>
</template>
