<template>
  <section class="services-section py-16">
    <!-- Background Elements -->
    <div class="services-bg-elements">
      <div class="bg-grid"></div>
      <div class="floating-orbs">
        <div class="orb orb-1"></div>
        <div class="orb orb-2"></div>
        <div class="orb orb-3"></div>
        <div class="orb orb-4"></div>
      </div>
    </div>

    <v-container>
      <v-row class="justify-center text-center mb-16">
        <v-col cols="12" md="8">
          <div class="section-header" v-scroll-animate>
            <div class="section-subtitle mb-4" v-scroll-animate="{ delay: 200 }">
              <v-chip
                class="subtitle-chip hover-glow"
                variant="outlined"
              >
                <v-icon start class="animate-pulse">mdi-code-braces</v-icon>
                <span class="chip-text">DIGITAL SOLUTIONS</span>
                <div class="chip-glow"></div>
              </v-chip>
            </div>

            <h2 class="section-title mb-6" v-scroll-animate="{ delay: 400 }">
              Drive Efficiency with
              <span class="gradient-text">IT Expertise</span>
              <div class="title-decoration">
                <div class="decoration-line"></div>
                <div class="decoration-dots">
                  <span></span><span></span><span></span>
                </div>
              </div>
            </h2>

            <p class="section-description" v-scroll-animate="{ delay: 600 }">
              Information Technology is a broad category that encompasses various technologies and practices.
              We provide <span class="highlight-text">comprehensive IT solutions</span> to help your business thrive in the digital age.
            </p>
          </div>
        </v-col>
      </v-row>

      <v-row class="services-grid">
        <v-col
          v-for="(service, index) in services"
          :key="index"
          cols="12"
          md="6"
          lg="4"
          class="mb-8"
        >
          <div
            class="service-wrapper"
            v-scroll-animate="{ delay: index * 150 }"
          >
            <v-card
              class="service-card card-modern hover-lift"
              elevation="0"
            >
              <div class="service-image-container">
                <div class="service-image">
                  <v-img
                    :src="service.image"
                    height="220"
                    cover
                    class="service-img"
                  />
                  <div class="image-overlay">
                    <div class="image-gradient"></div>
                    <div class="image-pattern"></div>
                  </div>
                </div>

                <div class="service-icon-wrapper">
                  <div class="service-icon-bg">
                    <v-icon class="service-icon animate-bounce">{{ service.icon }}</v-icon>
                  </div>
                  <div class="icon-glow"></div>
                </div>

                <div class="service-category">
                  <span class="category-badge">{{ service.category || 'Technology' }}</span>
                </div>
              </div>

              <v-card-text class="service-content pa-6">
                <div class="content-header">
                  <h3 class="service-title">{{ service.title }}</h3>
                  <div class="title-accent"></div>
                </div>

                <p class="service-description">{{ service.description }}</p>

                <div class="service-features">
                  <div class="feature-tag" v-for="feature in service.features" :key="feature">
                    <v-icon size="14" class="feature-icon">mdi-check</v-icon>
                    {{ feature }}
                  </div>
                </div>

                <div class="service-actions">
                  <v-btn
                    class="btn-modern btn-outline service-link"
                    variant="text"
                    :to="service.link"
                  >
                    <span class="btn-text">Read More</span>
                    <v-icon end class="btn-arrow">mdi-arrow-right</v-icon>
                  </v-btn>

                  <div class="service-rating">
                    <v-rating
                      :model-value="service.rating || 5"
                      readonly
                      size="small"
                      color="warning"
                      class="service-stars"
                    ></v-rating>
                    <span class="rating-text">{{ service.rating || 5 }}/5</span>
                  </div>
                </div>
              </v-card-text>

              <div class="card-hover-effects">
                <div class="hover-border"></div>
                <div class="hover-glow"></div>
              </div>
            </v-card>
          </div>
        </v-col>
      </v-row>

      <v-row class="justify-center mt-12">
        <v-col cols="auto">
          <div class="cta-section animate-fade-in-up">
            <v-btn
              size="large"
              class="btn-modern btn-primary hover-lift"
              to="/services"
            >
              <v-icon start>mdi-view-grid-plus</v-icon>
              View All Services
              <v-icon end class="btn-arrow">mdi-arrow-right</v-icon>
            </v-btn>

            <div class="cta-stats">
              <div class="stat-item">
                <div class="stat-number gradient-text">150+</div>
                <div class="stat-label">Projects Completed</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <div class="stat-number gradient-text">6</div>
                <div class="stat-label">Service Categories</div>
              </div>
              <div class="stat-divider"></div>
              <div class="stat-item">
                <div class="stat-number gradient-text">24/7</div>
                <div class="stat-label">Support Available</div>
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
  name: 'ServicesSection',
  data() {
    return {
      services: [
        {
          title: 'UI/UX Design',
          description: 'We craft visually appealing designs that reflect your brand identity. Our design approach focuses on aesthetics, consistency, and accessibility to create a compelling user experience.',
          icon: 'mdi-palette',
          image: '/images/service/sr-tb-7-1.jpg',
          link: '/service-details',
          category: 'Design',
          rating: 5,
          features: ['Wireframing', 'Prototyping', 'User Testing']
        },
        {
          title: 'Website Development',
          description: 'Our web development services create responsive, engaging websites that elevate your online presence. From design to deployment, we ensure a seamless user experience.',
          icon: 'mdi-web',
          image: '/images/service/sr-tb-7-2.jpg',
          link: '/service-details',
          category: 'Development',
          rating: 5,
          features: ['Responsive Design', 'Performance', 'SEO Ready']
        },
        {
          title: 'SEO Services',
          description: 'We specialize in search engine optimization (SEO) to help your business achieve higher visibility, attract more organic traffic, and convert visitors into loyal customers.',
          icon: 'mdi-search-web',
          image: '/images/service/sr-tb-7-3.jpg',
          link: '/service-details',
          category: 'Marketing',
          rating: 4.9,
          features: ['Keyword Research', 'Content Strategy', 'Analytics']
        },
        {
          title: 'Digital Marketing',
          description: 'We provide holistic digital marketing services designed to elevate your brand, engage your audience, and drive conversions. Our strategies leverage the latest tools and techniques.',
          icon: 'mdi-bullhorn',
          image: '/images/service/sr-tb-7-4.jpg',
          link: '/service-details',
          category: 'Marketing',
          rating: 5,
          features: ['Social Media', 'PPC Ads', 'Email Marketing']
        },
        {
          title: 'Cloud Services',
          description: 'We offer comprehensive cloud services to enhance operational efficiency, scalability, and security. Our cloud solutions empower businesses to leverage cloud technology.',
          icon: 'mdi-cloud-outline',
          image: '/images/service/sr-tb-7-1.jpg',
          link: '/service-details',
          category: 'Infrastructure',
          rating: 4.8,
          features: ['AWS/Azure', 'Migration', 'Monitoring']
        },
        {
          title: 'Mobile App Development',
          description: 'Create powerful mobile applications for iOS and Android platforms. Our mobile development services deliver high-performance apps that engage users and drive business growth.',
          icon: 'mdi-cellphone-cog',
          image: '/images/service/sr-tb-7-2.jpg',
          link: '/service-details',
          category: 'Development',
          rating: 5,
          features: ['iOS/Android', 'Cross-platform', 'App Store']
        }
      ]
    }
  }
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
.services-section {
  position: relative;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 50%, #f1f5f9 100%);
  overflow: hidden;

  // Background Elements
  .services-bg-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    z-index: 1;
    pointer-events: none;

    .bg-grid {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image:
        linear-gradient(rgba(102, 126, 234, 0.03) 1px, transparent 1px),
        linear-gradient(90deg, rgba(102, 126, 234, 0.03) 1px, transparent 1px);
      background-size: 50px 50px;
      animation: grid-move 20s ease-in-out infinite;
    }

    .floating-orbs {
      .orb {
        position: absolute;
        border-radius: 50%;
        background: var(--primary-gradient);
        opacity: 0.05;
        animation: float-orb 15s ease-in-out infinite;

        &.orb-1 {
          width: 150px;
          height: 150px;
          top: 10%;
          left: -5%;
          animation-delay: 0s;
        }

        &.orb-2 {
          width: 100px;
          height: 100px;
          top: 40%;
          right: -3%;
          background: var(--accent-gradient);
          animation-delay: 5s;
        }

        &.orb-3 {
          width: 80px;
          height: 80px;
          bottom: 30%;
          left: 10%;
          background: var(--secondary-gradient);
          animation-delay: 10s;
        }

        &.orb-4 {
          width: 120px;
          height: 120px;
          bottom: 10%;
          right: 15%;
          animation-delay: 15s;
        }
      }
    }
  }

  .section-header {
    position: relative;
    z-index: 2;
  }

  .section-subtitle {
    .subtitle-chip {
      background: rgba(255, 255, 255, 0.9) !important;
      border: 2px solid var(--primary-color) !important;
      color: var(--primary-color) !important;
      font-weight: 600;
      backdrop-filter: blur(20px);
      border-radius: var(--border-radius-lg);
      padding: 0.75rem 1.5rem;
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
    font-size: clamp(2.5rem, 5vw, 4rem);
    font-weight: 800;
    line-height: 1.2;
    color: $text-color;
    position: relative;

    .gradient-text {
      @include gradient-text;
      font-weight: 900;
    }

    .title-decoration {
      display: flex;
      align-items: center;
      justify-content: center;
      margin-top: 1rem;
      gap: 1rem;

      .decoration-line {
        width: 0;
        height: 3px;
        background: var(--primary-gradient);
        border-radius: 2px;
        animation: line-grow 1.5s ease-out 0.8s forwards;
      }

      .decoration-dots {
        display: flex;
        gap: 0.5rem;

        span {
          width: 8px;
          height: 8px;
          background: var(--primary-color);
          border-radius: 50%;
          animation: dot-appear 0.3s ease-out forwards;
          opacity: 0;

          &:nth-child(1) { animation-delay: 1.2s; }
          &:nth-child(2) { animation-delay: 1.4s; }
          &:nth-child(3) { animation-delay: 1.6s; }
        }
      }
    }
  }

  .section-description {
    font-size: 1.2rem;
    line-height: 1.7;
    color: rgba(26, 26, 26, 0.8);
    max-width: 700px;
    margin: 0 auto;

    .highlight-text {
      background: var(--primary-gradient);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      font-weight: 600;
      text-shadow: 0 0 10px rgba(102, 126, 234, 0.2);
    }
  }

  .services-grid {
    position: relative;
    z-index: 2;
  }

  .service-wrapper {
    height: 100%;
  }

  .service-card {
    height: 100%;
    border-radius: var(--border-radius-xl);
    background: white;
    border: 1px solid rgba(255, 255, 255, 0.8);
    backdrop-filter: blur(20px);
    position: relative;
    overflow: hidden;
    transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);

    &::before {
      content: '';
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      height: 4px;
      background: var(--primary-gradient);
      transform: scaleX(0);
      transition: transform 0.3s ease;
    }

    &:hover {
      transform: translateY(-12px) scale(1.02);
      box-shadow: var(--shadow-strong);

      &::before {
        transform: scaleX(1);
      }
    }

    .service-image-container {
      position: relative;
      overflow: hidden;

      .service-image {
        position: relative;
        overflow: hidden;

        .service-img {
          transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
        }

        .image-overlay {
          position: absolute;
          top: 0;
          left: 0;
          right: 0;
          bottom: 0;

          .image-gradient {
            width: 100%;
            height: 100%;
            background: transparent;
          }

          .image-pattern {
            position: absolute;
            top: 0;
            left: 0;
            right: 0;
            bottom: 0;
            background-image: radial-gradient(circle at 25% 25%, rgba(255, 255, 255, 0.1) 2px, transparent 2px);
            background-size: 20px 20px;
            opacity: 0;
            transition: opacity 0.3s ease;
          }
        }

        &:hover .image-pattern {
          opacity: 1;
        }
      }

      .service-icon-wrapper {
        position: absolute;
        top: 20px;
        right: 20px;
        z-index: 3;

        .service-icon-bg {
          width: 70px;
          height: 70px;
          background: white;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          box-shadow: var(--shadow-medium);
          backdrop-filter: blur(20px);
          border: 2px solid rgba(255, 255, 255, 0.8);
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

          &:hover {
            transform: scale(1.1);
            box-shadow: var(--shadow-strong);
          }

          .service-icon {
            font-size: 2rem;
            color: var(--primary-color);
          }
        }

        .icon-glow {
          position: absolute;
          top: -10px;
          left: -10px;
          right: -10px;
          bottom: -10px;
          background: radial-gradient(
            circle,
            rgba(102, 126, 234, 0.2) 0%,
            transparent 70%
          );
          border-radius: 50%;
          opacity: 0;
          transition: opacity 0.3s ease;

          .service-icon-wrapper:hover & {
            opacity: 1;
          }
        }
      }

      .service-category {
        position: absolute;
        top: 20px;
        left: 20px;
        z-index: 3;

        .category-badge {
          background: var(--primary-gradient);
          color: white;
          padding: 0.5rem 1rem;
          border-radius: var(--border-radius-lg);
          font-size: 0.75rem;
          font-weight: 600;
          text-transform: uppercase;
          letter-spacing: 0.5px;
          backdrop-filter: blur(10px);
          box-shadow: var(--shadow-soft);
        }
      }
    }

    .service-content {
      .content-header {
        margin-bottom: 1rem;

        .service-title {
          font-size: 1.4rem;
          font-weight: 700;
          color: $text-color;
          margin-bottom: 0.5rem;
          line-height: 1.3;
        }

        .title-accent {
          width: 40px;
          height: 3px;
          background: var(--primary-gradient);
          border-radius: 2px;
        }
      }

      .service-description {
        color: rgba(26, 26, 26, 0.7);
        line-height: 1.6;
        margin-bottom: 1.5rem;
        font-size: 0.95rem;
      }

      .service-features {
        display: flex;
        flex-wrap: wrap;
        gap: 0.5rem;
        margin-bottom: 1.5rem;

        .feature-tag {
          display: flex;
          align-items: center;
          gap: 0.25rem;
          background: rgba(102, 126, 234, 0.1);
          color: var(--primary-color);
          padding: 0.25rem 0.75rem;
          border-radius: var(--border-radius-sm);
          font-size: 0.8rem;
          font-weight: 500;

          .feature-icon {
            font-size: 0.9rem;
          }
        }
      }

      .service-actions {
        display: flex;
        justify-content: space-between;
        align-items: center;
        margin-top: 1.5rem;
        padding-top: 1.5rem;
        border-top: 1px solid rgba(102, 126, 234, 0.1);

        .service-link {
          position: relative;
          color: #667eea;
          font-weight: 600;
          text-transform: none;
          padding: 0.75rem 1.5rem;
          min-height: auto !important;
          border: 2px solid #667eea;
          border-radius: 50px;
          background: transparent;
          overflow: hidden;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
          display: flex;
          align-items: center;
          gap: 0.5rem;

          &::before {
            content: '';
            position: absolute;
            top: 0;
            left: -100%;
            width: 100%;
            height: 100%;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            transition: left 0.4s cubic-bezier(0.4, 0, 0.2, 1);
            z-index: -1;
          }

          .btn-text {
            position: relative;
            z-index: 1;
            transition: all 0.3s ease;
            font-size: 0.95rem;
            letter-spacing: 0.3px;
          }

          .btn-arrow {
            position: relative;
            z-index: 1;
            transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
            font-size: 1.2rem;
          }

          &:hover {
            color: white;
            border-color: #667eea;
            box-shadow: 0 8px 20px rgba(102, 126, 234, 0.3);
            transform: translateY(-2px);

            &::before {
              left: 0;
            }

            .btn-arrow {
              transform: translateX(4px) scale(1.1);
            }
          }

          &:active {
            transform: translateY(0);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.2);
          }
        }

        .service-rating {
          display: flex;
          align-items: center;
          gap: 0.5rem;
          background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.05) 100%);
          padding: 0.4rem 0.8rem;
          border-radius: 30px;
          border: 1px solid rgba(102, 126, 234, 0.15);
          transition: all 0.3s ease;

          &:hover {
            background: linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.08) 100%);
            border-color: rgba(102, 126, 234, 0.25);
            box-shadow: 0 4px 12px rgba(102, 126, 234, 0.15);
            transform: translateY(-1px);
          }

          .service-stars {
            display: flex;
            align-items: center;
            line-height: 1;

            ::v-deep .v-rating {
              gap: 0;
              display: flex;
              align-items: center;
            }

            ::v-deep .v-rating__wrapper {
              gap: 1px;
              display: flex;
              align-items: center;
            }

            ::v-deep .v-rating__item {
              padding: 0;
              margin: 0;
              width: 16px;
              height: 16px;
              transition: all 0.3s ease;
              display: flex;
              align-items: center;
              justify-content: center;
              
              .v-icon {
                font-size: 16px !important;
                width: 16px !important;
                height: 16px !important;
                transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
                display: flex;
                align-items: center;
                justify-content: center;
              }
            }
          }

          &:hover .service-stars {
            ::v-deep .v-rating__item .v-icon {
              transform: scale(1.1) rotate(8deg);
              filter: drop-shadow(0 1px 3px rgba(255, 193, 7, 0.3));
            }

            ::v-deep .v-rating__item:nth-child(1) .v-icon {
              animation: star-twinkle 0.6s ease-in-out;
            }

            ::v-deep .v-rating__item:nth-child(2) .v-icon {
              animation: star-twinkle 0.6s ease-in-out 0.1s;
            }

            ::v-deep .v-rating__item:nth-child(3) .v-icon {
              animation: star-twinkle 0.6s ease-in-out 0.2s;
            }

            ::v-deep .v-rating__item:nth-child(4) .v-icon {
              animation: star-twinkle 0.6s ease-in-out 0.3s;
            }

            ::v-deep .v-rating__item:nth-child(5) .v-icon {
              animation: star-twinkle 0.6s ease-in-out 0.4s;
            }
          }

          .rating-text {
            font-size: 0.85rem;
            color: #667eea;
            font-weight: 700;
            letter-spacing: 0.2px;
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            white-space: nowrap;
          }
        }
      }
    }

    .card-hover-effects {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;

      .hover-border {
        position: absolute;
        top: -2px;
        left: -2px;
        right: -2px;
        bottom: -2px;
        background: var(--primary-gradient);
        border-radius: calc(var(--border-radius-xl) + 2px);
        opacity: 0;
        transition: opacity 0.3s ease;
        z-index: -1;
      }

      .hover-glow {
        position: absolute;
        top: -20px;
        left: -20px;
        right: -20px;
        bottom: -20px;
        background: radial-gradient(
          circle,
          rgba(102, 126, 234, 0.1) 0%,
          transparent 70%
        );
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .service-card:hover & {
        .hover-border {
          opacity: 1;
        }

        .hover-glow {
          opacity: 1;
        }
      }
    }
  }

  .cta-section {
    text-align: center;

    .btn-modern {
      margin-bottom: 2rem;

      .btn-arrow {
        transition: transform 0.3s ease;
      }

      &:hover .btn-arrow {
        transform: translateX(4px);
      }
    }

    .cta-stats {
      display: flex;
      justify-content: center;
      align-items: center;
      gap: 2rem;
      flex-wrap: wrap;

      .stat-item {
        text-align: center;

        .stat-number {
          font-size: 1.8rem;
          font-weight: 800;
          line-height: 1;
          margin-bottom: 0.25rem;
        }

        .stat-label {
          font-size: 0.8rem;
          color: rgba(26, 26, 26, 0.6);
          font-weight: 500;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
      }

      .stat-divider {
        width: 1px;
        height: 40px;
        background: rgba(26, 26, 26, 0.2);
      }
    }
  }
}

