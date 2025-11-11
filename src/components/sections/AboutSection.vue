<template>
  <section class="about-section py-16">
    <!-- Background Elements -->
    <div class="about-bg-elements">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
      <div class="floating-dots">
        <div class="dot dot-1"></div>
        <div class="dot dot-2"></div>
        <div class="dot dot-3"></div>
        <div class="dot dot-4"></div>
        <div class="dot dot-5"></div>
      </div>
    </div>

    <v-container>
      <v-row class="align-center">
        <!-- Images -->
        <v-col cols="12" lg="6" class="mb-8 mb-lg-0">
          <div class="about-images animate-fade-in-left">
            <v-row>
              <v-col cols="8">
                <div class="image-container primary-container animate-scale-in">
                  <v-card class="about-image-card primary-image card-modern hover-lift" elevation="0">
                    <v-img
                      src="/images/about/ab-2-1.jpg"
                      height="400"
                      cover
                      class="about-image"
                    />
                    <div class="image-overlay">
                      <div class="image-glow"></div>
                    </div>
                  </v-card>
                </div>
              </v-col>
              <v-col cols="4" class="d-flex flex-column">
                <div class="image-container secondary-container animate-fade-in-up animate-stagger-1">
                  <v-card class="about-image-card card-modern hover-scale" elevation="0">
                    <v-img
                      src="/images/about/ab-2-2.jpg"
                      height="190"
                      cover
                      class="about-image"
                    />
                    <div class="image-overlay"></div>
                  </v-card>
                </div>

                <div class="award-container animate-fade-in-up animate-stagger-2">
                  <v-card class="about-image-card award-card card-modern card-glass hover-glow" elevation="0">
                    <v-card-text class="text-center pa-4">
                      <div class="award-icon-wrapper">
                        <v-icon size="40" class="award-icon animate-bounce">mdi-trophy-award</v-icon>
                      </div>
                      <div class="award-number gradient-text">5+</div>
                      <div class="award-text">Awards Won</div>
                      <div class="award-sparkle sparkle-1"></div>
                      <div class="award-sparkle sparkle-2"></div>
                      <div class="award-sparkle sparkle-3"></div>
                    </v-card-text>
                  </v-card>
                </div>
              </v-col>
            </v-row>

            <!-- Floating Achievement Cards -->
            <div class="floating-achievements">
              <div class="achievement-card animate-fade-in-right animate-stagger-1">
                <div class="achievement-icon">
                  <v-icon>mdi-account-group</v-icon>
                </div>
                <div class="achievement-content">
                  <div class="achievement-number">50+</div>
                  <div class="achievement-label">Happy Clients</div>
                </div>
              </div>

              <div class="achievement-card animate-fade-in-right animate-stagger-2">
                <div class="achievement-icon">
                  <v-icon>mdi-code-tags</v-icon>
                </div>
                <div class="achievement-content">
                  <div class="achievement-number">200+</div>
                  <div class="achievement-label">Projects Done</div>
                </div>
              </div>
            </div>
          </div>
        </v-col>

        <!-- Content -->
        <v-col cols="12" lg="6">
          <div class="about-content animate-fade-in-right">
            <div class="section-subtitle mb-4 animate-fade-in-up animate-stagger-1">
              <v-chip
                class="subtitle-chip hover-glow"
                variant="outlined"
              >
                <v-icon start class="animate-pulse">mdi-account-group</v-icon>
                <span class="chip-text">Who We Are</span>
                <div class="chip-glow"></div>
              </v-chip>
            </div>

            <h2 class="section-title mb-4" v-scroll-animate="{ delay: 400 }">
              Digital Agency to Solve Your
              <span class="gradient-text">IT Problems</span>
              <div class="title-accent-line"></div>
            </h2>

            <div class="about-description-wrapper">
              <p class="about-description mb-6" v-scroll-animate="{ delay: 600 }">
                We are passionate about crafting <span class="highlight-word">cutting-edge software solutions</span> that empower businesses and transform industries. With a talented team of developers, designers, and strategists, we harness the latest technologies.
              </p>

              <p class="about-description mb-8" v-scroll-animate="{ delay: 800 }">
                We are a team of passionate software developers, designers, and tech enthusiasts dedicated to delivering <span class="highlight-word">high-quality software solutions</span> that meet the unique needs of our clients.
              </p>
            </div>

            <div class="about-features mb-8" v-scroll-animate="{ delay: 1000 }">
              <h3 class="features-title mb-4">
                <v-icon class="title-icon animate-bounce">mdi-star-circle</v-icon>
                Provide Skills Services
              </h3>
              <p class="features-subtitle mb-4">
                To innovate and provide exceptional software solutions that drive business success and improve user experiences.
              </p>

              <v-row class="features-list">
                <v-col cols="12" sm="6">
                  <div class="feature-item animate-fade-in-up animate-stagger-1">
                    <div class="feature-icon-wrapper">
                      <v-icon class="feature-icon animate-bounce">mdi-check-circle</v-icon>
                    </div>
                    <span class="feature-text">Custom Software Development</span>
                  </div>
                </v-col>
                <v-col cols="12" sm="6">
                  <div class="feature-item animate-fade-in-up animate-stagger-2">
                    <div class="feature-icon-wrapper">
                      <v-icon class="feature-icon animate-bounce">mdi-check-circle</v-icon>
                    </div>
                    <span class="feature-text">Cloud Solutions & Migration</span>
                  </div>
                </v-col>
                <v-col cols="12" sm="6">
                  <div class="feature-item animate-fade-in-up animate-stagger-3">
                    <div class="feature-icon-wrapper">
                      <v-icon class="feature-icon animate-bounce">mdi-check-circle</v-icon>
                    </div>
                    <span class="feature-text">UI/UX Design Excellence</span>
                  </div>
                </v-col>
                <v-col cols="12" sm="6">
                  <div class="feature-item animate-fade-in-up animate-stagger-4">
                    <div class="feature-icon-wrapper">
                      <v-icon class="feature-icon animate-bounce">mdi-check-circle</v-icon>
                    </div>
                    <span class="feature-text">24/7 Technical Support</span>
                  </div>
                </v-col>
              </v-row>
            </div>

            <div class="about-actions animate-fade-in-up animate-stagger-5">
              <v-btn
                size="large"
                class="btn-modern btn-primary me-4 hover-lift"
                to="/about"
              >
                <v-icon start>mdi-rocket-launch</v-icon>
                About More
                <v-icon end class="btn-arrow">mdi-arrow-right</v-icon>
              </v-btn>

              <div class="contact-info card-modern card-glass hover-glow">
                <div class="contact-icon-wrapper">
                  <v-icon class="contact-icon animate-pulse">mdi-phone-in-talk</v-icon>
                </div>
                <div class="contact-details">
                  <div class="contact-label">Call Any Time</div>
                  <a href="tel:+911132542598" class="contact-number link-hover">
                    (+91) 113254 2598
                  </a>
                </div>
                <div class="contact-glow"></div>
              </div>
            </div>
          </div>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script>
