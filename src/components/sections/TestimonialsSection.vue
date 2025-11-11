<template>
  <section class="testimonials-section">
    <!-- Animated Background Elements -->
    <div class="testimonials-bg-elements">
      <div class="bg-quote">"</div>
      <div class="floating-stars">
        <div class="star star-1"></div>
        <div class="star star-2"></div>
        <div class="star star-3"></div>
        <div class="star star-4"></div>
        <div class="star star-5"></div>
      </div>
      <div class="bg-pattern"></div>
    </div>

    <v-container class="testimonials-container">
      <!-- Section Header -->
      <div class="testimonials-header animate-fade-in-up">
        <div class="header-badge animate-slide-in-left">
          <div class="badge-icon">
            <v-icon>mdi-star</v-icon>
          </div>
          <span class="badge-text">Client Reviews</span>
          <div class="badge-decoration"></div>
        </div>

        <h2 class="section-title animate-fade-in-up">
          <span class="title-primary">What Our</span>
          <span class="title-gradient">Clients Say</span>
        </h2>

        <p class="section-description animate-fade-in-up">
          Don't just take our word for it. See what our satisfied clients have to say about their experience working with us.
        </p>

        <!-- Overall Rating -->
        <div class="overall-rating animate-fade-in-up">
          <div class="rating-stars">
            <v-icon
              v-for="star in 5"
              :key="star"
              class="star-icon filled"
            >
              mdi-star
            </v-icon>
          </div>
          <div class="rating-info">
            <span class="rating-score">4.9/5</span>
            <span class="rating-label">Based on 200+ reviews</span>
          </div>
        </div>
      </div>

      <!-- Testimonials Grid -->
      <div class="testimonials-grid">
        <div
          v-for="(testimonial, index) in visibleTestimonials"
          :key="testimonial.id"
          class="testimonial-wrapper"
          v-scroll-animate="{ delay: index * 150 }"
        >
          <div class="testimonial-card">
            <!-- Card Background Effects -->
            <div class="card-bg-effects">
              <div class="card-glow"></div>
              <div class="card-particles">
                <div class="particle" v-for="i in 3" :key="i"></div>
              </div>
            </div>

            <!-- Quote Icon -->
            <div class="quote-icon">
              <v-icon>mdi-format-quote-close</v-icon>
            </div>

            <!-- Rating Stars -->
            <div class="testimonial-rating">
              <v-icon
                v-for="star in testimonial.rating"
                :key="star"
                class="rating-star filled"
              >
                mdi-star
              </v-icon>
            </div>

            <!-- Testimonial Text -->
            <p class="testimonial-text">{{ testimonial.text }}</p>

            <!-- Client Info -->
            <div class="client-info">
              <div class="client-avatar">
                <img
                  :src="testimonial.image"
                  :alt="testimonial.name"
                  class="avatar-image"
                />
                <div class="avatar-verified">
                  <v-icon size="12">mdi-check-circle</v-icon>
                </div>
              </div>

              <div class="client-details">
                <h4 class="client-name">{{ testimonial.name }}</h4>
                <p class="client-position">{{ testimonial.position }}</p>
                <div class="client-company">
                  <v-icon class="company-icon">{{ testimonial.companyIcon }}</v-icon>
                  <span class="company-name">{{ testimonial.company }}</span>
                </div>
              </div>
            </div>

            <!-- Project Info -->
            <div class="project-info">
              <div class="project-type">
                <v-icon class="type-icon">{{ testimonial.projectIcon }}</v-icon>
                <span class="type-text">{{ testimonial.projectType }}</span>
              </div>
              <div class="project-date">{{ testimonial.date }}</div>
            </div>

            <!-- Hover Effects -->
            <div class="card-hover-effects">
              <div class="hover-gradient"></div>
              <div class="hover-border"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Testimonials Carousel (Mobile) -->
      <div class="testimonials-carousel d-md-none">
        <div class="carousel-container">
          <div
            class="carousel-slide"
            :style="{ transform: `translateX(-${currentIndex * 100}%)` }"
          >
            <div
              v-for="testimonial in testimonials"
              :key="testimonial.id"
              class="testimonial-slide"
            >
              <div class="testimonial-card mobile-card">
                <div class="quote-icon">
                  <v-icon>mdi-format-quote-close</v-icon>
                </div>
                <div class="testimonial-rating">
                  <v-icon
                    v-for="star in testimonial.rating"
                    :key="star"
                    class="rating-star filled"
                  >
                    mdi-star
                  </v-icon>
                </div>
                <p class="testimonial-text">{{ testimonial.text }}</p>
                <div class="client-info">
                  <div class="client-avatar">
                    <img
                      :src="testimonial.image"
                      :alt="testimonial.name"
                      class="avatar-image"
                    />
                  </div>
                  <div class="client-details">
                    <h4 class="client-name">{{ testimonial.name }}</h4>
                    <p class="client-position">{{ testimonial.position }}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        <!-- Navigation Dots -->
        <div class="carousel-dots">
          <button
            v-for="(testimonial, index) in testimonials"
            :key="testimonial.id"
            :class="['dot', { active: index === currentIndex }]"
            @click="setTestimonial(index)"
          ></button>
        </div>

        <!-- Navigation Arrows -->
        <button
          class="nav-arrow nav-prev"
          @click="prevTestimonial"
          :disabled="currentIndex === 0"
        >
          <v-icon>mdi-chevron-left</v-icon>
        </button>
        <button
          class="nav-arrow nav-next"
          @click="nextTestimonial"
          :disabled="currentIndex === testimonials.length - 1"
        >
          <v-icon>mdi-chevron-right</v-icon>
        </button>
      </div>

      <!-- Statistics Row -->
      <div class="testimonials-stats animate-fade-in-up">
        <div class="stat-item">
          <div class="stat-number">500+</div>
          <div class="stat-label">Happy Clients</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-number">98%</div>
          <div class="stat-label">Satisfaction Rate</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-number">24/7</div>
          <div class="stat-label">Support</div>
        </div>
        <div class="stat-divider"></div>
        <div class="stat-item">
          <div class="stat-number">5★</div>
          <div class="stat-label">Average Rating</div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="testimonials-cta animate-fade-in-up">
        <div class="cta-content">
          <h3 class="cta-title">Ready to Join Our Success Stories?</h3>
          <p class="cta-description">
            Let's discuss your project and see how we can help you achieve your goals.
          </p>
          <v-btn
            size="large"
            class="cta-button"
            to="/contact"
          >
            <v-icon left>mdi-send</v-icon>
            Get Started Today
            <v-icon right>mdi-arrow-right</v-icon>
          </v-btn>
        </div>
      </div>
    </v-container>
  </section>