// Keyframe Animations
@keyframes grid-move {
  0%, 100% {
    transform: translate(0, 0);
  }
  50% {
    transform: translate(10px, 10px);
  }
}

@keyframes float-orb {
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

@keyframes line-grow {
  from {
    width: 0;
  }
  to {
    width: 120px;
  }
}

@keyframes dot-appear {
  from {
    opacity: 0;
    transform: scale(0);
  }
  to {
    opacity: 1;
    transform: scale(1);
  }
}

@keyframes star-twinkle {
  0%, 100% {
    transform: scale(1) rotate(0deg);
    filter: drop-shadow(0 0 0 rgba(255, 193, 7, 0));
  }
  25% {
    transform: scale(1.2) rotate(5deg);
    filter: drop-shadow(0 2px 6px rgba(255, 193, 7, 0.5));
  }
  50% {
    transform: scale(1.3) rotate(-5deg);
    filter: drop-shadow(0 4px 8px rgba(255, 193, 7, 0.7));
  }
  75% {
    transform: scale(1.15) rotate(3deg);
    filter: drop-shadow(0 2px 6px rgba(255, 193, 7, 0.4));
  }
}

// Responsive Design
@media (max-width: 1024px) {
  .services-section {
    .service-card {
      .service-content {
        .service-features {
          gap: 0.25rem;

          .feature-tag {
            font-size: 0.75rem;
            padding: 0.2rem 0.5rem;
          }
        }

        .service-actions {
          flex-direction: column;
          align-items: flex-start;
          gap: 1rem;

          .service-rating {
            align-self: flex-end;
          }
        }
      }
    }

    .cta-section .cta-stats {
      gap: 1.5rem;

      .stat-item .stat-number {
        font-size: 1.5rem;
      }
    }
  }
}

@media (max-width: 768px) {
  .services-section {
    padding: 4rem 0;

    .section-title {
      font-size: 2.5rem;
    }

    .services-grid .service-card {
      margin-bottom: 2rem;

      .service-image-container {
        .service-icon-wrapper .service-icon-bg {
          width: 60px;
          height: 60px;

          .service-icon {
            font-size: 1.5rem;
          }
        }

        .service-category .category-badge {
          font-size: 0.7rem;
          padding: 0.4rem 0.8rem;
        }
      }

      .service-content {
        padding: 1.5rem;

        .content-header .service-title {
          font-size: 1.2rem;
        }

        .service-description {
          font-size: 0.9rem;
        }

        .service-features {
          gap: 0.25rem;

          .feature-tag {
            font-size: 0.7rem;
            padding: 0.2rem 0.4rem;
          }
        }
      }
    }

    .cta-section {
      .btn-modern {
        width: 100%;
        margin-bottom: 1.5rem;
      }

      .cta-stats {
        flex-direction: column;
        gap: 1rem;

        .stat-divider {
          display: none;
        }

        .stat-item {
          width: 100%;
          text-align: center;
        }
      }
    }

    .services-bg-elements {
      .floating-orbs .orb {
        &.orb-1 { width: 100px; height: 100px; }
        &.orb-2 { width: 80px; height: 80px; }
        &.orb-3 { width: 60px; height: 60px; }
        &.orb-4 { width: 90px; height: 90px; }
      }
    }
  }
}

@media (max-width: 480px) {
  .services-section {
    .section-title {
      font-size: 2rem;

      .title-decoration {
        flex-direction: column;
        gap: 0.5rem;

        .decoration-dots span {
          width: 6px;
          height: 6px;
        }
      }
    }

    .section-description {
      font-size: 1rem;
    }

    .services-grid .service-card {
      .service-image-container {
        .service-image {
          height: 180px !important;
        }
      }

      .service-content {
        padding: 1.25rem;

        .service-features {
          flex-direction: column;
          align-items: flex-start;

          .feature-tag {
            width: 100%;
            justify-content: center;
          }
        }
      }
    }
  }
}
</style>
