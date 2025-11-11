<template>
  <section class="counter-section">
    <v-parallax
      src="/images/bg/counter-bg-tb7-1.jpg"
      class="counter-parallax"
    >
      <!-- Background Elements -->
      <div class="counter-bg-elements">
        <div class="bg-particles">
          <div class="particle particle-1"></div>
          <div class="particle particle-2"></div>
          <div class="particle particle-3"></div>
          <div class="particle particle-4"></div>
          <div class="particle particle-5"></div>
          <div class="particle particle-6"></div>
        </div>
        <div class="bg-waves">
          <div class="wave wave-1"></div>
          <div class="wave wave-2"></div>
          <div class="wave wave-3"></div>
        </div>
      </div>

      <div class="counter-overlay">
        <div class="counter-gradient"></div>
        <div class="counter-pattern"></div>
      </div>

      <v-container class="counter-content">
        <v-row class="justify-center align-stretch">
          <v-col
            v-for="(counter, index) in counters"
            :key="index"
            cols="6"
            md="3"
            class="text-center d-flex"
          >
            <div class="counter-item" v-scroll-animate="{ delay: index * 200 }">
              <div class="counter-card card-modern card-glass hover-lift">
                <div class="counter-icon-wrapper">
                  <div class="counter-icon-bg">
                    <v-icon class="counter-icon animate-pulse">{{ counter.icon }}</v-icon>
                  </div>
                  <div class="icon-ring"></div>
                </div>

                <div class="counter-content-wrapper">
                  <div class="counter-number animate-scale-in" :class="`animate-stagger-${index + 2}`">
                    <span class="number-value">{{ displayNumber(counter, index) }}</span>
                    <span v-if="counter.suffix" class="number-suffix">{{ counter.suffix }}</span>
                    <div class="number-glow"></div>
                  </div>

                  <div class="counter-title animate-fade-in-up" :class="`animate-stagger-${index + 3}`">
                    {{ counter.title }}
                  </div>

                  <div class="counter-description">
                    {{ counter.description }}
                  </div>
                </div>

                <div class="counter-progress">
                  <div class="progress-bar">
                    <div
                      class="progress-fill"
                      :style="{ width: getProgressWidth(counter, index) + '%' }"
                    ></div>
                  </div>
                </div>

                <div class="counter-sparkles">
                  <div class="sparkle sparkle-1"></div>
                  <div class="sparkle sparkle-2"></div>
                  <div class="sparkle sparkle-3"></div>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>

        <!-- Achievement Banner -->
        <v-row class="justify-center mt-8">
          <v-col cols="12" md="8">
            <div class="achievement-banner animate-fade-in-up animate-stagger-5">
              <div class="banner-content card-modern card-glass">
                <div class="banner-icon">
                  <v-icon class="animate-bounce">mdi-star-circle</v-icon>
                </div>
                <div class="banner-text">
                  <h3 class="banner-title">Trusted by Industry Leaders</h3>
                  <p class="banner-description">
                    Join hundreds of satisfied clients who trust us with their digital transformation
                  </p>
                </div>
                <div class="banner-arrow">
                  <v-icon class="animate-pulse">mdi-chevron-right</v-icon>
                </div>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </v-parallax>
  </section>
</template>