</template>

<script>
export default {
  name: 'TestimonialsSection',
  data() {
    return {
      currentIndex: 0,
      testimonials: [
        {
          id: 1,
          text: "Working with Parnika Tech Solutions was a game-changer for our business. Their team is professional, responsive, and truly understands our needs. The web application they built exceeded our expectations!",
          name: "David Smith",
          position: "CEO & Founder",
          company: "TechStart Inc.",
          companyIcon: "mdi-office-building",
          projectType: "Web Development",
          projectIcon: "mdi-web",
          rating: 5,
          date: "2 months ago",
          image: "/images/testimonial/auth-4-1.jpg"
        },
        {
          id: 2,
          text: "The custom software solution they provided streamlined our operations and saved us time and money. Their attention to detail and commitment to quality is outstanding. Highly recommended!",
          name: "Floki Gustaf",
          position: "Product Manager",
          company: "InnovateLab",
          companyIcon: "mdi-lightbulb",
          projectType: "UI/UX Design",
          projectIcon: "mdi-palette",
          rating: 5,
          date: "1 month ago",
          image: "/images/testimonial/auth-4-2.jpg"
        },
        {
          id: 3,
          text: "Partnering with Parnika Tech Solutions transformed our operations completely. Their expertise in cloud migration and dedication to our success are unmatched. We couldn't be happier with the results!",
          name: "Jesper Karl",
          position: "CTO",
          company: "DataFlow Systems",
          companyIcon: "mdi-database",
          projectType: "Cloud Migration",
          projectIcon: "mdi-cloud-upload",
          rating: 5,
          date: "3 weeks ago",
          image: "/images/testimonial/auth-4-3.jpg"
        },
        {
          id: 4,
          text: "The custom software solution they developed has streamlined our processes significantly, resulting in substantial cost savings. Their development team is top-notch and their support is exceptional!",
          name: "Luis Luka",
          position: "Operations Director",
          company: "StreamLine Corp",
          companyIcon: "mdi-cog",
          projectType: "Custom Software",
          projectIcon: "mdi-code-braces",
          rating: 5,
          date: "1 week ago",
          image: "/images/testimonial/auth-4-3 (1).jpg"
        },
        {
          id: 5,
          text: "Outstanding work on our e-commerce platform! The user experience is phenomenal and the performance improvements have been incredible. Our conversion rates have increased by 40%!",
          name: "Maria Rodriguez",
          position: "E-commerce Manager",
          company: "ShopSmart",
          companyIcon: "mdi-shopping",
          projectType: "E-commerce Platform",
          projectIcon: "mdi-cart",
          rating: 5,
          date: "2 weeks ago",
          image: "/images/testimonial/auth-4-1.jpg"
        },
        {
          id: 6,
          text: "The mobile app they developed for us has been a huge success. Clean design, smooth performance, and excellent user feedback. The team was communicative throughout the entire process.",
          name: "Ahmed Hassan",
          position: "Mobile App Lead",
          company: "TechMobile Inc.",
          companyIcon: "mdi-cellphone-cog",
          projectType: "Mobile Development",
          projectIcon: "mdi-cellphone",
          rating: 5,
          date: "4 weeks ago",
          image: "/images/testimonial/auth-4-2.jpg"
        }
      ]
    }
  },
  computed: {
    currentTestimonial() {
      return this.testimonials[this.currentIndex]
    },
    visibleTestimonials() {
      // Show all testimonials on desktop, first one on mobile (carousel handles mobile)
      return this.testimonials
    }
  },
  methods: {
    nextTestimonial() {
      this.currentIndex = (this.currentIndex + 1) % this.testimonials.length
    },
    prevTestimonial() {
      this.currentIndex = this.currentIndex === 0 ? this.testimonials.length - 1 : this.currentIndex - 1
    },
    setTestimonial(index) {
      this.currentIndex = index
    }
  },
  mounted() {
    // Auto-rotate testimonials on mobile
    setInterval(() => {
      if (window.innerWidth < 768) {
        this.nextTestimonial()
      }
    }, 5000)
  }
}
</script>

