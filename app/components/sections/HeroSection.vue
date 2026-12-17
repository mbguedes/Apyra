<script setup lang="ts">
import { contact } from '~/data/site'
</script>

<template>
  <section id="topo" aria-labelledby="hero-title">
    <div class="container-x flex flex-wrap items-center gap-x-12 gap-y-14 pb-16 pt-14 md:pb-24 md:pt-24">
      <div class="min-w-0 flex-[1_1_520px]">
        <p class="label-mono mb-6 text-fog-400 md:mb-7">
          23°33′S · 46°38′W — São Paulo
        </p>
        <h1 id="hero-title" class="text-display-sm font-medium md:text-display">
          Engenharia da performance.
        </h1>
        <p class="mt-6 max-w-[540px] text-lead-sm text-fog-300 md:mt-7 md:text-lead">
          Estratégia, mídia e tecnologia para transformar presença digital em crescimento mensurável.
          Para marcas em expansão e negócios locais que querem saber exatamente onde está o próximo resultado.
        </p>
        <div class="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
          <CtaButton :href="contact.whatsappUrl" track="hero">
            Agendar diagnóstico
          </CtaButton>
          <a
            href="#metodo"
            class="inline-flex min-h-[44px] items-center border-b border-paper/35 text-base transition-colors duration-200 ease-out hover:border-signal hover:text-signal"
          >Conhecer o método</a>
        </div>
      </div>

      <div class="mx-auto w-full max-w-[300px] min-w-0 flex-[1_1_340px] sm:max-w-[440px]">
        <HeroDial />
      </div>
    </div>
  </section>
</template>
