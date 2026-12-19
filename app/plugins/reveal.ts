/**
 * Directive v-reveal : fait apparaître un élément quand il entre dans le viewport.
 *
 * Les animations s'exécutent toujours (choix assumé : sans elles la navigation paraît plate).
 * Seul repli : navigateur sans IntersectionObserver → contenu visible immédiatement.
 * Option : v-reveal="index" décale l'apparition (90 ms par rang) pour créer une cascade.
 * Les observateurs sont déconnectés au démontage (évite les fuites lors des changements de page).
 */
export default defineNuxtPlugin((nuxtApp) => {
  const observers = new WeakMap<HTMLElement, IntersectionObserver>()

  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement, binding: { value?: number }) {
      // Pas d'IntersectionObserver : on affiche directement.
      if (!('IntersectionObserver' in window)) {
        el.classList.add('is-visible')
        return
      }

      el.classList.add('reveal')
      const observer = new IntersectionObserver(([entry]) => {
        if (!entry?.isIntersecting) return
        el.classList.add('is-visible')
        el.animate(
          [
            { opacity: 0, transform: 'translate3d(0, 22px, 0)' },
            { opacity: 1, transform: 'translate3d(0, 0, 0)' }
          ],
          { duration: 680, delay: (binding.value || 0) * 90, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }
        )
        observer.disconnect()
      }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' })
      observers.set(el, observer)
      observer.observe(el)
    },
    unmounted(el: HTMLElement, binding: { value?: number }) {
      observers.get(el)?.disconnect()
      observers.delete(el)
    }
  })
})
