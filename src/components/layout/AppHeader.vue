<template>
  <div>
    <!-- Modern App Header -->
    <v-app-bar
      app
      elevation="0"
      class="app-header"
      :class="{ 'sticky-active': isScrolled, 'header-animated': isHeaderVisible }"
      height="80"
    >
      <!-- Animated Background Effects -->
      <div class="header-bg-effects">
        <div class="bg-glow"></div>
        <div class="bg-particles">
          <div class="particle" v-for="i in 5" :key="i"></div>
        </div>
      </div>

      <v-container class="header-container">
        <v-row class="header-row" align="center" no-gutters>
          <!-- Mobile Menu Toggle -->
          <v-col cols="auto" class="d-lg-none">
            <v-app-bar-nav-icon
              @click="toggleMobileMenu"
              class="mobile-menu-toggle"
              :class="{ 'is-active': mobileMenuOpen }"
            >
              <div class="hamburger">
                <span class="line"></span>
                <span class="line"></span>
                <span class="line"></span>
              </div>
            </v-app-bar-nav-icon>
          </v-col>

          <!-- Logo Section -->
          <v-col cols="6" lg="3" class="logo-section">
            <router-link to="/" class="logo-link animate-fade-in">
              <div class="logo-wrapper">
                <v-img
                  src="/images/parni-it-solutions-high-resolution-logo-transparent (3) (1).png"
                  alt="Parnika Tech Solutions"
                  max-width="180"
                  contain
                  class="logo-image"
                />
                <div class="logo-glow"></div>
              </div>
            </router-link>
          </v-col>

          <!-- Desktop Navigation -->
          <v-col cols="6" class="d-none d-lg-flex navigation-section">
            <nav class="desktop-nav">
              <div class="nav-links">
                <router-link
                  v-for="(nav, index) in navigation"
                  :key="nav.path"
                  :to="nav.path"
                  class="nav-link"
                  :class="{ 'active': $route.path === nav.path }"
                  :style="{ 'animation-delay': `${index * 0.1}s` }"
                >
                  <span class="nav-icon">
                    <v-icon>{{ nav.icon }}</v-icon>
                  </span>
                  <span class="nav-text">{{ nav.label }}</span>
                  <div class="nav-underline"></div>
                </router-link>
              </div>
            </nav>
          </v-col>

          <!-- Contact & CTA Section -->
          <v-col cols="6" lg="3" class="cta-section">
            <!-- Desktop Contact Info -->
            <div class="contact-info d-none d-xl-flex">
              <div class="contact-widget">
                <div class="contact-icon">
                  <v-icon>mdi-phone</v-icon>
                </div>
                <div class="contact-details">
                  <div class="contact-label">24/7 Support</div>
                  <a href="tel:+911132542598" class="contact-value">
                    (+91) 113254 2598
                  </a>
                </div>
              </div>
            </div>

            <!-- CTA Button -->
            <div class="cta-button-wrapper">
              <v-btn
                to="/contact"
                class="cta-button animate-pulse-glow"
                :class="{ 'mobile-cta': $vuetify.display.mobile }"
              >
                <span class="btn-content">
                  <v-icon left class="btn-icon">mdi-send</v-icon>
                  <span class="btn-text">Get Started</span>
                  <v-icon right class="btn-arrow">mdi-arrow-right</v-icon>
                </span>
                <div class="btn-glow"></div>
              </v-btn>
            </div>
          </v-col>
        </v-row>
      </v-container>

      <!-- Header Border Animation -->
      <div class="header-border">
        <div class="border-line"></div>
      </div>
    </v-app-bar>

    <!-- Modern Mobile Navigation Drawer -->
    <div
      v-if="mobileMenuOpen"
      class="mobile-menu-overlay"
      @click="closeMobileMenu"
    ></div>

    <v-navigation-drawer
      v-model="mobileMenuOpen"
      temporary
      location="left"
      class="mobile-drawer"
      :class="{ 'drawer-open': mobileMenuOpen }"
      width="320"
    >
      <!-- Drawer Header -->
      <div class="drawer-header">
        <div class="drawer-logo">
          <v-img
            src="/images/parni-it-solutions-high-resolution-logo-transparent (3) (1).png"
            alt="Parnika Tech Solutions"
            max-width="150"
            contain
          />
        </div>
        <v-btn
          icon
          @click="closeMobileMenu"
          class="drawer-close-btn"
        >
          <v-icon>mdi-close</v-icon>
        </v-btn>
      </div>

      <!-- Navigation Links -->
      <div class="drawer-content">
        <nav class="mobile-nav">
          <router-link
            v-for="(nav, index) in navigation"
            :key="nav.path"
            :to="nav.path"
            class="mobile-nav-link"
            :class="{ 'active': $route.path === nav.path }"
            @click="closeMobileMenu"
            :style="{ 'animation-delay': `${index * 0.1}s` }"
          >
            <div class="nav-link-content">
              <div class="nav-link-icon">
                <v-icon>{{ nav.icon }}</v-icon>
              </div>
              <div class="nav-link-text">
                <span class="nav-label">{{ nav.label }}</span>
                <span class="nav-description">{{ nav.description }}</span>
              </div>
            </div>
            <div class="nav-link-arrow">
              <v-icon>mdi-chevron-right</v-icon>
            </div>
          </router-link>
        </nav>

        <!-- Mobile Contact Info -->
        <div class="mobile-contact-section">
          <div class="contact-card">
            <div class="contact-card-header">
              <v-icon class="contact-card-icon">mdi-phone</v-icon>
              <h3 class="contact-card-title">Get In Touch</h3>
            </div>
            <div class="contact-card-content">
              <div class="contact-phone">
                <a href="tel:+911132542598" class="phone-link">
                  (+91) 113254 2598
                </a>
                <span class="phone-label">24/7 Available</span>
              </div>
              <div class="contact-email">
                <a href="mailto:info@parniitsolutions.com" class="email-link">
                  info@parniitsolutions.com
                </a>
              </div>
            </div>
          </div>
        </div>

        <!-- Social Links -->
        <div class="mobile-social-section">
          <h4 class="social-title">Follow Us</h4>
          <div class="social-links">
            <a
              v-for="social in socialLinks"
              :key="social.platform"
              :href="social.url"
              class="social-link"
              :class="`social-${social.platform}`"
            >
              <v-icon>{{ social.icon }}</v-icon>
            </a>
          </div>
        </div>
      </div>

      <!-- Drawer Footer -->
      <div class="drawer-footer">
        <v-btn
          to="/contact"
          block
          size="large"
          class="drawer-cta-btn"
        >
          <v-icon left>mdi-send</v-icon>
          Start Your Project
        </v-btn>
      </div>
    </v-navigation-drawer>

    <!-- Scroll Progress Indicator -->
    <div
      v-if="isScrolled"
      class="scroll-progress"
      :style="{ width: scrollProgress + '%' }"
    ></div>
  </div>
