<template>
  <section class="hero-section">
    <!-- Modern Background Elements -->
    <div class="hero-background">
      <!-- Animated Gradient Orbs -->
      <div class="bg-orb bg-orb-1"></div>
      <div class="bg-orb bg-orb-2"></div>
      <div class="bg-orb bg-orb-3"></div>
      <div class="bg-orb bg-orb-4"></div>

      <!-- Floating Geometric Shapes -->
      <div class="geometric-shape shape-1"></div>
      <div class="geometric-shape shape-2"></div>
      <div class="geometric-shape shape-3"></div>
      <div class="geometric-shape shape-4"></div>

      <!-- Particle System -->
      <div class="particle-system">
        <div class="particle particle-1"></div>
        <div class="particle particle-2"></div>
        <div class="particle particle-3"></div>
        <div class="particle particle-4"></div>
        <div class="particle particle-5"></div>
        <div class="particle particle-6"></div>
        <div class="particle particle-7"></div>
        <div class="particle particle-8"></div>
      </div>

      <!-- Grid Pattern Overlay -->
      <div class="grid-overlay"></div>
    </div>

    <!-- Main Hero Content -->
    <div class="hero-main">
      <v-container class="hero-container">
        <div class="hero-layout">
          <!-- Left Content Column -->
          <div class="hero-content-col">
            <!-- Trust Badge -->
            <div class="trust-badge animate-slide-in-left">
              <div class="badge-icon">
                <v-icon>mdi-verified</v-icon>
              </div>
              <span class="badge-text">Trusted by 500+ Companies</span>
              <div class="badge-decoration"></div>
            </div>

            <!-- Main Headline -->
            <div class="hero-headline">
              <h1 class="main-title" v-scroll-animate>
                <span class="title-line line-1">
                  <span class="text-primary">Transforming</span>
                  <span class="text-outline">Ideas</span>
                </span>
                <span class="title-line line-2">
                  <span class="text-gradient">Into Reality</span>
                  <span class="title-accent">✨</span>
                </span>
              </h1>

              <div class="title-underline animate-scale-in"></div>
            </div>

            <!-- Description -->
            <div class="hero-description" v-scroll-animate="{ delay: 400 }">
              <p class="description-text">
                We deliver cutting-edge <span class="highlight-text">software solutions</span> that drive business growth.
                From concept to deployment, we transform your vision into powerful digital experiences.
              </p>
            </div>

            <!-- Key Features Grid -->
            <div class="features-grid" v-scroll-animate="{ delay: 600 }">
              <div class="feature-item">
                <div class="feature-icon">
                  <v-icon>mdi-lightning-bolt</v-icon>
                </div>
                <span class="feature-text">Lightning Fast</span>
              </div>
              <div class="feature-item">
                <div class="feature-icon">
                  <v-icon>mdi-shield-lock</v-icon>
                </div>
                <span class="feature-text">Secure & Reliable</span>
              </div>
              <div class="feature-item">
                <div class="feature-icon">
                  <v-icon>mdi-cellphone-cog</v-icon>
                </div>
                <span class="feature-text">Mobile First</span>
              </div>
              <div class="feature-item">
                <div class="feature-icon">
                  <v-icon>mdi-head-cog</v-icon>
                </div>
                <span class="feature-text">AI Powered</span>
              </div>
            </div>

            <!-- CTA Section -->
            <div class="hero-actions" v-scroll-animate="{ delay: 800 }">
              <v-btn
                size="large"
                class="cta-button primary-cta hover-lift"
                to="/contact"
              >
                <span class="btn-content">
                  <v-icon left class="btn-icon">mdi-send</v-icon>
                  <span class="btn-text">Get Started Free</span>
                  <v-icon right class="btn-arrow">mdi-arrow-right</v-icon>
                </span>
                <div class="btn-glow"></div>
              </v-btn>

              <v-btn
                size="large"
                variant="outlined"
                class="cta-button secondary-cta hover-scale"
                to="/portfolio"
              >
                <span class="btn-content">
                  <v-icon left class="btn-icon">mdi-eye</v-icon>
                  <span class="btn-text">View Portfolio</span>
                </span>
              </v-btn>
            </div>

            <!-- Social Proof -->
            <div class="social-proof" v-scroll-animate="{ delay: 1000 }">
              <div class="proof-text">
                <span class="rating-stars">
                  <v-icon v-for="i in 5" :key="i" class="star-icon">mdi-star</v-icon>
                </span>
                <span class="rating-text">4.9/5 from 200+ reviews</span>
              </div>
              <div class="client-logos">
                <div class="logo-placeholder">🏢</div>
                <div class="logo-placeholder">🏭</div>
                <div class="logo-placeholder">🏪</div>
                <div class="logo-placeholder">🏥</div>
              </div>
            </div>
          </div>

          <!-- Right Visual Column -->
          <div class="hero-visual-col">
            <!-- Interactive Dashboard Mockup -->
            <div class="dashboard-mockup" v-scroll-animate="{ delay: 1200 }">
              <div class="mockup-screen">
                <div class="screen-header">
                  <div class="header-dots">
                    <span class="dot red"></span>
                    <span class="dot yellow"></span>
                    <span class="dot green"></span>
                  </div>
                  <div class="header-title">Analytics Dashboard</div>
                </div>
                <div class="screen-content">
                  <div class="chart-placeholder">
                    <div class="chart-bar" v-for="i in 8" :key="i"
                         :style="{ height: Math.random() * 60 + 20 + '%' }"></div>
                  </div>
                  <div class="stats-grid">
                    <div class="stat-card">
                      <div class="stat-value animate-counter" data-target="2847">0</div>
                      <div class="stat-label">Users</div>
                    </div>
                    <div class="stat-card">
                      <div class="stat-value animate-counter" data-target="156">0</div>
                      <div class="stat-label">Projects</div>
                    </div>
                    <div class="stat-card">
                      <div class="stat-value animate-counter" data-target="98">0</div>
                      <div class="stat-label">Success Rate</div>
                    </div>
                  </div>
                </div>
              </div>
              <div class="mockup-shadow"></div>
            </div>

            <!-- Floating Elements -->
            <div class="floating-elements">
              <div class="floating-card card-1 animate-float-delayed">
                <v-icon class="card-icon">mdi-trending-up</v-icon>
                <div class="card-content">
                  <div class="card-value">+127%</div>
                  <div class="card-label">Growth</div>
                </div>
              </div>

              <div class="floating-card card-2 animate-float-delayed-2">
                <v-icon class="card-icon">mdi-clock-outline</v-icon>
                <div class="card-content">
                  <div class="card-value">24/7</div>
                  <div class="card-label">Support</div>
                </div>
              </div>

              <div class="floating-card card-3 animate-float-delayed-3">
                <v-icon class="card-icon">mdi-shield-check</v-icon>
                <div class="card-content">
                  <div class="card-value">99.9%</div>
                  <div class="card-label">Uptime</div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Scroll Indicator -->
        <div class="scroll-indicator animate-bounce">
          <div class="scroll-mouse">
            <div class="scroll-wheel"></div>
          </div>
          <span class="scroll-text">Discover More</span>
          <v-icon class="scroll-arrow">mdi-chevron-down</v-icon>
        </div>
      </v-container>
    </div>

  </section>