<style lang="scss" scoped>
// Modern Testimonials Section Styles
.testimonials-section {
  position: relative;
  padding: 120px 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  overflow: hidden;

  // Animated Background Elements
  .testimonials-bg-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    pointer-events: none;

    .bg-quote {
      position: absolute;
      top: 10%;
      right: 5%;
      font-size: 20rem;
      color: rgba(102, 126, 234, 0.03);
      font-family: 'Georgia', serif;
      font-weight: bold;
      line-height: 1;
      z-index: 1;
    }

    .floating-stars {
      .star {
        position: absolute;
        width: 4px;
        height: 4px;
        background: linear-gradient(45deg, #ffd700, #ffed4e);
        border-radius: 50%;
        box-shadow: 0 0 10px rgba(255, 215, 0, 0.3);

        &.star-1 { top: 15%; left: 10%; animation: star-twinkle 3s ease-in-out infinite; }
        &.star-2 { top: 25%; right: 15%; animation: star-twinkle 4s ease-in-out infinite 1s; }
        &.star-3 { bottom: 20%; left: 20%; animation: star-twinkle 3.5s ease-in-out infinite 2s; }
        &.star-4 { top: 60%; right: 25%; animation: star-twinkle 4.5s ease-in-out infinite 0.5s; }
        &.star-5 { bottom: 35%; right: 10%; animation: star-twinkle 3s ease-in-out infinite 1.5s; }
      }
    }

    .bg-pattern {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image:
        radial-gradient(circle at 20% 80%, rgba(102, 126, 234, 0.1) 0%, transparent 50%),
        radial-gradient(circle at 80% 20%, rgba(118, 75, 162, 0.08) 0%, transparent 50%),
        radial-gradient(circle at 40% 40%, rgba(79, 172, 254, 0.06) 0%, transparent 50%);
    }
  }
}

.testimonials-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
}