export default {
  name: 'AboutSection'
}
</script>

<style lang="scss" scoped>
// Local variables and mixins for component
$text-color: #1a1a1a;

@mixin gradient-text {
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}
.about-section {
  position: relative;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 50%, #f1f5f9 100%);
  overflow: hidden;

  // Background Elements
  .about-bg-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    pointer-events: none;

    .bg-shape {
      position: absolute;
      border-radius: 50%;
      background: var(--primary-gradient);
      opacity: 0.05;
      animation: float-shape 8s ease-in-out infinite;

      &.shape-1 {
        width: 200px;
        height: 200px;
        top: 10%;
        right: -5%;
        animation-delay: 0s;
      }

      &.shape-2 {
        width: 150px;
        height: 150px;
        bottom: 20%;
        left: -3%;
        background: var(--accent-gradient);
        animation-delay: 3s;
      }

      &.shape-3 {
        width: 100px;
        height: 100px;
        top: 50%;
        right: 20%;
        background: var(--secondary-gradient);
        animation-delay: 6s;
      }
    }

    .floating-dots {
      .dot {
        position: absolute;
        width: 6px;
        height: 6px;
        background: var(--primary-color);
        border-radius: 50%;
        opacity: 0.3;
        animation: float-dot 6s ease-in-out infinite;

        &.dot-1 { top: 25%; left: 15%; animation-delay: 0s; }
        &.dot-2 { top: 45%; right: 25%; animation-delay: 1.5s; }
        &.dot-3 { bottom: 35%; left: 20%; animation-delay: 3s; }
        &.dot-4 { top: 65%; right: 15%; animation-delay: 4.5s; }
        &.dot-5 { bottom: 15%; right: 10%; animation-delay: 6s; }
      }
    }
  }
}