</template>

<script>
export default {
  name: 'HeroSection'
}
</script>

<style lang="scss" scoped>
// Modern Hero Section Styles
.hero-section {
  position: relative;
  overflow: hidden;
  min-height: 100vh;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  display: flex;
  align-items: center;
  justify-content: center;

  // Modern Background Elements
  .hero-background {
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  overflow: hidden;

  .bg-orb {
    position: absolute;
    border-radius: 50%;
    filter: blur(40px);
    animation: orb-float 20s ease-in-out infinite;

    &.bg-orb-1 {
      width: 600px;
      height: 600px;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.3) 0%, rgba(118, 75, 162, 0.2) 100%);
      top: -20%;
      left: -10%;
      animation-delay: 0s;
    }

    &.bg-orb-2 {
      width: 400px;
      height: 400px;
      background: linear-gradient(135deg, rgba(79, 172, 254, 0.25) 0%, rgba(43, 233, 179, 0.15) 100%);
      top: 60%;
      right: -5%;
      animation-delay: -5s;
    }

    &.bg-orb-3 {
      width: 300px;
      height: 300px;
      background: linear-gradient(135deg, rgba(255, 107, 107, 0.2) 0%, rgba(255, 177, 153, 0.15) 100%);
      bottom: -10%;
      left: 50%;
      animation-delay: -10s;
    }

    &.bg-orb-4 {
      width: 200px;
      height: 200px;
      background: linear-gradient(135deg, rgba(142, 68, 173, 0.25) 0%, rgba(155, 89, 182, 0.15) 100%);
      top: 20%;
      right: 20%;
      animation-delay: -15s;
    }
  }

  .geometric-shape {
    position: absolute;
    background: rgba(255, 255, 255, 0.05);
    animation: shape-rotate 30s linear infinite;

    &.shape-1 {
      width: 100px;
      height: 100px;
      top: 15%;
      left: 10%;
      clip-path: polygon(50% 0%, 0% 100%, 100% 100%);
      animation-delay: 0s;
    }

    &.shape-2 {
      width: 80px;
      height: 80px;
      bottom: 25%;
      right: 15%;
      clip-path: polygon(25% 0%, 75% 0%, 100% 50%, 75% 100%, 25% 100%, 0% 50%);
      animation-delay: -10s;
    }

    &.shape-3 {
      width: 60px;
      height: 60px;
      top: 40%;
      left: 70%;
      border-radius: 50%;
      animation-delay: -20s;
    }

    &.shape-4 {
      width: 120px;
      height: 120px;
      bottom: 10%;
      left: 25%;
      clip-path: polygon(30% 0%, 70% 0%, 100% 30%, 100% 70%, 70% 100%, 30% 100%, 0% 70%, 0% 30%);
      animation-delay: -5s;
    }
  }

  .particle-system {
    .particle {
      position: absolute;
      width: 4px;
      height: 4px;
      background: rgba(255, 255, 255, 0.6);
      border-radius: 50%;
      box-shadow: 0 0 10px rgba(255, 255, 255, 0.4);
      animation: particle-float 15s ease-in-out infinite;

      &.particle-1 { top: 20%; left: 15%; animation-delay: 0s; }
      &.particle-2 { top: 35%; right: 20%; animation-delay: 2s; }
      &.particle-3 { bottom: 30%; left: 25%; animation-delay: 4s; }
      &.particle-4 { top: 50%; right: 10%; animation-delay: 6s; }
      &.particle-5 { bottom: 20%; left: 60%; animation-delay: 8s; }
      &.particle-6 { top: 70%; right: 25%; animation-delay: 10s; }
      &.particle-7 { bottom: 40%; right: 30%; animation-delay: 12s; }
      &.particle-8 { top: 25%; left: 70%; animation-delay: 14s; }
    }
  }

  .grid-overlay {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background-image:
      linear-gradient(rgba(255, 255, 255, 0.03) 1px, transparent 1px),
      linear-gradient(90deg, rgba(255, 255, 255, 0.03) 1px, transparent 1px);
    background-size: 40px 40px;
    animation: grid-flow 40s linear infinite;
  }
}

