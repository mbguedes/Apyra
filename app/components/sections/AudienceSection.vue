<script setup lang="ts">
import { audiences, contact } from '~/data/site'
</script>

<template>
  <section id="para-quem" aria-labelledby="para-quem-title" class="bg-paper text-ink">
    <div class="container-x section-y">
      <SectionHeading
        id="para-quem-title"
        tone="light"
        label="Para quem"
        title="O mesmo método, na escala do seu negócio."
        lead="Uma operação de grande conta para quem já investe pesado e para quem está começando a anunciar."
      />

      <div class="grid gap-px border-y border-line-light bg-line-light md:grid-cols-2">
        <article
          v-for="(group, i) in audiences"
          :key="group.label"
          v-reveal="i"
          class="bg-paper py-10 md:px-10 md:first:pl-0 md:last:pr-0"
        >
          <p class="label-mono mb-5 text-signal-ink">
            {{ group.label }}
          </p>
          <h3 class="mb-8 max-w-[440px] text-h3-sm font-medium md:min-h-[3.75em] md:text-h3">
            {{ group.title }}
          </h3>
          <ul>
            <li
              v-for="item in group.items"
              :key="item"
              class="flex gap-4 border-t border-line-light py-3.5 text-base text-muted"
            >
              <span aria-hidden="true" class="mt-[0.6em] block h-1.5 w-1.5 shrink-0 rotate-45 bg-signal-mark" />
              {{ item }}
            </li>
          </ul>
        </article>
      </div>

      <div class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-3">
        <CtaButton :href="contact.whatsappUrl" tone="light" track="para-quem">
          Conversar sobre o meu cenário
        </CtaButton>
        <p class="text-sm text-muted">
          A recomendação é proporcional ao momento do negócio.
        </p>
      </div>
    </div>
  </section>
</template>