</template>

<script>
export default {
  name: 'AppHeader',
  data() {
    return {
      mobileMenuOpen: false,
      isScrolled: false,
      isHeaderVisible: true,
      lastScrollTop: 0,
      scrollProgress: 0,
      navigation: [
        {
          path: '/',
          label: 'Home',
          icon: 'mdi-home',
          description: 'Welcome to our world'
        },
        {
          path: '/about',
          label: 'About',
          icon: 'mdi-information',
          description: 'Learn about our story'
        },
        {
          path: '/services',
          label: 'Services',
          icon: 'mdi-cog',
          description: 'What we can do for you'
        },
        {
          path: '/contact',
          label: 'Contact',
          icon: 'mdi-phone',
          description: 'Get in touch with us'
        },
        {
          path: '/careers',
          label: 'Careers',
          icon: 'mdi-briefcase',
          description: 'Join our team'
        }
      ],
      socialLinks: [
        {
          platform: 'linkedin',
          icon: 'mdi-linkedin',
          url: 'https://linkedin.com/company/parnika-tech-solutions'
        },
        {
          platform: 'twitter',
          icon: 'mdi-twitter',
          url: 'https://twitter.com/parnikatech'
        },
        {
          platform: 'facebook',
          icon: 'mdi-facebook',
          url: 'https://facebook.com/parnikatech'
        },
        {
          platform: 'instagram',
          icon: 'mdi-instagram',
          url: 'https://instagram.com/parnikatech'
        }
      ]
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
    this.updateScrollProgress()
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop

      // Handle sticky header
      this.isScrolled = scrollTop > 100

      // Handle header hide/show on scroll
      if (scrollTop > this.lastScrollTop && scrollTop > 200) {
        // Scrolling down
        this.isHeaderVisible = false
      } else {
        // Scrolling up
        this.isHeaderVisible = true
      }

      this.lastScrollTop = scrollTop <= 0 ? 0 : scrollTop

      // Update scroll progress
      this.updateScrollProgress()
    },
    updateScrollProgress() {
      const scrollTop = window.pageYOffset || document.documentElement.scrollTop
      const docHeight = document.documentElement.scrollHeight - window.innerHeight
      this.scrollProgress = (scrollTop / docHeight) * 100
    },
    toggleMobileMenu() {
      this.mobileMenuOpen = !this.mobileMenuOpen
    },
    closeMobileMenu() {
      this.mobileMenuOpen = false
    }
  }
}
</script>

