<script setup lang="ts">
import { mediaChannels, mediaStages } from '~/data/site'
</script>

<template>
  <section id="midia" aria-labelledby="midia-title">
    <div class="container-x section-y">
      <SectionHeading
        id="midia-title"
        label="Mídia & aquisição"
        title="Apareça para as pessoas certas. No momento certo."
        lead="Estratégia de canais e campanhas desenhada para acompanhar a jornada completa do consumidor."
      />

      <div class="grid gap-12 lg:grid-cols-2 lg:gap-16">
        <div>
          <p class="label-mono mb-4 text-fog-400">
            Cobertura de jornada
          </p>
          <ul>
            <li
              v-for="channel in mediaChannels"
              :key="channel"
              class="flex gap-4 border-b border-line-dark py-4 text-lg last:border-b-0"
            >
              <span aria-hidden="true" class="mt-[0.55em] block h-1.5 w-1.5 shrink-0 rotate-45 bg-fog-400" />
              {{ channel }}
            </li>
          </ul>
        </div>

        <figure v-reveal class="rounded-xl border border-line-dark p-6 md:p-8">
          <div class="flex flex-col gap-7">
            <div v-for="(stage, i) in mediaStages" :key="stage.title">
              <div class="mb-2.5 flex items-baseline justify-between gap-4">
                <span class="text-lg font-medium">{{ stage.title }}</span>
                <span class="font-mono text-label" :class="i === mediaStages.length - 1 ? 'text-signal' : 'text-fog-400'">{{ stage.text }}</span>
              </div>
              <div class="h-2.5 rounded-sm bg-ink-raised">
                <div
                  class="h-full rounded-sm"
                  :class="i === mediaStages.length - 1 ? 'bg-signal' : i === 0 ? 'bg-fog-500/60' : 'bg-fog-400'"
                  :style="{ width: stage.width }"
                />
              </div>
            </div>
          </div>
          <figcaption class="mt-8 border-t border-line-dark pt-5 text-[15px] leading-relaxed text-fog-300">
            A estratégia define o papel de cada canal e a métrica que realmente importa em cada etapa.
          </figcaption>
        </figure>
      </div>
    </div>
  </section>
</template>