// Section Header
.testimonials-header {
  text-align: center;
  margin-bottom: 4rem;

  .header-badge {
    display: inline-flex;
    align-items: center;
    gap: 0.75rem;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(20px);
    border: 1px solid rgba(102, 126, 234, 0.2);
    border-radius: 50px;
    padding: 0.75rem 1.5rem;
    margin-bottom: 2rem;
    box-shadow: 0 8px 32px rgba(0, 0, 0, 0.1);

    .badge-icon {
      color: #ffd700;
      font-size: 1.25rem;
    }

    .badge-text {
      font-weight: 600;
      font-size: 0.9rem;
      color: #1a1a1a;
    }

    .badge-decoration {
      width: 20px;
      height: 2px;
      background: linear-gradient(90deg, #ffd700, #ffed4e);
      border-radius: 1px;
    }
  }

  .section-title {
    font-size: clamp(2.5rem, 4vw, 4rem);
    font-weight: 900;
    margin-bottom: 1.5rem;
    line-height: 1.1;

    .title-primary {
      color: #1a1a1a;
      margin-right: 0.5rem;
    }

    .title-gradient {
      background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }

  .section-description {
    font-size: 1.2rem;
    color: #666;
    line-height: 1.7;
    max-width: 700px;
    margin: 0 auto 2rem;
  }

  .overall-rating {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 1rem;
    flex-wrap: wrap;

    .rating-stars {
      display: flex;
      gap: 0.25rem;

      .star-icon {
        font-size: 1.5rem;
        color: #ffd700;
        filter: drop-shadow(0 0 5px rgba(255, 215, 0, 0.3));

        &.filled {
          color: #ffd700;
        }
      }
    }

    .rating-info {
      display: flex;
      flex-direction: column;
      align-items: center;

      .rating-score {
        font-size: 1.5rem;
        font-weight: 900;
        background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .rating-label {
        font-size: 0.85rem;
        color: #666;
        font-weight: 500;
      }
    }
  }
}

// Testimonials Grid (Desktop)
.testimonials-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.testimonial-wrapper {
  position: relative;
}

.testimonial-card {
  position: relative;
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);
  height: 100%;

  &:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);

    .card-glow {
      opacity: 1;
    }
  }

  // Card Background Effects
  .card-bg-effects {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 20px;
    overflow: hidden;
    pointer-events: none;

    .card-glow {
      position: absolute;
      top: -50%;
      left: -50%;
      right: -50%;
      bottom: -50%;
      background: radial-gradient(
        circle,
        rgba(255, 215, 0, 0.1) 0%,
        transparent 70%
      );
      opacity: 0;
      transition: opacity 0.4s ease;
    }

    .card-particles {
      .particle {
        position: absolute;
        width: 3px;
        height: 3px;
        background: rgba(255, 215, 0, 0.4);
        border-radius: 50%;

        &:nth-child(1) { top: 20%; right: 20%; animation: particle-float 4s ease-in-out infinite; }
        &:nth-child(2) { top: 60%; right: 30%; animation: particle-float 6s ease-in-out infinite 1s; }
        &:nth-child(3) { bottom: 30%; right: 25%; animation: particle-float 5s ease-in-out infinite 2s; }
      }
    }
  }

  // Quote Icon
  .quote-icon {
    position: absolute;
    top: 1.5rem;
    right: 1.5rem;
    width: 40px;
    height: 40px;
    background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    box-shadow: 0 4px 15px rgba(255, 215, 0, 0.3);

    .v-icon {
      color: white;
      font-size: 1.25rem;
    }
  }

  // Rating Stars
  .testimonial-rating {
    display: flex;
    gap: 0.25rem;
    margin-bottom: 1rem;

    .rating-star {
      font-size: 1rem;
      color: #ffd700;
      filter: drop-shadow(0 0 3px rgba(255, 215, 0, 0.5));

      &.filled {
        color: #ffd700;
      }
    }
  }

  // Testimonial Text
  .testimonial-text {
    font-size: 0.95rem;
    line-height: 1.6;
    color: #555;
    font-style: italic;
    margin-bottom: 1.5rem;
    position: relative;

    &::before {
      content: '"';
      font-size: 3rem;
      color: rgba(102, 126, 234, 0.1);
      position: absolute;
      top: -10px;
      left: -20px;
      font-family: 'Georgia', serif;
    }
  }

  // Client Info
  .client-info {
    display: flex;
    align-items: center;
    gap: 1rem;
    margin-bottom: 1rem;

    .client-avatar {
      position: relative;
      flex-shrink: 0;

      .avatar-image {
        width: 50px;
        height: 50px;
        border-radius: 50%;
        object-fit: cover;
        border: 3px solid rgba(102, 126, 234, 0.2);
        transition: border-color 0.3s ease;
      }

      .avatar-verified {
        position: absolute;
        bottom: -2px;
        right: -2px;
        background: #4caf50;
        border-radius: 50%;
        width: 18px;
        height: 18px;
        display: flex;
        align-items: center;
        justify-content: center;
        border: 2px solid white;

        .v-icon {
          color: white;
          font-size: 10px;
        }
      }
    }

    .client-details {
      flex: 1;

      .client-name {
        font-size: 1.1rem;
        font-weight: 700;
        color: #1a1a1a;
        margin-bottom: 0.25rem;
      }

      .client-position {
        font-size: 0.85rem;
        color: #667eea;
        font-weight: 600;
        margin-bottom: 0.25rem;
      }

      .client-company {
        display: flex;
        align-items: center;
        gap: 0.375rem;

        .company-icon {
          color: #666;
          font-size: 0.8rem;
        }

        .company-name {
          font-size: 0.8rem;
          color: #666;
          font-weight: 500;
        }
      }
    }
  }

  // Project Info
  .project-info {
    display: flex;
    justify-content: space-between;
    align-items: center;
    padding-top: 1rem;
    border-top: 1px solid rgba(102, 126, 234, 0.1);

    .project-type {
      display: flex;
      align-items: center;
      gap: 0.375rem;

      .type-icon {
        color: #667eea;
        font-size: 0.8rem;
      }

      .type-text {
        font-size: 0.8rem;
        color: #666;
        font-weight: 500;
      }
    }

    .project-date {
      font-size: 0.8rem;
      color: #999;
      font-weight: 500;
    }
  }

  // Hover Effects
  .card-hover-effects {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    border-radius: 20px;
    pointer-events: none;

    .hover-gradient {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(255, 215, 0, 0.05) 0%, rgba(102, 126, 234, 0.03) 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
      border-radius: 20px;
    }

    .hover-border {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border: 2px solid transparent;
      border-radius: 20px;
      background: linear-gradient(135deg, #ffd700, #667eea) border-box;
      mask: linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0);
      mask-composite: subtract;
      opacity: 0;
      transition: opacity 0.3s ease;
    }
  }

  &:hover .card-hover-effects {
    .hover-gradient,
    .hover-border {
      opacity: 1;
    }
  }
}