<style lang="scss" scoped>
// Modern App Header Styles
.app-header {
  position: fixed !important;
  top: 0;
  left: 0;
  right: 0;
  z-index: 1000;
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  background: rgba(255, 255, 255, 0.95) !important;
  backdrop-filter: blur(20px) saturate(180%);
  border-bottom: 1px solid rgba(102, 126, 234, 0.1);

  // Animated Background Effects
  .header-bg-effects {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    pointer-events: none;

    .bg-glow {
      position: absolute;
      top: -50%;
      left: -50%;
      right: -50%;
      bottom: -50%;
      background: radial-gradient(
        circle,
        rgba(102, 126, 234, 0.05) 0%,
        transparent 70%
      );
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    .bg-particles {
      .particle {
        position: absolute;
        width: 3px;
        height: 3px;
        background: rgba(102, 126, 234, 0.3);
        border-radius: 50%;

        &:nth-child(1) { top: 20%; left: 10%; animation: header-particle-float 6s ease-in-out infinite; }
        &:nth-child(2) { top: 60%; right: 15%; animation: header-particle-float 8s ease-in-out infinite 2s; }
        &:nth-child(3) { bottom: 30%; left: 70%; animation: header-particle-float 7s ease-in-out infinite 1s; }
        &:nth-child(4) { top: 40%; right: 80%; animation: header-particle-float 9s ease-in-out infinite 3s; }
        &:nth-child(5) { bottom: 20%; left: 40%; animation: header-particle-float 5s ease-in-out infinite 0.5s; }
      }
    }
  }

  // Header States
  &.sticky-active {
    background: rgba(255, 255, 255, 0.98) !important;
    backdrop-filter: blur(25px) saturate(200%);
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1) !important;
    border-bottom-color: rgba(102, 126, 234, 0.2);

    .header-bg-effects .bg-glow {
      opacity: 1;
    }

    .header-border .border-line {
      width: 100%;
    }
  }

  &.header-animated {
    transform: translateY(0);
  }

  // Header Border Animation
  .header-border {
    position: absolute;
    bottom: 0;
    left: 0;
    right: 0;
    height: 2px;
    background: linear-gradient(90deg, transparent 0%, #667eea 50%, transparent 100%);

    .border-line {
      height: 100%;
      background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
      width: 0;
      transition: width 0.6s ease;
    }
  }

  // Scroll Progress Indicator
  .scroll-progress {
    position: fixed;
    top: 80px;
    left: 0;
    height: 3px;
    background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
    z-index: 1001;
    transition: width 0.1s ease;
  }
}

// Header Container
.header-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
}

.header-row {
  height: 80px;
}

// Logo Section
.logo-section {
  display: flex;
  align-items: center;

  .logo-link {
    position: relative;
    display: flex;
    align-items: center;
    text-decoration: none;
    transition: all 0.3s ease;

    &:hover {
      transform: scale(1.05);
    }

    .logo-wrapper {
      position: relative;

      .logo-image {
        transition: all 0.3s ease;
      }

      .logo-glow {
        position: absolute;
        top: -10px;
        left: -10px;
        right: -10px;
        bottom: -10px;
        background: radial-gradient(
          circle,
          rgba(102, 126, 234, 0.1) 0%,
          transparent 70%
        );
        border-radius: 12px;
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      &:hover .logo-glow {
        opacity: 1;
      }
    }
  }
}

// Desktop Navigation
.navigation-section {
  display: flex;
  justify-content: center;
  align-items: center;

  .desktop-nav {
    .nav-links {
      display: flex;
      gap: 2rem;
      align-items: center;

      .nav-link {
        position: relative;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.75rem 1rem;
        color: #1a1a1a;
        text-decoration: none;
        font-weight: 600;
        font-size: 0.95rem;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        border-radius: 12px;
        opacity: 0;
        animation: nav-link-fade-in 0.6s ease forwards;

        .nav-icon {
          color: #667eea;
          font-size: 1.1rem;
          transition: all 0.3s ease;
        }

        .nav-text {
          position: relative;
          z-index: 2;
        }

        .nav-underline {
          position: absolute;
          bottom: 0;
          left: 50%;
          width: 0;
          height: 3px;
          background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
          border-radius: 2px;
          transition: all 0.3s ease;
          transform: translateX(-50%);
        }

        &:hover,
        &.active {
          background: rgba(102, 126, 234, 0.1);
          color: #667eea;
          transform: translateY(-2px);

          .nav-icon {
            transform: scale(1.1);
            color: #667eea;
          }

          .nav-underline {
            width: 80%;
          }
        }

        &.active {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%);
          box-shadow: 0 4px 15px rgba(102, 126, 234, 0.2);
        }
      }
    }
  }
}

