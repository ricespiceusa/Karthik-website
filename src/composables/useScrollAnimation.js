import { ref, onMounted, onUnmounted } from 'vue'

export function useScrollAnimation(options = {}) {
  const {
    threshold = 0.1,
    rootMargin = '0px 0px -50px 0px',
    triggerOnce = true
  } = options

  const elements = ref([])
  const observer = ref(null)
  const animatedElements = ref(new Set())

  const observe = () => {
    if (!observer.value) {
      observer.value = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const element = entry.target
              const animationClass = element.dataset.animation || 'animate-fade-in-up'
              const delay = element.dataset.delay || 0

              // Add animation with delay if specified
              setTimeout(() => {
                element.classList.add(animationClass)
                animatedElements.value.add(element)

                // Stop observing if triggerOnce is true
                if (triggerOnce) {
                  observer.value.unobserve(element)
                }
              }, delay)
            } else if (!triggerOnce && animatedElements.value.has(entry.target)) {
              // Remove animation class when element leaves viewport (if not triggerOnce)
              const element = entry.target
              const animationClass = element.dataset.animation || 'animate-fade-in-up'
              element.classList.remove(animationClass)
              animatedElements.value.delete(element)
            }
          })
        },
        {
          threshold,
          rootMargin
        }
      )
    }

    // Observe all registered elements
    elements.value.forEach((element) => {
      if (element && !animatedElements.value.has(element)) {
        observer.value.observe(element)
      }
    })
  }

  const addElement = (element) => {
    if (element && !elements.value.includes(element)) {
      elements.value.push(element)
      if (observer.value) {
        observer.value.observe(element)
      }
    }
  }

  const removeElement = (element) => {
    const index = elements.value.indexOf(element)
    if (index > -1) {
      elements.value.splice(index, 1)
      if (observer.value) {
        observer.value.unobserve(element)
      }
    }
  }

  const refresh = () => {
    // Re-observe all elements (useful after dynamic content changes)
    if (observer.value) {
      observer.value.disconnect()
      observer.value = null
    }
    animatedElements.value.clear()
    observe()
  }

  onMounted(() => {
    observe()
  })

  onUnmounted(() => {
    if (observer.value) {
      observer.value.disconnect()
    }
  })

  return {
    addElement,
    removeElement,
    refresh,
    elements: readonly(elements),
    animatedElements: readonly(animatedElements)
  }
}

// Utility function to create staggered animations
export function createStaggeredAnimation(elements, baseDelay = 100, increment = 100) {
  elements.forEach((element, index) => {
    if (element) {
      element.dataset.delay = (baseDelay + (index * increment)).toString()
      element.dataset.animation = 'animate-fade-in-up'
    }
  })
}

// Predefined animation classes that can be added to main.scss
export const animationClasses = {
  'animate-fade-in': `
    .animate-fade-in {
      opacity: 0;
      animation: fadeIn 0.6s ease-out forwards;
    }

    @keyframes fadeIn {
      from { opacity: 0; }
      to { opacity: 1; }
    }
  `,

  'animate-fade-in-up': `
    .animate-fade-in-up {
      opacity: 0;
      transform: translateY(30px);
      animation: fadeInUp 0.8s ease-out forwards;
    }

    @keyframes fadeInUp {
      from {
        opacity: 0;
        transform: translateY(30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,

  'animate-fade-in-down': `
    .animate-fade-in-down {
      opacity: 0;
      transform: translateY(-30px);
      animation: fadeInDown 0.8s ease-out forwards;
    }

    @keyframes fadeInDown {
      from {
        opacity: 0;
        transform: translateY(-30px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,

  'animate-fade-in-left': `
    .animate-fade-in-left {
      opacity: 0;
      transform: translateX(-30px);
      animation: fadeInLeft 0.8s ease-out forwards;
    }

    @keyframes fadeInLeft {
      from {
        opacity: 0;
        transform: translateX(-30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `,

  'animate-fade-in-right': `
    .animate-fade-in-right {
      opacity: 0;
      transform: translateX(30px);
      animation: fadeInRight 0.8s ease-out forwards;
    }

    @keyframes fadeInRight {
      from {
        opacity: 0;
        transform: translateX(30px);
      }
      to {
        opacity: 1;
        transform: translateX(0);
      }
    }
  `,

  'animate-scale-in': `
    .animate-scale-in {
      opacity: 0;
      transform: scale(0.8);
      animation: scaleIn 0.6s ease-out forwards;
    }

    @keyframes scaleIn {
      from {
        opacity: 0;
        transform: scale(0.8);
      }
      to {
        opacity: 1;
        transform: scale(1);
      }
    }
  `,

  'animate-slide-in-bottom': `
    .animate-slide-in-bottom {
      opacity: 0;
      transform: translateY(100px);
      animation: slideInBottom 0.8s ease-out forwards;
    }

    @keyframes slideInBottom {
      from {
        opacity: 0;
        transform: translateY(100px);
      }
      to {
        opacity: 1;
        transform: translateY(0);
      }
    }
  `,

  'animate-bounce-in': `
    .animate-bounce-in {
      opacity: 0;
      transform: scale(0.3);
      animation: bounceIn 0.8s ease-out forwards;
    }

    @keyframes bounceIn {
      0% {
        opacity: 0;
        transform: scale(0.3);
      }
      50% {
        opacity: 1;
        transform: scale(1.05);
      }
      70% {
        transform: scale(0.9);
      }
      100% {
        opacity: 1;
        transform: scale(1);
      }
    }
  `,

  'animate-float': `
    .animate-float {
      animation: float 6s ease-in-out infinite;
    }

    @keyframes float {
      0%, 100% { transform: translateY(0px); }
      50% { transform: translateY(-20px); }
    }
  `,

  'animate-pulse': `
    .animate-pulse {
      animation: pulse 2s cubic-bezier(0.4, 0, 0.6, 1) infinite;
    }

    @keyframes pulse {
      0%, 100% {
        opacity: 1;
      }
      50% {
        opacity: .5;
      }
    }
  `,

  'animate-shimmer': `
    .animate-shimmer {
      position: relative;
      overflow: hidden;
    }

    .animate-shimmer::before {
      content: '';
      position: absolute;
      top: 0;
      left: -100%;
      width: 100%;
      height: 100%;
      background: linear-gradient(
        90deg,
        transparent,
        rgba(255, 255, 255, 0.2),
        transparent
      );
      animation: shimmer 1.5s infinite;
    }

    @keyframes shimmer {
      0% { left: -100%; }
      100% { left: 100%; }
    }
  `
}
