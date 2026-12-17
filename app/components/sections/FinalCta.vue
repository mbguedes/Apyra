<script setup lang="ts">
import { contact } from '~/data/site'
</script>

<template>
  <section id="contato" aria-labelledby="contato-title" class="bg-ink-deep">
    <div class="container-x flex flex-wrap items-center gap-x-16 gap-y-12 py-20 md:py-28">
      <div class="min-w-0 flex-[1_1_520px]">
        <p class="label-mono mb-5 text-signal">
          O próximo passo
        </p>
        <h2 id="contato-title" class="text-display-sm font-medium md:text-[64px] md:leading-[1.02] md:tracking-[-0.035em]">
          Vamos encontrar onde está o seu próximo salto.
        </h2>
        <p class="mt-6 max-w-prose text-lead-sm text-fog-300 md:text-lead">
          Converse com nosso time. Vamos entender seu cenário e identificar as oportunidades que podem
          transformar investimento em crescimento.
        </p>
        <div class="mt-10 flex flex-wrap items-center gap-x-8 gap-y-5">
          <CtaButton :href="contact.whatsappUrl" track="cta-final">
            Agendar diagnóstico pelo WhatsApp
          </CtaButton>
          <dl class="flex flex-wrap gap-x-8 gap-y-2 text-sm">
            <div>
              <dt class="sr-only">Telefone</dt>
              <dd><a :href="contact.whatsappUrl" target="_blank" rel="noopener noreferrer" class="font-mono text-fog-200 hover:text-signal" @click="trackCta('cta-final-telefone')">{{ contact.phoneLabel }}</a></dd>
            </div>
            <div>
              <dt class="sr-only">E-mail</dt>
              <dd><a :href="`mailto:${contact.email}`" class="text-fog-200 hover:text-signal">{{ contact.email }}</a></dd>
            </div>
          </dl>
        </div>
      </div>
      <div class="mx-auto w-full max-w-[300px] min-w-0 flex-[0_1_300px] opacity-80">
        <HeroDial :animate="false" :caption="false" />
      </div>
    </div>
  </section>
</template>
