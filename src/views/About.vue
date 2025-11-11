<template>
  <div class="about-page">
    <!-- Page Header -->
    <section class="page-header">
      <v-parallax
        src="/images/ai-pictures-1920-x-1080-1mlhu5tbilw90or1.jpg"
        height="300"
        class="page-header-parallax"
      >
        <div class="page-header-overlay" />
        <v-container class="page-header-content">
          <h1 class="page-title">About Us</h1>
          <v-breadcrumbs :items="breadcrumbs" class="page-breadcrumbs">
            <template v-slot:divider>
              <v-icon>mdi-chevron-right</v-icon>
            </template>
          </v-breadcrumbs>
        </v-container>
      </v-parallax>
    </section>

    <!-- About Content -->
    <AboutSection />

    <!-- Mission Section -->
    <section class="mission-section py-16">
      <v-container>
        <v-row class="align-center">
          <v-col cols="12" lg="6">
            <div class="mission-content">
              <h2 class="section-title mb-4">Our Mission</h2>
              <p class="mission-text mb-6">
                To innovate and provide exceptional software solutions that drive business success and improve user experiences. We are committed to delivering high-quality, scalable, and user-friendly applications that meet the evolving needs of our clients.
              </p>
              <v-row>
                <v-col cols="6">
                  <div class="mission-stat">
                    <div class="stat-number">15+</div>
                    <div class="stat-label">Years Experience</div>
                  </div>
                </v-col>
                <v-col cols="6">
                  <div class="mission-stat">
                    <div class="stat-number">100+</div>
                    <div class="stat-label">Projects Completed</div>
                  </div>
                </v-col>
              </v-row>
            </div>
          </v-col>
          <v-col cols="12" lg="6">
            <v-img
              src="/images/about/ab-tb7-1.jpg"
              height="400"
              cover
              class="mission-image"
            />
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Team Section -->
    <TeamSection />
  </div>
</template>

<script>
import AboutSection from '../components/sections/AboutSection.vue'
import TeamSection from '../components/sections/TeamSection.vue'

export default {
  name: 'About',
  components: {
    AboutSection,
    TeamSection
  },
  data() {
    return {
      breadcrumbs: [
        { title: 'Home', to: '/' },
        { title: 'About Us' }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.about-page {
  .page-header {
    .page-header-parallax {
      position: relative;

      .page-header-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(
          135deg,
          rgba(0, 0, 0, 0.6) 0%,
          rgba(0, 0, 0, 0.4) 100%
        );
      }
    }

    .page-header-content {
      position: relative;
      z-index: 2;
      height: 100%;
      display: flex;
      flex-direction: column;
      justify-content: center;
      align-items: center;
      color: white;
      text-align: center;
    }

    .page-title {
      font-size: clamp(2.5rem, 5vw, 4rem);
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .page-breadcrumbs {
      background: rgba(255, 255, 255, 0.1);
      border-radius: 8px;
      padding: 0.5rem 1rem;
    }
  }

  .mission-section {
    background: #f8f9fa;

    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #333;
    }

    .mission-text {
      font-size: 1.1rem;
      line-height: 1.6;
      color: #666;
    }

    .mission-stat {
      text-align: center;

      .stat-number {
        font-size: 2.5rem;
        font-weight: 700;
        color: #0E5AF2;
        margin-bottom: 0.5rem;
      }

      .stat-label {
        font-weight: 500;
        color: #666;
      }
    }

    .mission-image {
      border-radius: 16px;
    }
  }
}
</style>