// Main Hero Content
.hero-main {
  position: relative;
  z-index: 2;
  width: 100%;
  padding: 120px 0;
}

.hero-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.hero-layout {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 4rem;
  align-items: center;
  min-height: 80vh;
}

// Left Content Column
.hero-content-col {
  color: white;
  position: relative;
}

// Trust Badge
.trust-badge {
  display: inline-flex;
  align-items: center;
  gap: 0.75rem;
  background: rgba(255, 255, 255, 0.1);
  backdrop-filter: blur(20px);
  border: 1px solid rgba(255, 255, 255, 0.2);
  border-radius: 50px;
  padding: 0.75rem 1.5rem;
  margin-bottom: 2rem;
  box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

  .badge-icon {
    color: #4facfe;
    font-size: 1.25rem;
  }

  .badge-text {
    font-weight: 600;
    font-size: 0.9rem;
    color: rgba(255, 255, 255, 0.9);
  }

  .badge-decoration {
    width: 20px;
    height: 2px;
    background: linear-gradient(90deg, #667eea, #764ba2);
    border-radius: 1px;
  }
}

// Main Headline
.hero-headline {
  margin-bottom: 2rem;

  .main-title {
    font-size: clamp(3rem, 5vw, 5.5rem);
    font-weight: 900;
    line-height: 1.1;
    margin-bottom: 1.5rem;

    .title-line {
      display: block;
      margin-bottom: 0.5rem;

      &.line-1 {
        .text-primary {
          background: linear-gradient(135deg, #ffffff 0%, #f0f8ff 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 900;
        }

        .text-outline {
          color: transparent;
          -webkit-text-stroke: 2px rgba(255, 255, 255, 0.3);
          font-weight: 800;
        }
      }

      &.line-2 {
        .text-gradient {
          background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          font-weight: 900;
          text-shadow: 0 0 30px rgba(79, 172, 254, 0.5);
        }

        .title-accent {
          font-size: 0.8em;
          margin-left: 0.5rem;
        }
      }
    }
  }

  .title-underline {
    width: 120px;
    height: 6px;
    background: linear-gradient(90deg, #667eea, #764ba2, #4facfe);
    border-radius: 3px;
    box-shadow: 0 0 20px rgba(102, 126, 234, 0.4);
  }
}

// Description
.hero-description {
  margin-bottom: 2.5rem;

  .description-text {
    font-size: 1.25rem;
    line-height: 1.7;
    color: rgba(255, 255, 255, 0.9);
    max-width: 600px;

    .highlight-text {
      background: linear-gradient(135deg, #4facfe 0%, #00f2fe 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: 700;
    }
  }
}

// Features Grid
.features-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(140px, 1fr));
  gap: 1rem;
  margin-bottom: 3rem;

  .feature-item {
    display: flex;
    align-items: center;
    gap: 0.75rem;
    background: rgba(255, 255, 255, 0.1);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(255, 255, 255, 0.2);
    border-radius: 12px;
    padding: 1rem;
    transition: all 0.3s ease;

    &:hover {
      transform: translateY(-2px);
      background: rgba(255, 255, 255, 0.15);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.15);
    }

    .feature-icon {
      color: #4facfe;
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .feature-text {
      font-weight: 600;
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.95);
    }
  }
}

// CTA Actions
.hero-actions {
  display: flex;
  gap: 1rem;
  flex-wrap: wrap;
  align-items: center;
  margin-bottom: 3rem;

  .cta-button {
    position: relative;
    border-radius: 12px;
    font-weight: 600;
    text-transform: none;
    padding: 1rem 2rem;
    min-height: 56px;
    overflow: hidden;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    .btn-content {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      z-index: 2;
      position: relative;
    }

    .btn-glow {
      position: absolute;
      top: -50%;
      left: -50%;
      right: -50%;
      bottom: -50%;
      background: radial-gradient(
        circle,
        rgba(102, 126, 234, 0.3) 0%,
        transparent 70%
      );
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    &.primary-cta {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      box-shadow: 0 20px 40px rgba(102, 126, 234, 0.3);
      color: white;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 25px 50px rgba(102, 126, 234, 0.4);

        .btn-glow {
          opacity: 1;
        }
      }
    }

    &.secondary-cta {
      background: rgba(255, 255, 255, 0.1);
      border: 2px solid rgba(255, 255, 255, 0.3);
      backdrop-filter: blur(20px);
      color: white;

      &:hover {
        background: rgba(255, 255, 255, 0.2);
        border-color: rgba(255, 255, 255, 0.5);
        transform: translateY(-2px);
      }
    }
  }
}

// Social Proof
.social-proof {
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .proof-text {
    display: flex;
    align-items: center;
    gap: 0.75rem;

    .rating-stars {
      .star-icon {
        color: #ffd700;
        font-size: 1rem;
        margin: 0 1px;
      }
    }

    .rating-text {
      font-size: 0.9rem;
      color: rgba(255, 255, 255, 0.8);
      font-weight: 500;
    }
  }

  .client-logos {
    display: flex;
    gap: 0.75rem;

    .logo-placeholder {
      width: 40px;
      height: 40px;
      background: rgba(255, 255, 255, 0.1);
      backdrop-filter: blur(10px);
      border: 1px solid rgba(255, 255, 255, 0.2);
      border-radius: 8px;
      display: flex;
      align-items: center;
      justify-content: center;
      font-size: 1.2rem;
      color: rgba(255, 255, 255, 0.7);
    }
  }
}

// Right Visual Column
.hero-visual-col {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
}

// Dashboard Mockup
.dashboard-mockup {
  position: relative;
  width: 100%;
  max-width: 500px;

  .mockup-screen {
    background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
    border-radius: 20px;
    padding: 2rem;
    box-shadow:
      0 25px 50px rgba(0, 0, 0, 0.25),
      0 0 0 1px rgba(255, 255, 255, 0.1);
    position: relative;
    overflow: hidden;

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(45deg, rgba(102, 126, 234, 0.05) 0%, transparent 50%);
      pointer-events: none;
    }
  }

  .screen-header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    margin-bottom: 2rem;
    padding-bottom: 1rem;
    border-bottom: 1px solid rgba(255, 255, 255, 0.1);

    .header-dots {
      display: flex;
      gap: 0.5rem;

      .dot {
        width: 12px;
        height: 12px;
        border-radius: 50%;

        &.red { background: #ff5f57; }
        &.yellow { background: #ffbd2e; }
        &.green { background: #28ca42; }
      }
    }

    .header-title {
      color: rgba(255, 255, 255, 0.9);
      font-weight: 600;
      font-size: 0.9rem;
    }
  }

  .screen-content {
    .chart-placeholder {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      height: 120px;
      margin-bottom: 2rem;
      padding: 0 1rem;

      .chart-bar {
        width: 20px;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        border-radius: 4px 4px 0 0;
        min-height: 20px;
        box-shadow: 0 0 10px rgba(102, 126, 234, 0.3);
      }
    }

    .stats-grid {
      display: grid;
      grid-template-columns: repeat(3, 1fr);
      gap: 1rem;

      .stat-card {
        text-align: center;
        padding: 1rem;
        background: rgba(255, 255, 255, 0.05);
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.1);

        .stat-value {
          font-size: 1.5rem;
          font-weight: 700;
          color: #4facfe;
          margin-bottom: 0.25rem;
          display: block;
        }

        .stat-label {
          font-size: 0.8rem;
          color: rgba(255, 255, 255, 0.7);
          font-weight: 500;
        }
      }
    }
  }

  .mockup-shadow {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.1) 100%);
    border-radius: 20px;
    filter: blur(20px);
    opacity: 0.3;
    transform: translateY(10px);
  }
}

