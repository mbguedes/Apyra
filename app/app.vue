<template>
  <div class="min-h-screen bg-ink text-paper">
    <a
      href="#conteudo"
      class="sr-only z-[60] rounded-lg bg-paper px-4 py-3 font-medium text-ink focus:not-sr-only focus:fixed focus:left-4 focus:top-4"
    >Pular para o conteúdo</a>
    <AppHeader />
    <main id="conteudo">
      <NuxtPage />
    </main>
    <SiteFooter />
  </div>
</template>
