export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', {
    mounted(el: HTMLElement) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
      if (reducedMotion || !('IntersectionObserver' in window)) {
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
        observer.unobserve(el)
        observer.disconnect()
      }, { threshold: 0.12, rootMargin: '0px 0px -4% 0px' })
      observer.observe(el)
    }
  })
})