// Testimonials Carousel (Mobile)
.testimonials-carousel {
  position: relative;
  margin-bottom: 3rem;

  .carousel-container {
    overflow: hidden;
    border-radius: 20px;
    box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  }

  .carousel-slide {
    display: flex;
    transition: transform 0.5s cubic-bezier(0.4, 0, 0.2, 1);
  }

  .testimonial-slide {
    flex: 0 0 100%;
    width: 100%;
  }

  .mobile-card {
    padding: 2rem 1.5rem;
    text-align: center;

    .quote-icon {
      position: static;
      margin: 0 auto 1rem;
      width: 50px;
      height: 50px;

      .v-icon {
        font-size: 1.5rem;
      }
    }

    .testimonial-rating {
      justify-content: center;
      margin-bottom: 1.5rem;

      .rating-star {
        font-size: 1.25rem;
      }
    }

    .testimonial-text {
      font-size: 1rem;
      margin-bottom: 2rem;

      &::before {
        display: none;
      }
    }

    .client-info {
      justify-content: center;

      .client-avatar {
        .avatar-image {
          width: 60px;
          height: 60px;
        }
      }

      .client-details {
        text-align: center;
      }
    }
  }

  .carousel-dots {
    display: flex;
    justify-content: center;
    gap: 0.5rem;
    margin-top: 1.5rem;

    .dot {
      width: 10px;
      height: 10px;
      border-radius: 50%;
      background: rgba(102, 126, 234, 0.2);
      border: none;
      cursor: pointer;
      transition: all 0.3s ease;

      &.active {
        background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
        transform: scale(1.2);
        box-shadow: 0 2px 8px rgba(255, 215, 0, 0.3);
      }
    }
  }

  .nav-arrow {
    position: absolute;
    top: 50%;
    transform: translateY(-50%);
    width: 40px;
    height: 40px;
    background: rgba(255, 255, 255, 0.9);
    backdrop-filter: blur(10px);
    border: 1px solid rgba(102, 126, 234, 0.2);
    border-radius: 50%;
    display: flex;
    align-items: center;
    justify-content: center;
    cursor: pointer;
    transition: all 0.3s ease;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);

    &:hover:not(:disabled) {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      transform: translateY(-50%) scale(1.1);
    }

    &:disabled {
      opacity: 0.5;
      cursor: not-allowed;
    }

    &.nav-prev {
      left: 15px;
    }

    &.nav-next {
      right: 15px;
    }
  }
}