.about-images {
  position: relative;
  z-index: 2;

  .image-container {
    position: relative;

    &.primary-container {
      transform: translateY(-20px);
    }

    &.secondary-container {
      margin-bottom: 1rem;
    }
  }

  .about-image-card {
    overflow: hidden;
    border-radius: var(--border-radius-xl);
    position: relative;

    .about-image {
      transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
    }

    .image-overlay {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: transparent;
      opacity: 0;
      transition: opacity 0.3s ease;

      .card-modern:hover & {
        opacity: 1;
      }

      .image-glow {
        position: absolute;
        top: -50%;
        left: -50%;
        right: -50%;
        bottom: -50%;
        background: transparent;
        opacity: 0;
        transition: opacity 0.3s ease;

        .card-modern:hover & {
          opacity: 1;
        }
      }
    }

    &.award-card {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: -50%;
        left: -50%;
        right: -50%;
        bottom: -50%;
        background: radial-gradient(
          circle,
          rgba(255, 255, 255, 0.1) 0%,
          transparent 70%
        );
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      &:hover::before {
        opacity: 1;
      }

      .award-icon-wrapper {
        margin-bottom: 1rem;

        .award-icon {
          background: rgba(255, 255, 255, 0.2);
          border-radius: 50%;
          padding: 1rem;
          backdrop-filter: blur(10px);
        }
      }

      .award-number {
        font-size: 2.5rem;
        font-weight: 800;
        margin-bottom: 0.5rem;
        text-shadow: 0 2px 4px rgba(0, 0, 0, 0.2);
      }

      .award-text {
        font-size: 0.9rem;
        opacity: 0.9;
        font-weight: 500;
        text-transform: uppercase;
        letter-spacing: 1px;
      }

      .award-sparkle {
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(255, 255, 255, 0.8);
        border-radius: 50%;
        animation: sparkle 2s ease-in-out infinite;

        &.sparkle-1 {
          top: 20%;
          right: 20%;
          animation-delay: 0s;
        }

        &.sparkle-2 {
          bottom: 25%;
          left: 15%;
          animation-delay: 0.5s;
        }

        &.sparkle-3 {
          top: 60%;
          right: 15%;
          animation-delay: 1s;
        }
      }
    }
  }

  .image-decorator {
    position: absolute;
    top: -10px;
    right: -10px;
    z-index: 3;

    .decorator-icon {
      background: var(--primary-gradient);
      color: white;
      border-radius: 50%;
      padding: 0.5rem;
      box-shadow: var(--shadow-medium);
      font-size: 1.5rem;
    }
  }

  .floating-achievements {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 1rem;
    margin-top: 2rem;
    z-index: 3;

    .achievement-card {
      background: white;
      border-radius: var(--border-radius-lg);
      padding: 1rem;
      box-shadow: var(--shadow-soft);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.8);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      position: relative;

      &:hover {
        transform: translateY(-5px) scale(1.05);
        box-shadow: var(--shadow-medium);
      }

      .achievement-icon {
        width: 40px;
        height: 40px;
        background: var(--primary-gradient);
        border-radius: 50%;
        display: flex;
        align-items: center;
        justify-content: center;
        color: white;
        flex-shrink: 0;
      }

      .achievement-content {
        .achievement-number {
          font-size: 1.25rem;
          font-weight: 800;
          color: $text-color;
          line-height: 1;
        }

        .achievement-label {
          font-size: 0.8rem;
          color: rgba(26, 26, 26, 0.7);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
      }
    }
  }
}

