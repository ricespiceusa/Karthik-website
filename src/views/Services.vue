<template>
  <div class="services-page">
    <!-- Page Header -->
    <section class="page-header">
      <v-parallax
        src="/images/ai-pictures-1920-x-1080-1mlhu5tbilw90or1.jpg"
        height="300"
        class="page-header-parallax"
      >
        <div class="page-header-overlay" />
        <v-container class="page-header-content">
          <h1 class="page-title">Our Services</h1>
          <v-breadcrumbs :items="breadcrumbs" class="page-breadcrumbs">
            <template v-slot:divider>
              <v-icon>mdi-chevron-right</v-icon>
            </template>
          </v-breadcrumbs>
        </v-container>
      </v-parallax>
    </section>

    <!-- Services Content -->
    <ServicesSection />

    <!-- Process Section -->
    <section class="process-section py-16 bg-grey-lighten-5">
      <v-container>
        <v-row class="justify-center text-center mb-12">
          <v-col cols="12" md="8">
            <h2 class="section-title">Our Working Process</h2>
            <p class="section-description">
              We follow a systematic approach to ensure the best results for our clients.
            </p>
          </v-col>
        </v-row>

        <v-row>
          <v-col
            v-for="(step, index) in processSteps"
            :key="index"
            cols="12"
            md="6"
            lg="3"
            class="mb-6"
          >
            <v-card class="process-card text-center h-100" elevation="4">
              <v-card-text class="pa-6">
                <div class="process-icon mb-4">
                  <v-icon size="48" color="primary">{{ step.icon }}</v-icon>
                </div>
                <div class="process-number mb-3">{{ step.number }}</div>
                <h3 class="process-title mb-3">{{ step.title }}</h3>
                <p class="process-description">{{ step.description }}</p>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </div>
</template>

<script>
import ServicesSection from '../components/sections/ServicesSection.vue'

export default {
  name: 'Services',
  components: {
    ServicesSection
  },
  data() {
    return {
      breadcrumbs: [
        { title: 'Home', to: '/' },
        { title: 'Services' }
      ],
      processSteps: [
        {
          number: '01',
          title: 'Discovery & Planning',
          description: 'We start by understanding your requirements and creating a comprehensive project plan.',
          icon: 'mdi-lightbulb-outline'
        },
        {
          number: '02',
          title: 'Design & Development',
          description: 'Our team creates beautiful designs and develops robust, scalable solutions.',
          icon: 'mdi-code-tags'
        },
        {
          number: '03',
          title: 'Testing & Quality Assurance',
          description: 'Rigorous testing ensures your solution meets the highest quality standards.',
          icon: 'mdi-check-circle-outline'
        },
        {
          number: '04',
          title: 'Launch & Support',
          description: 'We deploy your solution and provide ongoing support and maintenance.',
          icon: 'mdi-rocket-launch'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.services-page {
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

  .process-section {
    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .section-description {
      font-size: 1.1rem;
      color: #666;
    }

    .process-card {
      border-radius: 16px;
      transition: transform 0.3s ease;

      &:hover {
        transform: translateY(-8px);
      }

      .process-icon {
        background: rgba(14, 90, 242, 0.1);
        border-radius: 50%;
        width: 80px;
        height: 80px;
        display: flex;
        align-items: center;
        justify-content: center;
        margin: 0 auto;
      }

      .process-number {
        font-size: 1.5rem;
        font-weight: 700;
        color: #0E5AF2;
      }

      .process-title {
        font-size: 1.25rem;
        font-weight: 600;
      }

      .process-description {
        color: #666;
        line-height: 1.6;
      }
    }
  }
}
</style>
