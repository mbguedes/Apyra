<script setup lang="ts">
const title = 'Octant Digital — Engenharia da performance'
const description
  = 'Estratégia, mídia e tecnologia para transformar presença digital em crescimento mensurável. Mídia full funnel, dados, BI e automação comercial para marcas em expansão e negócios locais.'

useSeoMeta({ title, ogTitle: title, description, ogDescription: description })

useHead({
  script: [{
    type: 'application/ld+json',
    innerHTML: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'ProfessionalService',
      'name': 'Octant Digital',
      'url': 'https://octantdigital.com.br',
      'slogan': 'Engenharia da performance',
      'email': 'stefan.fagury@octantdigital.com.br',
      'telephone': '+55-11-94996-8105',
      'areaServed': 'BR',
      'founder': [
        { '@type': 'Person', 'name': 'Stefan Fagury' },
        { '@type': 'Person', 'name': 'Márcio B. Guedes' },
      ],
    }),
  }],
})
</script>

<template>
  <div>
    <HeroSection />
    <ProofStrip />
    <ChallengeSection />
    <MethodSection />
    <SolutionsSection />
    <MediaSection />
    <DataAiSection />
    <AudienceSection />
    <DifferentialsSection />
    <FoundersSection />
    <StartSection />
    <FinalCta />
  </div>
</template>