// Statistics Row
.testimonials-stats {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 2rem;
  flex-wrap: wrap;
  margin-bottom: 4rem;

  .stat-item {
    text-align: center;

    .stat-number {
      font-size: 2rem;
      font-weight: 900;
      background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
      line-height: 1;
    }

    .stat-label {
      font-size: 0.85rem;
      color: #666;
      font-weight: 500;
      text-transform: uppercase;
      letter-spacing: 0.5px;
    }
  }

  .stat-divider {
    width: 1px;
    height: 40px;
    background: rgba(102, 126, 234, 0.2);
  }
}

// Call to Action
.testimonials-cta {
  text-align: center;
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.03) 100%);
  border-radius: 20px;
  padding: 3rem 2rem;
  border: 1px solid rgba(102, 126, 234, 0.1);

  .cta-content {
    max-width: 500px;
    margin: 0 auto;

    .cta-title {
      font-size: 2rem;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 1rem;
    }

    .cta-description {
      font-size: 1.1rem;
      color: #666;
      line-height: 1.6;
      margin-bottom: 2rem;
    }

    .cta-button {
      background: linear-gradient(135deg, #ffd700 0%, #ffed4e 100%);
      color: #1a1a1a;
      border-radius: 12px;
      padding: 1rem 2rem;
      font-weight: 700;
      text-transform: none;
      box-shadow: 0 10px 30px rgba(255, 215, 0, 0.3);
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 0.5rem;
      line-height: 1;

      .v-icon {
        line-height: 1;
      }

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 15px 40px rgba(255, 215, 0, 0.4);
      }
    }
  }
}

// Animations
@keyframes star-twinkle {
  0%, 100% {
    opacity: 0.3;
    transform: scale(1);
  }
  50% {
    opacity: 1;
    transform: scale(1.2);
  }
}

@keyframes particle-float {
  0%, 100% {
    transform: translateY(0px) translateX(0px);
    opacity: 0.4;
  }
  25% {
    transform: translateY(-8px) translateX(3px);
    opacity: 0.7;
  }
  50% {
    transform: translateY(-4px) translateX(-2px);
    opacity: 0.5;
  }
  75% {
    transform: translateY(-12px) translateX(1px);
    opacity: 0.8;
  }
}

// Responsive Design
@media (max-width: 1024px) {
  .testimonials-grid {
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  }

  .testimonials-stats {
    .stat-item .stat-number {
      font-size: 1.8rem;
    }
  }
}

@media (max-width: 768px) {
  .testimonials-section {
    padding: 80px 0;
  }

  .testimonials-container {
    padding: 0 1rem;
  }

  .testimonials-header {
    margin-bottom: 3rem;

    .section-title {
      font-size: clamp(2rem, 6vw, 3rem);
    }

    .section-description {
      font-size: 1.1rem;
    }

    .overall-rating {
      .rating-stars .star-icon {
        font-size: 1.25rem;
      }

      .rating-score {
        font-size: 1.25rem;
      }
    }
  }

  .testimonials-grid {
    display: none; // Hide grid on mobile, show carousel
  }

  .testimonials-stats {
    gap: 1.5rem;
    margin-bottom: 3rem;

    .stat-item .stat-number {
      font-size: 1.5rem;
    }
  }

  .testimonials-cta {
    padding: 2rem 1.5rem;

    .cta-content {
      .cta-title {
        font-size: 1.5rem;
      }

      .cta-description {
        font-size: 1rem;
      }
    }
  }
}

@media (max-width: 480px) {
  .testimonials-section {
    padding: 60px 0;
  }

  .testimonials-header {
    margin-bottom: 2rem;

    .header-badge {
      padding: 0.625rem 1.25rem;

      .badge-text {
        font-size: 0.85rem;
      }
    }

    .section-title {
      font-size: clamp(1.8rem, 8vw, 2.5rem);
    }

    .overall-rating {
      flex-direction: column;
      gap: 0.5rem;

      .rating-score {
        font-size: 1.1rem;
      }
    }
  }

  .testimonials-stats {
    .stat-item .stat-number {
      font-size: 1.3rem;
    }

    .stat-divider {
      height: 30px;
    }
  }

  .testimonials-cta {
    padding: 1.5rem 1rem;

    .cta-content {
      .cta-title {
        font-size: 1.25rem;
      }
    }
  }
}
</style>