.about-content {
  position: relative;
  z-index: 2;

  .section-subtitle {
    .subtitle-chip {
      background: rgba(255, 255, 255, 0.9) !important;
      border: 2px solid var(--primary-color) !important;
      color: var(--primary-color) !important;
      font-weight: 600;
      backdrop-filter: blur(20px);
      border-radius: var(--border-radius-lg);
      padding: 0.5rem 1rem;
      position: relative;
      overflow: hidden;

      &::before {
        content: '';
        position: absolute;
        top: 0;
        left: -100%;
        width: 100%;
        height: 100%;
        background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.1), transparent);
        transition: left 0.5s ease;
      }

      &:hover::before {
        left: 100%;
      }

      .chip-glow {
        position: absolute;
        top: -50%;
        left: -50%;
        right: -50%;
        bottom: -50%;
        background: radial-gradient(
          circle,
          rgba(102, 126, 234, 0.1) 0%,
          transparent 70%
        );
        opacity: 0;
        transition: opacity 0.3s ease;

        .subtitle-chip:hover & {
          opacity: 1;
        }
      }
    }
  }

  .section-title {
    font-size: clamp(2rem, 4vw, 3rem);
    font-weight: 800;
    line-height: 1.2;
    color: $text-color;

    .gradient-text {
      @include gradient-text;
      font-weight: 900;
    }

    .title-accent-line {
      width: 0;
      height: 4px;
      background: var(--primary-gradient);
      margin-top: 0.75rem;
      border-radius: 2px;
      animation: grow-line 1.5s ease-out 0.5s forwards;
    }
  }

  .about-description-wrapper {
    .about-description {
      font-size: 1.1rem;
      line-height: 1.7;
      color: rgba(26, 26, 26, 0.8);

      .highlight-word {
        background: var(--primary-gradient);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        font-weight: 600;
        text-shadow: 0 0 10px rgba(102, 126, 234, 0.2);
      }
    }
  }

  .about-features {
    .features-title {
      font-size: 1.4rem;
      font-weight: 700;
      color: $text-color;
      display: flex;
      align-items: center;
      gap: 0.5rem;

      .title-icon {
        color: var(--primary-color);
        font-size: 1.5rem;
      }
    }

    .features-subtitle {
      color: rgba(26, 26, 26, 0.7);
      font-size: 1rem;
      line-height: 1.6;
    }

    .features-list {
      .feature-item {
        display: flex;
        align-items: center;
        margin-bottom: 1.5rem;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.8);
        border-radius: var(--border-radius-lg);
        backdrop-filter: blur(10px);
        border: 1px solid rgba(255, 255, 255, 0.9);
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

        &:hover {
          transform: translateX(8px);
          box-shadow: var(--shadow-soft);
        }

        .feature-icon-wrapper {
          margin-right: 1rem;
          flex-shrink: 0;

          .feature-icon {
            background: var(--success-gradient);
            border-radius: 50%;
            padding: 0.5rem;
            color: white;
            font-size: 1.25rem;
          }
        }

        .feature-text {
          font-weight: 600;
          color: $text-color;
          font-size: 0.95rem;
        }
      }
    }
  }

  .about-actions {
    display: flex;
    align-items: center;
    flex-wrap: wrap;
    gap: 2rem;

    .btn-modern {
      position: relative;
      overflow: hidden;
      border-radius: var(--border-radius-lg);

      &.btn-primary {
        background: var(--primary-gradient);
        box-shadow: var(--shadow-medium);
      }

      .btn-arrow {
        transition: transform 0.3s ease;
      }

      &:hover .btn-arrow {
        transform: translateX(4px);
      }
    }

    .contact-info {
      display: flex;
      align-items: center;
      gap: 1rem;
      padding: 1rem 1.5rem;
      background: rgba(255, 255, 255, 0.9);
      border-radius: var(--border-radius-lg);
      backdrop-filter: blur(20px);
      border: 1px solid rgba(255, 255, 255, 0.8);
      position: relative;
      overflow: hidden;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

      &:hover {
        transform: translateY(-3px);
        box-shadow: var(--shadow-medium);
      }

      .contact-icon-wrapper {
        .contact-icon {
          background: var(--primary-gradient);
          color: white;
          border-radius: 50%;
          padding: 0.75rem;
          font-size: 1.5rem;
        }
      }

      .contact-details {
        .contact-label {
          font-size: 0.8rem;
          color: rgba(26, 26, 26, 0.6);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          margin-bottom: 0.25rem;
        }

        .contact-number {
          font-size: 1rem;
          font-weight: 700;
          color: $text-color;
          text-decoration: none;
          position: relative;

          &::after {
            content: '';
            position: absolute;
            width: 0;
            height: 2px;
            bottom: -2px;
            left: 0;
            background: var(--primary-gradient);
            transition: width 0.3s ease;
          }

          &:hover::after {
            width: 100%;
          }
        }
      }

      .contact-glow {
        position: absolute;
        top: -50%;
        left: -50%;
        right: -50%;
        bottom: -50%;
        background: radial-gradient(
          circle,
          rgba(102, 126, 234, 0.1) 0%,
          transparent 70%
        );
        opacity: 0;
        transition: opacity 0.3s ease;

        .contact-info:hover & {
          opacity: 1;
        }
      }
    }
  }
}

