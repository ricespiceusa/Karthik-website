<template>
  <div class="service-details-page">
    <!-- Page Header -->
    <section class="page-header">
      <v-parallax
        src="/images/ai-pictures-1920-x-1080-1mlhu5tbilw90or1.jpg"
        height="300"
        class="page-header-parallax"
      >
        <div class="page-header-overlay" />
        <v-container class="page-header-content">
          <h1 class="page-title">Service Details</h1>
          <v-breadcrumbs :items="breadcrumbs" class="page-breadcrumbs">
            <template v-slot:divider>
              <v-icon>mdi-chevron-right</v-icon>
            </template>
          </v-breadcrumbs>
        </v-container>
      </v-parallax>
    </section>

    <!-- Service Content -->
    <section class="service-content py-16">
      <v-container>
        <v-row class="flex-row-reverse">
          <v-col cols="12" lg="8" class="mb-8">
            <div class="service-main">
              <v-img
                src="/images/service/sr-d-1-1.jpg"
                class="service-main-image mb-6"
                cover
              />

              <h2 class="service-title mb-4">IT Solution And Business</h2>

              <p class="service-description mb-6">
                Holisticly benchmark functional products before excellent methods of empowerment. Seamlessly visualize innovative web-readiness whereas extensive initiatives. Completely unleash frictionless data via end-to-end services.
              </p>

              <div class="service-features mb-8">
                <h3 class="features-title mb-4">Service Features</h3>
                <v-row>
                  <v-col cols="12" md="6">
                    <v-list density="compact">
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>We Provide Flexible IT Services</v-list-item-title>
                      </v-list-item>
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>Best IT Solution with Our Team</v-list-item-title>
                      </v-list-item>
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>Award Winning Digital Solutions</v-list-item-title>
                      </v-list-item>
                    </v-list>
                  </v-col>
                  <v-col cols="12" md="6">
                  <v-img
                    src="/images/service/sr-d-1-2.jpg"
                    height="200"
                    cover
                    class="feature-image"
                  />
                  </v-col>
                </v-row>
              </div>

              <h3 class="challenge-title mb-4">The challenge of project</h3>
              <p class="challenge-description mb-6">
                Interactively engage distributed alignments via focused alignments. Dynamically fabricate excellent innovation for go forward technology. Intrinsicly impact empowered scenarios after cost effective outsourcing.
              </p>

              <!-- FAQ Section -->
              <div class="service-faq mt-12">
                <h3 class="faq-title mb-6">Frequently Asked Questions</h3>
                <v-expansion-panels variant="accordion">
                  <v-expansion-panel
                    v-for="(faq, index) in faqs"
                    :key="index"
                    :title="faq.question"
                  >
                    <v-expansion-panel-text>
                      {{ faq.answer }}
                    </v-expansion-panel-text>
                  </v-expansion-panel>
                </v-expansion-panels>
              </div>
            </div>
          </v-col>

          <!-- Sidebar -->
          <v-col cols="12" lg="4">
            <v-card class="sidebar-card mb-6" elevation="4">
              <v-card-title>All Services</v-card-title>
              <v-card-text>
                <v-list>
                  <v-list-item to="/service-details" exact>UI/UX Designing</v-list-item>
                  <v-list-item to="/service-details">Digital Marketing</v-list-item>
                  <v-list-item to="/service-details">App Development</v-list-item>
                  <v-list-item to="/service-details">Cloud Solution</v-list-item>
                  <v-list-item to="/service-details">Business Management</v-list-item>
                </v-list>
              </v-card-text>
            </v-card>

            <v-card class="sidebar-card mb-6" elevation="4">
              <v-card-title>Working Hours</v-card-title>
              <v-card-text class="text-center">
                <v-icon size="32" color="primary" class="mb-2">mdi-clock</v-icon>
                <div class="working-hours">
                  <div class="hours-item">Mon - Fri: 8:00 AM - 6:00 PM</div>
                  <div class="hours-item">Sat: 9:00 AM - 4:00 PM</div>
                  <div class="hours-item">Sun: Closed</div>
                </div>
              </v-card-text>
            </v-card>

            <v-card class="sidebar-card" elevation="4">
              <v-card-text class="text-center">
                <v-icon size="48" color="primary" class="mb-3">mdi-phone</v-icon>
                <h3 class="text-h6 mb-2">Need Help?</h3>
                <p class="text-body-2 mb-4">Contact us for any queries</p>
                <v-btn
                  color="primary"
                  block
                  to="/contact"
                >
                  Get Quote
                </v-btn>
              </v-card-text>
            </v-card>
          </v-col>
        </v-row>
      </v-container>
    </section>
  </div>
</template>

<script>
export default {
  name: 'ServiceDetails',
  data() {
    return {
      breadcrumbs: [
        { title: 'Home', to: '/' },
        { title: 'Services', to: '/services' },
        { title: 'Service Details' }
      ],
      faqs: [
        {
          question: 'What is the design process for branding?',
          answer: 'Our design process involves research, conceptualization, design development, and final implementation. We work closely with clients to ensure the final product meets their vision and goals.'
        },
        {
          question: 'How long does a typical project take?',
          answer: 'Project timelines vary depending on complexity, but most projects range from 4-12 weeks. We provide detailed timelines during the planning phase.'
        },
        {
          question: 'Do you provide ongoing support?',
          answer: 'Yes, we offer comprehensive support and maintenance packages to ensure your solution continues to perform optimally after launch.'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.service-details-page {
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

  .service-content {
    background: #f8f9fa;
  }

  .service-main {
    .service-main-image {
      border-radius: 16px;
      height: 400px;
    }

    .service-title {
      font-size: 2.5rem;
      font-weight: 700;
      color: #333;
    }

    .service-description {
      font-size: 1.1rem;
      line-height: 1.6;
      color: #666;
    }

    .features-title,
    .challenge-title,
    .faq-title {
      font-size: 1.5rem;
      font-weight: 600;
      color: #333;
    }

    .feature-image {
      border-radius: 12px;
    }
  }

  .sidebar-card {
    border-radius: 12px;

    .working-hours {
      .hours-item {
        margin-bottom: 0.5rem;
        font-weight: 500;
        color: #555;
      }
    }
  }
}
</style>