<script>
export default {
  name: 'CounterSection',
  data() {
    return {
      counters: [
        {
          icon: 'mdi-briefcase-check',
          number: 150,
          suffix: '+',
          title: 'Successful Projects',
          description: 'Delivered on time & budget',
          target: 150,
          duration: 2000
        },
        {
          icon: 'mdi-account-group',
          number: 500,
          suffix: '+',
          title: 'Happy Clients',
          description: 'Across 25+ countries',
          target: 500,
          duration: 2500
        },
        {
          icon: 'mdi-account-star',
          number: 25,
          suffix: '+',
          title: 'Skilled Experts',
          description: 'Certified professionals',
          target: 25,
          duration: 1800
        },
        {
          icon: 'mdi-trophy',
          number: 15,
          suffix: '+',
          title: 'Awards Won',
          description: 'Industry recognition',
          target: 15,
          duration: 1500
        }
      ],
      animatedNumbers: [0, 0, 0, 0],
      progressWidths: [0, 0, 0, 0],
      isVisible: false
    }
  },
  mounted() {
    this.setupIntersectionObserver()
  },
  methods: {
    setupIntersectionObserver() {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting && !this.isVisible) {
              this.isVisible = true
              this.startAnimations()
            }
          })
        },
        { threshold: 0.3 }
      )

      this.$nextTick(() => {
        const element = this.$el
        if (element) {
          observer.observe(element)
        }
      })
    },

    startAnimations() {
      this.counters.forEach((counter, index) => {
        // Animate numbers
        this.animateNumber(counter.target, index, counter.duration)

        // Animate progress bars
        setTimeout(() => {
          this.animateProgress(index, counter.duration)
        }, 500)
      })
    },

    animateNumber(target, index, duration) {
      const start = 0
      const startTime = performance.now()

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)

        // Easing function for smooth animation
        const easeOutCubic = 1 - Math.pow(1 - progress, 3)
        const currentValue = Math.floor(start + (target - start) * easeOutCubic)

        this.$set(this.animatedNumbers, index, currentValue)

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }

      requestAnimationFrame(animate)
    },

    animateProgress(index, duration) {
      const startTime = performance.now()

      const animate = (currentTime) => {
        const elapsed = currentTime - startTime
        const progress = Math.min(elapsed / duration, 1)

        const easeOutCubic = 1 - Math.pow(1 - progress, 3)
        const width = Math.floor(100 * easeOutCubic)

        this.$set(this.progressWidths, index, width)

        if (progress < 1) {
          requestAnimationFrame(animate)
        }
      }

      requestAnimationFrame(animate)
    },

    displayNumber(counter, index) {
      return this.isVisible ? this.animatedNumbers[index] : 0
    },

    getProgressWidth(counter, index) {
      return this.progressWidths[index]
    }
  }
}
</script>