// Floating Cards
.floating-elements {
  position: absolute;
  top: 0;
  right: 0;
  display: flex;
  flex-direction: column;
  gap: 1rem;

  .floating-card {
    background: white;
    border-radius: 16px;
    padding: 1.25rem;
    box-shadow: 0 15px 35px rgba(0, 0, 0, 0.1);
    border: 1px solid rgba(255, 255, 255, 0.8);
    display: flex;
    align-items: center;
    gap: 1rem;
    backdrop-filter: blur(20px);
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

    &:hover {
      transform: translateY(-5px) scale(1.05);
      box-shadow: 0 20px 40px rgba(0, 0, 0, 0.15);
    }

    .card-icon {
      color: #667eea;
      font-size: 1.5rem;
      flex-shrink: 0;
    }

    .card-content {
      .card-value {
        font-size: 1.2rem;
        font-weight: 700;
        color: #1a1a1a;
        line-height: 1;
      }

      .card-label {
        font-size: 0.8rem;
        color: rgba(26, 26, 26, 0.7);
        font-weight: 500;
      }
    }
  }
}

// Scroll Indicator
.scroll-indicator {
  position: absolute;
  bottom: 2rem;
  left: 50%;
  transform: translateX(-50%);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  color: rgba(255, 255, 255, 0.8);
  cursor: pointer;
  transition: all 0.3s ease;

  &:hover {
    color: white;
    transform: translateX(-50%) translateY(-5px);
  }

  .scroll-mouse {
    width: 28px;
    height: 42px;
    border: 2px solid currentColor;
    border-radius: 14px;
    position: relative;

    .scroll-wheel {
      width: 4px;
      height: 10px;
      background: currentColor;
      border-radius: 2px;
      position: absolute;
      top: 8px;
      left: 50%;
      transform: translateX(-50%);
      animation: scroll-bounce 2s ease-in-out infinite;
    }
  }

  .scroll-text {
    font-size: 0.8rem;
    font-weight: 500;
    text-transform: uppercase;
    letter-spacing: 1px;
    text-align: center;
  }

  .scroll-arrow {
    font-size: 1rem;
    margin-top: 0.25rem;
  }
}
}