// CTA Section
.cta-section {
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 1.5rem;

  .contact-info {
    .contact-widget {
      display: flex;
      align-items: center;
      gap: 0.75rem;
      padding: 0.75rem 1rem;
      background: rgba(102, 126, 234, 0.05);
      border-radius: 12px;
      border: 1px solid rgba(102, 126, 234, 0.1);

      .contact-icon {
        color: #667eea;
        font-size: 1.25rem;
      }

      .contact-details {
        .contact-label {
          font-size: 0.75rem;
          color: #666;
          font-weight: 500;
        }

        .contact-value {
          font-size: 0.9rem;
          font-weight: 700;
          color: #1a1a1a;
          text-decoration: none;
          transition: color 0.3s ease;

          &:hover {
            color: #667eea;
          }
        }
      }
    }
  }

  .cta-button-wrapper {
    .cta-button {
      position: relative;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
      color: white !important;
      border-radius: 12px;
      padding: 0.75rem 1.5rem;
      font-weight: 700;
      text-transform: none;
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      overflow: hidden;

      .btn-content {
        display: flex;
        align-items: center;
        justify-content: center;
        gap: 0.5rem;
        position: relative;
        z-index: 2;
        line-height: 1;
      }
      
      .btn-text {
        display: flex;
        align-items: center;
        line-height: 1;
      }

      .btn-icon,
      .btn-arrow {
        font-size: 1rem;
        transition: transform 0.3s ease;
      }

      .btn-glow {
        position: absolute;
        top: -50%;
        left: -50%;
        right: -50%;
        bottom: -50%;
        background: radial-gradient(
          circle,
          rgba(255, 255, 255, 0.2) 0%,
          transparent 70%
        );
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);

        .btn-glow {
          opacity: 1;
        }

        .btn-icon {
          transform: translateX(-2px);
        }

        .btn-arrow {
          transform: translateX(2px);
        }
      }

      &.mobile-cta {
        padding: 0.625rem 1.25rem;

        .btn-text {
          display: none;
        }
      }
    }
  }
}

// Mobile Menu Toggle
.mobile-menu-toggle {
  position: relative;
  color: #1a1a1a !important;

  .hamburger {
    width: 24px;
    height: 20px;
    position: relative;
    display: flex;
    flex-direction: column;
    justify-content: space-between;

    .line {
      width: 100%;
      height: 2px;
      background: currentColor;
      border-radius: 1px;
      transition: all 0.3s ease;
      transform-origin: center;
    }
  }

  &.is-active {
    .hamburger {
      .line:nth-child(1) {
        transform: rotate(45deg) translate(6px, 6px);
      }

      .line:nth-child(2) {
        opacity: 0;
      }

      .line:nth-child(3) {
        transform: rotate(-45deg) translate(6px, -6px);
      }
    }
  }
}

// Mobile Navigation Drawer
.mobile-menu-overlay {
  position: fixed;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(0, 0, 0, 0.5);
  backdrop-filter: blur(4px);
  z-index: 999;
  animation: overlay-fade-in 0.3s ease;
}