<style lang="scss" scoped>
.counter-section {
  position: relative;
  width: 100%;
  margin: 0;
  padding: 0;

  // Background Elements
  .counter-bg-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    pointer-events: none;

    .bg-particles {
      .particle {
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(255, 255, 255, 0.6);
        border-radius: 50%;
        animation: float-particle-counter 8s ease-in-out infinite;

        &.particle-1 { top: 20%; left: 10%; animation-delay: 0s; }
        &.particle-2 { top: 40%; right: 15%; animation-delay: 2s; }
        &.particle-3 { bottom: 30%; left: 20%; animation-delay: 4s; }
        &.particle-4 { top: 60%; right: 25%; animation-delay: 1s; }
        &.particle-5 { bottom: 20%; left: 70%; animation-delay: 3s; }
        &.particle-6 { top: 80%; right: 5%; animation-delay: 5s; }
      }
    }

    .bg-waves {
      .wave {
        position: absolute;
        width: 200%;
        height: 100%;
        background: rgba(255, 255, 255, 0.03);
        animation: wave-flow 15s ease-in-out infinite;

        &.wave-1 {
          top: 0;
          left: -50%;
          animation-delay: 0s;
          transform: skewY(-2deg);
        }

        &.wave-2 {
          top: 20%;
          left: -50%;
          animation-delay: 5s;
          transform: skewY(1deg);
          opacity: 0.5;
        }

        &.wave-3 {
          bottom: 0;
          left: -50%;
          animation-delay: 10s;
          transform: skewY(-1deg);
          opacity: 0.3;
        }
      }
    }
  }

  .counter-parallax {
    position: relative;
    width: 100%;
    min-height: auto !important;
    padding: 4rem 0 !important;

    ::v-deep .v-parallax__content {
      padding: 4rem 0;
    }

    .counter-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;

      .counter-gradient {
        width: 100%;
        height: 100%;
        background: linear-gradient(
          135deg,
          rgba(102, 126, 234, 0.95) 0%,
          rgba(118, 75, 162, 0.9) 30%,
          rgba(79, 172, 254, 0.85) 60%,
          rgba(43, 233, 179, 0.8) 100%
        );
        backdrop-filter: blur(2px);
      }

      .counter-pattern {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background-image:
          radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 2px, transparent 2px),
          radial-gradient(circle at 75% 75%, rgba(255, 255, 255, 0.05) 1px, transparent 1px);
        background-size: 40px 40px, 20px 20px;
        animation: pattern-shift 20s ease-in-out infinite;
      }
    }
  }

  .counter-content {
    position: relative;
    z-index: 3;
    color: white;
    padding: 2rem 0;

    .v-row {
      .v-col {
        flex: 0 0 auto;
        max-width: 25%;
        width: 25%;

        @media (max-width: 959px) {
          max-width: 50%;
          width: 50%;
        }
      }
    }
  }

  .counter-item {
    padding: 1rem;
    display: flex;
    height: 100%;
    width: 100%;

    .counter-card {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: var(--border-radius-xl);
      padding: 2rem 1.5rem;
      text-align: center;
      position: relative;
      overflow: hidden;
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
      display: flex;
      flex-direction: column;
      justify-content: space-between;
      width: 100%;
      min-height: 350px;
      max-width: 100%;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
        transition: left 0.5s ease;
      }

      &:hover::before {
        left: 100%;
      }

      &:hover {
        transform: translateY(-10px) scale(1.05);
        box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
        background: rgba(255, 255, 255, 0.15);
      }
    }

    .counter-icon-wrapper {
      margin-bottom: 1.5rem;
      position: relative;

      .counter-icon-bg {
        width: 80px;
        height: 80px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto;
        backdrop-filter: blur(10px);
        border: 2px solid rgba(255, 255, 255, 0.3);
        position: relative;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

        &:hover {
          transform: scale(1.1);
          background: rgba(255, 255, 255, 0.3);
        }

        .counter-icon {
          font-size: 2.5rem;
          color: white;
          filter: drop-shadow(0 2px 4px rgba(0, 0, 0, 0.2));
        }
      }

      .icon-ring {
        position: absolute;
        top: -5px;
        left: -5px;
        right: -5px;
        bottom: -5px;
        border: 2px solid transparent;
        border-radius: 50%;
        background: linear-gradient(45deg, #667eea, #764ba2, #4facfe, #43e97b) border-box;
        mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
        mask-composite: subtract;
        -webkit-mask-composite: xor;
        animation: ring-rotate 3s linear infinite;
        opacity: 0;

        .counter-card:hover & {
          opacity: 1;
        }
      }
    }

    .counter-content-wrapper {
      flex: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      
      .counter-number {
        font-size: clamp(2.5rem, 6vw, 4.5rem);
        font-weight: 800;
        line-height: 1;
        margin-bottom: 0.75rem;
        position: relative;
        display: inline-flex;
        align-items: baseline;
        justify-content: center;
        width: 100%;

        .number-value {
          background: linear-gradient(135deg, #ffffff 0%, #f0f8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
        }

        .number-suffix {
          font-size: 1.8rem;
          margin-left: 0.25rem;
          opacity: 0.9;
          font-weight: 600;
        }

        .number-glow {
          position: absolute;
          top: -10px;
          left: -10px;
          right: -10px;
          bottom: -10px;
          background: radial-gradient(
            circle,
            rgba(255, 255, 255, 0.2) 0%,
            transparent 70%
          );
          border-radius: 50%;
          opacity: 0;
          animation: number-glow-pulse 2s ease-in-out infinite;

          .counter-card:hover & {
            opacity: 1;
          }
        }
      }

      .counter-title {
        font-size: 1.1rem;
        font-weight: 600;
        margin-bottom: 0.5rem;
        text-transform: uppercase;
        letter-spacing: 1px;
        opacity: 0.95;
        min-height: 2.2rem;
        display: flex;
        align-items: center;
        justify-content: center;
      }

      .counter-description {
        font-size: 0.85rem;
        opacity: 0.8;
        line-height: 1.4;
        font-weight: 400;
        min-height: 2.4rem;
        display: flex;
        align-items: center;
        justify-content: center;
      }
    }

    .counter-progress {
      margin-top: 1.5rem;

      .progress-bar {
        width: 100%;
        height: 4px;
        background: rgba(255, 255, 255, 0.2);
        border-radius: 2px;
        overflow: hidden;
        position: relative;

        .progress-fill {
          height: 100%;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 50%, #4facfe 100%);
          border-radius: 2px;
          transition: width 0.1s ease;
          position: relative;

          &::after {
            content: '';
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.4), transparent);
            animation: progress-shine 2s ease-in-out infinite;
          }
        }
      }
    }

    .counter-sparkles {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;

      .sparkle {
        position: absolute;
        width: 3px;
        height: 3px;
        background: rgba(255, 255, 255, 0.8);
        border-radius: 50%;
        animation: sparkle-float 3s ease-in-out infinite;

        &.sparkle-1 {
          top: 15%;
          right: 15%;
          animation-delay: 0s;
        }

        &.sparkle-2 {
          bottom: 20%;
          left: 10%;
          animation-delay: 1s;
        }

        &.sparkle-3 {
          top: 60%;
          right: 5%;
          animation-delay: 2s;
        }
      }
    }
  }

  .achievement-banner {
    margin-top: 3rem;

    .banner-content {
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: var(--border-radius-xl);
      padding: 2rem;
      display: flex;
      align-items: center;
      gap: 1.5rem;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

      &:hover {
        transform: translateY(-5px);
        background: rgba(255, 255, 255, 0.15);
        box-shadow: 0 15px 40px rgba(0, 0, 0, 0.2);
      }

      .banner-icon {
        flex-shrink: 0;
        width: 60px;
        height: 60px;
        background: var(--primary-gradient);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        font-size: 1.8rem;
        box-shadow: var(--shadow-medium);
      }

      .banner-text {
        flex: 1;

        .banner-title {
          font-size: 1.4rem;
          font-weight: 700;
          margin-bottom: 0.5rem;
          color: white;
        }

        .banner-description {
          font-size: 1rem;
          color: rgba(255, 255, 255, 0.9);
          line-height: 1.5;
          margin: 0;
        }
      }

      .banner-arrow {
        flex-shrink: 0;
        color: white;
        font-size: 1.5rem;
        opacity: 0.7;
        transition: all 0.3s ease;

        .banner-content:hover & {
          opacity: 1;
          transform: translateX(5px);
        }
      }
    }
  }
}

