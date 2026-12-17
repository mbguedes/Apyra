// v-reveal: entrada ao rolar, uma única vez (DESIGN.md §7).
// Só anima o que está abaixo da dobra no carregamento, para não piscar o conteúdo visível.
// Valor opcional = posição no grupo (intervalo de 60ms, no máximo 4 passos).
import type { Directive } from 'vue'

const reveal: Directive<HTMLElement, number | undefined> = {
  getSSRProps: () => ({}),
  mounted(el, binding) {
    if (!('IntersectionObserver' in window)) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    if (el.getBoundingClientRect().top < window.innerHeight * 0.9) return

    const step = Math.min(Math.max(Number(binding.value ?? 0), 0), 4)
    el.style.setProperty('--reveal-delay', `${step * 60}ms`)
    el.classList.add('reveal')

    const io = new IntersectionObserver(
      (entries) => {
        if (entries.some(e => e.isIntersecting)) {
          el.classList.add('reveal-in')
          io.disconnect()
        }
      },
      { rootMargin: '0px 0px -8% 0px' },
    )
    io.observe(el)
  },
}

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal)
})