.mobile-drawer {
  background: white;
  box-shadow: 0 0 50px rgba(0, 0, 0, 0.1);
  border-right: 1px solid rgba(102, 126, 234, 0.1);

  // Drawer Header
  .drawer-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding: 1.5rem 2rem;
    border-bottom: 1px solid rgba(102, 126, 234, 0.1);
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.02) 0%, rgba(118, 75, 162, 0.01) 100%);

    .drawer-logo {
      flex: 1;
    }

    .drawer-close-btn {
      color: #666;
      transition: all 0.3s ease;

      &:hover {
        color: #667eea;
        transform: rotate(90deg);
      }
    }
  }

  // Drawer Content
  .drawer-content {
    padding: 2rem;

    .mobile-nav {
      .mobile-nav-link {
        display: block;
        padding: 1rem;
        margin-bottom: 0.5rem;
        border-radius: 12px;
        text-decoration: none;
        transition: all 0.3s ease;
        border: 1px solid transparent;
        opacity: 0;
        animation: drawer-link-fade-in 0.4s ease forwards;

        .nav-link-content {
          display: flex;
          align-items: center;
          gap: 1rem;

          .nav-link-icon {
            width: 40px;
            height: 40px;
            border-radius: 50%;
            background: rgba(102, 126, 234, 0.1);
            display: flex;
            align-items: center;
            justify-content: center;
            color: #667eea;
            transition: all 0.3s ease;
          }

          .nav-link-text {
            flex: 1;

            .nav-label {
              display: block;
              font-size: 1rem;
              font-weight: 600;
              color: #1a1a1a;
              margin-bottom: 0.25rem;
            }

            .nav-description {
              display: block;
              font-size: 0.8rem;
              color: #666;
            }
          }
        }

        .nav-link-arrow {
          color: #999;
          transition: all 0.3s ease;
        }

        &:hover,
        &.active {
          background: rgba(102, 126, 234, 0.05);
          border-color: rgba(102, 126, 234, 0.2);
          transform: translateX(4px);

          .nav-link-icon {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            transform: scale(1.1);
          }

          .nav-link-arrow {
            color: #667eea;
            transform: translateX(4px);
          }
        }

        &.active {
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%);
          border-color: rgba(102, 126, 234, 0.3);
        }
      }
    }

    // Mobile Contact Section
    .mobile-contact-section {
      margin-top: 2rem;

      .contact-card {
        background: rgba(102, 126, 234, 0.05);
        border-radius: 12px;
        padding: 1.5rem;
        border: 1px solid rgba(102, 126, 234, 0.1);

        .contact-card-header {
          display: flex;
          align-items: center;
          gap: 0.75rem;
          margin-bottom: 1rem;

          .contact-card-icon {
            color: #667eea;
            font-size: 1.25rem;
          }

          .contact-card-title {
            font-size: 1rem;
            font-weight: 700;
            color: #1a1a1a;
          }
        }

        .contact-card-content {
          .contact-phone {
            margin-bottom: 1rem;

            .phone-link {
              display: block;
              font-size: 1.1rem;
              font-weight: 700;
              color: #1a1a1a;
              text-decoration: none;
              margin-bottom: 0.25rem;
              transition: color 0.3s ease;

              &:hover {
                color: #667eea;
              }
            }

            .phone-label {
              font-size: 0.8rem;
              color: #666;
            }
          }

          .contact-email {
            .email-link {
              font-size: 0.9rem;
              color: #667eea;
              text-decoration: none;
              font-weight: 500;
              transition: color 0.3s ease;

              &:hover {
                color: #764ba2;
              }
            }
          }
        }
      }
    }

    // Mobile Social Section
    .mobile-social-section {
      margin-top: 2rem;

      .social-title {
        font-size: 1rem;
        font-weight: 700;
        color: #1a1a1a;
        margin-bottom: 1rem;
        text-align: center;
      }

      .social-links {
        display: flex;
        justify-content: center;
        gap: 1rem;

        .social-link {
          display: flex;
          align-items: center;
          justify-content: center;
          width: 44px;
          height: 44px;
          border-radius: 50%;
          text-decoration: none;
          transition: all 0.3s ease;
          box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

          &.social-linkedin {
            background: linear-gradient(135deg, #0077b5 0%, #005885 100%);
            color: white;

            &:hover {
              transform: scale(1.1) translateY(-2px);
              box-shadow: 0 6px 20px rgba(0, 119, 181, 0.3);
            }
          }

          &.social-twitter {
            background: linear-gradient(135deg, #1da1f2 0%, #0d95e8 100%);
            color: white;

            &:hover {
              transform: scale(1.1) translateY(-2px);
              box-shadow: 0 6px 20px rgba(29, 161, 242, 0.3);
            }
          }

          &.social-facebook {
            background: linear-gradient(135deg, #1877f2 0%, #166fe5 100%);
            color: white;

            &:hover {
              transform: scale(1.1) translateY(-2px);
              box-shadow: 0 6px 20px rgba(24, 119, 242, 0.3);
            }
          }

          &.social-instagram {
            background: linear-gradient(135deg, #e4405f 0%, #d81b60 100%);
            color: white;

            &:hover {
              transform: scale(1.1) translateY(-2px);
              box-shadow: 0 6px 20px rgba(228, 64, 95, 0.3);
            }
          }
        }
      }
    }
  }

  // Drawer Footer
  .drawer-footer {
    padding: 2rem;
    border-top: 1px solid rgba(102, 126, 234, 0.1);
    background: linear-gradient(135deg, rgba(102, 126, 234, 0.02) 0%, rgba(118, 75, 162, 0.01) 100%);

    .drawer-cta-btn {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
      color: white !important;
      border-radius: 12px;
      font-weight: 700;
      text-transform: none;
      box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
      transition: all 0.3s ease;

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 12px 35px rgba(102, 126, 234, 0.4);
      }
    }
  }

  &.drawer-open {
    animation: drawer-slide-in 0.3s ease;
  }
}

// Animations
@keyframes header-particle-float {
  0%, 100% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.3;
  }
  25% {
    transform: translateY(-6px) translateX(3px);
    opacity: 0.6;
  }
  50% {
    transform: translateY(-3px) translateX(-2px);
    opacity: 0.4;
  }
  75% {
    transform: translateY(-9px) translateX(1px);
    opacity: 0.7;
  }
}