// Modern Keyframe Animations
@keyframes orb-float {
  0%, 100% {
    transform: translateY(0px) scale(1) rotate(0deg);
  }
  33% {
    transform: translateY(-40px) scale(1.1) rotate(120deg);
  }
  66% {
    transform: translateY(20px) scale(0.9) rotate(240deg);
  }
}

@keyframes shape-rotate {
  0%, 100% {
    transform: rotate(0deg) scale(1);
  }
  25% {
    transform: rotate(90deg) scale(1.1);
  }
  50% {
    transform: rotate(180deg) scale(0.9);
  }
  75% {
    transform: rotate(270deg) scale(1.05);
  }
}

@keyframes particle-float {
  0%, 100% {
    transform: translateY(0px) translateX(0px) scale(1);
    opacity: 0.4;
  }
  25% {
    transform: translateY(-30px) translateX(20px) scale(1.3);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-15px) translateX(-15px) scale(0.7);
    opacity: 0.6;
  }
  75% {
    transform: translateY(-45px) translateX(10px) scale(1.1);
    opacity: 0.9;
  }
}

@keyframes grid-flow {
  0%, 100% {
    background-position: 0 0;
  }
  50% {
    background-position: 40px 40px;
  }
}

@keyframes slide-in-left {
  0% {
    opacity: 0;
    transform: translateX(-50px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

@keyframes fade-in-up {
  0% {
    opacity: 0;
    transform: translateY(30px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes scale-in {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes float-delayed {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-15px);
  }
}

@keyframes float-delayed-2 {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

@keyframes float-delayed-3 {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-18px);
  }
}

@keyframes hover-lift {
  0% {
    transform: translateY(0px);
  }
  100% {
    transform: translateY(-2px);
  }
}

@keyframes hover-scale {
  0% {
    transform: scale(1);
  }
  100% {
    transform: scale(1.02);
  }
}

@keyframes scroll-bounce {
  0%, 100% {
    transform: translateX(-50%) translateY(0);
    opacity: 0.6;
  }
  50% {
    transform: translateX(-50%) translateY(16px);
    opacity: 1;
  }
}

@keyframes animate-counter {
  0% {
    opacity: 0;
    transform: scale(0.8);
  }
  50% {
    opacity: 1;
    transform: scale(1.1);
  }
  100% {
    opacity: 1;
    transform: scale(1);
  }
}

// Modern Responsive Design
@media (max-width: 1200px) {
  .hero-layout {
    gap: 3rem;
  }

  .hero-headline .main-title {
    font-size: clamp(2.5rem, 4vw, 4.5rem);
  }

  .dashboard-mockup {
    max-width: 450px;
  }
}

@media (max-width: 1024px) {
  .hero-layout {
    grid-template-columns: 1fr;
    gap: 3rem;
    text-align: center;
  }

  .hero-visual-col {
    order: -1;
  }

  .hero-content-col {
    text-align: center;
  }

  .trust-badge {
    justify-content: center;
  }

  .features-grid {
    justify-content: center;
    max-width: 400px;
    margin: 0 auto;
  }

  .hero-actions {
    justify-content: center;
  }

  .social-proof .proof-text {
    justify-content: center;
  }

  .client-logos {
    justify-content: center;
  }

  .floating-elements {
    display: none;
  }

  .dashboard-mockup {
    max-width: 400px;
  }
}

@media (max-width: 768px) {
  .hero-main {
    padding: 80px 0;
  }

  .hero-container {
    padding: 0 1rem;
  }

  .hero-layout {
    gap: 2rem;
  }

  .trust-badge {
    padding: 0.6rem 1.2rem;

    .badge-text {
      font-size: 0.85rem;
    }
  }

  .hero-headline .main-title {
    font-size: clamp(2rem, 6vw, 3.5rem);
    margin-bottom: 1rem;

    .title-line {
      margin-bottom: 0.25rem;
    }
  }

  .hero-description {
    margin-bottom: 2rem;

    .description-text {
      font-size: 1.1rem;
    }
  }

  .features-grid {
    grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
    gap: 0.75rem;
    margin-bottom: 2rem;

    .feature-item {
      padding: 0.875rem;

      .feature-text {
        font-size: 0.85rem;
      }
    }
  }

  .hero-actions {
    margin-bottom: 2rem;

    .cta-button {
      min-height: 50px;
      padding: 0.875rem 1.5rem;

      .btn-text {
        font-size: 0.95rem;
      }
    }
  }

  .social-proof {
    .rating-text {
      font-size: 0.85rem;
    }

    .client-logos {
      gap: 0.5rem;

      .logo-placeholder {
        width: 35px;
        height: 35px;
        font-size: 1rem;
      }
    }
  }

  .dashboard-mockup {
    max-width: 350px;

    .mockup-screen {
      padding: 1.5rem;
    }

    .screen-content .chart-placeholder {
      height: 100px;
    }
  }

  // Background adjustments
  .hero-background {
    .bg-orb {
      &.bg-orb-1 { width: 500px; height: 500px; }
      &.bg-orb-2 { width: 350px; height: 350px; }
      &.bg-orb-3 { width: 250px; height: 250px; }
      &.bg-orb-4 { width: 150px; height: 150px; }
    }

    .geometric-shape {
      &.shape-1 { width: 80px; height: 80px; }
      &.shape-2 { width: 60px; height: 60px; }
      &.shape-3 { width: 50px; height: 50px; }
      &.shape-4 { width: 100px; height: 100px; }
    }

    .particle-system .particle {
      width: 3px;
      height: 3px;
    }
  }
}

@media (max-width: 480px) {
  .hero-main {
    padding: 60px 0;
  }

  .hero-container {
    padding: 0 1rem;
  }

  .hero-layout {
    gap: 1.5rem;
  }

  .trust-badge {
    padding: 0.5rem 1rem;

    .badge-text {
      font-size: 0.8rem;
    }
  }

  .hero-headline .main-title {
    font-size: clamp(1.8rem, 8vw, 2.8rem);
    margin-bottom: 0.875rem;

    .title-line {
      margin-bottom: 0.125rem;
    }

    .title-accent {
      font-size: 0.7em;
    }
  }

  .title-underline {
    width: 100px;
    height: 5px;
  }

  .hero-description {
    margin-bottom: 1.5rem;

    .description-text {
      font-size: 1rem;
      line-height: 1.6;
    }
  }

  .features-grid {
    grid-template-columns: 1fr 1fr;
    gap: 0.5rem;
    margin-bottom: 1.5rem;

    .feature-item {
      padding: 0.75rem 0.5rem;

      .feature-icon {
        font-size: 1.25rem;
      }

      .feature-text {
        font-size: 0.8rem;
      }
    }
  }

  .hero-actions {
    margin-bottom: 1.5rem;

    .cta-button {
      width: 100%;
      min-height: 48px;
      padding: 0.75rem 1rem;

      .btn-content {
        gap: 0.375rem;
      }

      .btn-text {
        font-size: 0.9rem;
      }

      .btn-icon {
        font-size: 1rem;
      }
    }
  }

  .social-proof {
    .proof-text {
      flex-direction: column;
      gap: 0.5rem;
    }

    .rating-text {
      font-size: 0.8rem;
    }

    .client-logos {
      .logo-placeholder {
        width: 30px;
        height: 30px;
        font-size: 0.9rem;
      }
    }
  }

  .dashboard-mockup {
    max-width: 300px;

    .mockup-screen {
      padding: 1rem;
    }

    .screen-header {
      margin-bottom: 1.5rem;

      .header-title {
        font-size: 0.8rem;
      }
    }

    .screen-content {
      .chart-placeholder {
        height: 80px;
        padding: 0 0.5rem;
      }

      .stats-grid {
        gap: 0.5rem;

        .stat-card {
          padding: 0.75rem;

          .stat-value {
            font-size: 1.25rem;
          }

          .stat-label {
            font-size: 0.75rem;
          }
        }
      }
    }
  }

  .scroll-indicator {
    bottom: 1rem;

    .scroll-mouse {
      width: 24px;
      height: 36px;
    }

    .scroll-text {
      font-size: 0.75rem;
    }
  }

  // Background adjustments for mobile
  .hero-background {
    .bg-orb {
      &.bg-orb-1 { width: 300px; height: 300px; }
      &.bg-orb-2 { width: 200px; height: 200px; }
      &.bg-orb-3 { width: 150px; height: 150px; }
      &.bg-orb-4 { width: 100px; height: 100px; }
    }

    .geometric-shape {
      &.shape-1 { width: 60px; height: 60px; }
      &.shape-2 { width: 45px; height: 45px; }
      &.shape-3 { width: 35px; height: 35px; }
      &.shape-4 { width: 70px; height: 70px; }
    }

    .particle-system .particle {
      width: 2px;
      height: 2px;
    }
  }
}
</style>
