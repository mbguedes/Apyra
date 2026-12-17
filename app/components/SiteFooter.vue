<script setup lang="ts">
import { contact, nav } from '~/data/site'

const year = new Date().getFullYear()
</script>

<template>
  <footer class="border-t border-line-dark bg-ink-deep">
    <div class="container-x flex flex-wrap items-start justify-between gap-x-12 gap-y-8 py-12">
      <div>
        <BrandLogo :size="24" />
        <p class="mt-3 font-mono text-xs text-fog-400">
          Engenharia da performance
        </p>
      </div>
      <nav aria-label="Rodapé">
        <ul class="flex flex-wrap gap-x-6 gap-y-2 text-sm text-fog-300">
          <li v-for="item in nav" :key="item.href">
            <a :href="item.href" class="hover:text-paper">{{ item.label }}</a>
          </li>
        </ul>
      </nav>
      <div class="text-sm text-fog-300">
        <p>
          <a :href="`mailto:${contact.email}`" class="hover:text-paper">{{ contact.email }}</a>
        </p>
        <p class="mt-1">
          {{ contact.domain }}
        </p>
      </div>
    </div>
    <div class="container-x border-t border-line-dark py-6">
      <p class="text-xs text-fog-500">
        © {{ year }} Octant Digital. Todos os direitos reservados.
      </p>
    </div>
  </footer>
</template>