@keyframes nav-link-fade-in {
  0% {
    opacity: 0;
    transform: translateY(-10px);
  }
  100% {
    opacity: 1;
    transform: translateY(0);
  }
}

@keyframes overlay-fade-in {
  0% {
    opacity: 0;
  }
  100% {
    opacity: 1;
  }
}

@keyframes drawer-slide-in {
  0% {
    transform: translateX(-100%);
  }
  100% {
    transform: translateX(0);
  }
}

@keyframes drawer-link-fade-in {
  0% {
    opacity: 0;
    transform: translateX(-20px);
  }
  100% {
    opacity: 1;
    transform: translateX(0);
  }
}

// Responsive Design
@media (max-width: 1024px) {
  .navigation-section {
    display: none;
  }

  .cta-section {
    .contact-info {
      display: none;
    }
  }
}

@media (max-width: 768px) {
  .header-container {
    padding: 0 1rem;
  }

  .logo-section {
    .logo-link .logo-wrapper .logo-image {
      max-width: 150px;
    }
  }

  .cta-section {
    .cta-button-wrapper .cta-button {
      padding: 0.625rem 1rem;

      .btn-content .btn-text {
        display: none;
      }
    }
  }

  .mobile-drawer {
    .drawer-content {
      padding: 1.5rem;

      .mobile-nav .mobile-nav-link {
        padding: 0.875rem;

        .nav-link-content {
          gap: 0.875rem;

          .nav-link-icon {
            width: 36px;
            height: 36px;
          }

          .nav-link-text {
            .nav-label {
              font-size: 0.95rem;
            }

            .nav-description {
              font-size: 0.75rem;
            }
          }
        }
      }

      .mobile-contact-section .contact-card {
        padding: 1.25rem;

        .contact-card-content .contact-phone .phone-link {
          font-size: 1rem;
        }
      }
    }

    .drawer-footer {
      padding: 1.5rem;

      .drawer-cta-btn {
        font-size: 0.95rem;
        padding: 0.875rem 1.25rem;
      }
    }
  }
}

@media (max-width: 480px) {
  .app-header {
    height: 70px !important;

    .header-row {
      height: 70px;
    }

    .scroll-progress {
      top: 70px;
    }
  }

  .logo-section {
    .logo-link .logo-wrapper .logo-image {
      max-width: 130px;
    }
  }

  .mobile-drawer {
    width: 100% !important;

    .drawer-header {
      padding: 1.25rem 1.5rem;

      .drawer-logo {
        max-width: 120px;
      }
    }

    .drawer-content {
      padding: 1.25rem;

      .mobile-nav .mobile-nav-link {
        padding: 0.75rem;

        .nav-link-content .nav-link-text .nav-description {
          display: none;
        }
      }

      .mobile-contact-section .contact-card {
        padding: 1rem;
      }

      .mobile-social-section .social-links {
        gap: 0.75rem;

        .social-link {
          width: 40px;
          height: 40px;
        }
      }
    }

    .drawer-footer {
      padding: 1.25rem;

      .drawer-cta-btn {
        font-size: 0.9rem;
        padding: 0.75rem 1rem;
      }
    }
  }
}
</style>