// Keyframe Animations
@keyframes float-particle-counter {
  0%, 100% {
    transform: translateY(0px) translateX(0px) scale(1);
    opacity: 0.3;
  }
  25% {
    transform: translateY(-20px) translateX(10px) scale(1.2);
    opacity: 0.7;
  }
  50% {
    transform: translateY(-10px) translateX(-10px) scale(0.8);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-30px) translateX(5px) scale(1.1);
    opacity: 0.6;
  }
}

@keyframes wave-flow {
  0% {
    transform: translateX(0) skewY(-2deg);
  }
  50% {
    transform: translateX(-25%) skewY(-2deg);
  }
  100% {
    transform: translateX(-50%) skewY(-2deg);
  }
}

@keyframes pattern-shift {
  0%, 100% {
    background-position: 0 0, 0 0;
  }
  50% {
    background-position: 20px 20px, 10px 10px;
  }
}

@keyframes ring-rotate {
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
}

@keyframes number-glow-pulse {
  0%, 100% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 0.6;
    transform: scale(1.2);
  }
}

@keyframes sparkle-float {
  0%, 100% {
    transform: translateY(0px) scale(1);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-10px) scale(1.2);
    opacity: 1;
  }
}

@keyframes progress-shine {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(100%);
  }
}

// Responsive Design
@media (max-width: 1024px) {
  .counter-section {
    .counter-item .counter-card {
      padding: 1.5rem 1rem;

      .counter-icon-wrapper .counter-icon-bg {
        width: 70px;
        height: 70px;

        .counter-icon {
          font-size: 2rem;
        }
      }

      .counter-content-wrapper .counter-number {
        font-size: clamp(2rem, 5vw, 3.5rem);
      }
    }

    .achievement-banner .banner-content {
      padding: 1.5rem;
      gap: 1rem;

      .banner-text .banner-title {
        font-size: 1.2rem;
      }
    }
  }
}

@media (max-width: 768px) {
  .counter-section {
    .counter-parallax {
      height: 450px !important;
    }

    .counter-item {
      padding: 0.5rem;

      .counter-card {
        padding: 1.5rem 1rem;

        .counter-icon-wrapper .counter-icon-bg {
          width: 60px;
          height: 60px;

          .counter-icon {
            font-size: 1.8rem;
          }
        }

        .counter-content-wrapper {
          .counter-number {
            font-size: clamp(1.8rem, 4vw, 2.8rem);

            .number-suffix {
              font-size: 1.4rem;
            }
          }

          .counter-title {
            font-size: 1rem;
          }

          .counter-description {
            font-size: 0.8rem;
          }
        }
      }
    }

    .achievement-banner {
      margin-top: 2rem;

      .banner-content {
        flex-direction: column;
        text-align: center;
        gap: 1rem;

        .banner-text {
          order: 2;
        }

        .banner-arrow {
          order: 3;
        }
      }
    }

    .counter-bg-elements {
      .bg-particles .particle {
        width: 3px;
        height: 3px;
      }
    }
  }
}

@media (max-width: 480px) {
  .counter-section {
    .counter-parallax {
      padding: 3rem 0 !important;

      ::v-deep .v-parallax__content {
        padding: 3rem 0;
      }
    }

    .counter-item .counter-card {
      padding: 1rem 0.75rem;

      .counter-content-wrapper .counter-number {
        font-size: clamp(1.5rem, 3vw, 2.2rem);
      }
    }

    .achievement-banner .banner-content {
      padding: 1rem;

      .banner-icon {
        width: 50px;
        height: 50px;
        font-size: 1.5rem;
      }

      .banner-text .banner-title {
        font-size: 1.1rem;
      }
    }
  }
}
</style>