// Keyframe Animations
@keyframes float-shape {
  0%, 100% {
    transform: translateY(0px) rotate(0deg) scale(1);
  }
  33% {
    transform: translateY(-20px) rotate(120deg) scale(1.1);
  }
  66% {
    transform: translateY(10px) rotate(240deg) scale(0.9);
  }
}

@keyframes float-dot {
  0%, 100% {
    transform: translateY(0px) scale(1);
    opacity: 0.3;
  }
  50% {
    transform: translateY(-15px) scale(1.2);
    opacity: 0.7;
  }
}

@keyframes grow-line {
  from {
    width: 0;
  }
  to {
    width: 150px;
  }
}

@keyframes sparkle {
  0%, 100% {
    transform: scale(1);
    opacity: 0.8;
  }
  50% {
    transform: scale(1.5);
    opacity: 1;
  }
}

// Responsive Design
@media (max-width: 1024px) {
  .about-images .floating-achievements {
    flex-direction: row;
    justify-content: center;

    .achievement-card {
      flex: 1;
      max-width: 200px;
    }
  }
}

@media (max-width: 960px) {
  .about-images {
    .about-image-card.primary-image {
      transform: none;
    }
  }

  .about-content .about-actions {
    flex-direction: column;
    align-items: flex-start;
    gap: 1.5rem;

    .contact-info {
      width: 100%;
      justify-content: center;
    }
  }
}

@media (max-width: 600px) {
  .about-section {
    padding: 4rem 0;
  }

  .about-images {
    .about-image-card.award-card {
      margin-top: 1rem;
    }

    .floating-achievements {
      flex-direction: column;
      align-items: center;

      .achievement-card {
        width: 100%;
        max-width: 250px;
      }
    }
  }

  .about-content {
    .section-title {
      font-size: 2.2rem;
    }

    .about-features .features-list .feature-item {
      flex-direction: column;
      text-align: center;
      gap: 0.5rem;

      .feature-icon-wrapper {
        margin-right: 0;
        margin-bottom: 0.5rem;
      }
    }
  }
}
</style>
