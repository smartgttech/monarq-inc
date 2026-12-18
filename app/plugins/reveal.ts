/**
 * Directive v-reveal : fait apparaître un élément quand il entre dans le viewport.
 *
 * Correctifs de cette version :
 *  - respecte `prefers-reduced-motion` (exigence du cahier de conception §10) :
 *    le contenu est alors visible immédiatement, sans animation ;
 *  - déconnecte l'observateur au démontage (évite les fuites lors des changements de page).
 */
export default defineNuxtPlugin((nuxtApp) => {
  const observers = new WeakMap<HTMLElement, IntersectionObserver>()

  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement) {
      const reduceMotion = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
      // Pas d'animation possible ou souhaitée : on affiche directement.
      if (reduceMotion || !('IntersectionObserver' in window)) {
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
          { duration: 680, easing: 'cubic-bezier(.22, 1, .36, 1)', fill: 'both' }
        )
        observer.disconnect()
      }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' })
      observers.set(el, observer)
      observer.observe(el)
    },
    unmounted(el: HTMLElement) {
      observers.get(el)?.disconnect()
      observers.delete(el)
    }
  })
})
