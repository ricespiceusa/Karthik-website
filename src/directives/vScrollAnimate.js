import { useScrollAnimation } from '@/composables/useScrollAnimation'

export const vScrollAnimate = {
  mounted(el, binding) {
    // Get animation options from binding
    const options = binding.value || {}
    const animationClass = options.animation || 'animate-fade-in-up'
    const delay = options.delay || 0
    const threshold = options.threshold || 0.1
    const rootMargin = options.rootMargin || '0px 0px -50px 0px'
    const triggerOnce = options.triggerOnce !== false

    // Set data attributes for the composable
    el.dataset.animation = animationClass
    el.dataset.delay = delay.toString()

    // Create intersection observer for this element
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            // Add animation with delay
            setTimeout(() => {
              el.classList.add(animationClass)

              // Disconnect observer if triggerOnce is true
              if (triggerOnce) {
                observer.disconnect()
              }
            }, delay)
          } else if (!triggerOnce) {
            // Remove animation class when element leaves viewport
            el.classList.remove(animationClass)
          }
        })
      },
      {
        threshold,
        rootMargin
      }
    )

    // Start observing
    observer.observe(el)

    // Store observer on element for cleanup
    el._scrollObserver = observer
  },

  updated(el, binding) {
    // Update data attributes if binding changed
    const options = binding.value || {}
    const animationClass = options.animation || 'animate-fade-in-up'
    const delay = options.delay || 0

    el.dataset.animation = animationClass
    el.dataset.delay = delay.toString()
  },

  unmounted(el) {
    // Cleanup observer
    if (el._scrollObserver) {
      el._scrollObserver.disconnect()
      delete el._scrollObserver
    }
  }
}

// Plugin installer
export const ScrollAnimatePlugin = {
  install(app) {
    app.directive('scroll-animate', vScrollAnimate)
  }
}

// Auto-install when used as a module
if (typeof window !== 'undefined' && window.Vue) {
  window.Vue.use(ScrollAnimatePlugin)
}
