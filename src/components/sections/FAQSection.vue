<template>
  <section class="faq-section py-16">
    <v-container>
      <v-row class="align-center">
        <v-col cols="12" md="6" class="mb-8 mb-md-0">
          <v-img
            src="/images/about/faq-3-1.png"
            height="400"
            cover
            class="faq-image"
          />
        </v-col>

        <v-col cols="12" md="6">
          <div class="faq-content">
            <div class="section-subtitle mb-4">
              <v-chip
                color="primary"
                variant="outlined"
                class="subtitle-chip"
              >
                <v-icon start>mdi-help-circle</v-icon>
                Why Choose Us
              </v-chip>
            </div>

            <h2 class="section-title mb-6">
              Grow Your Business With Our Agency...
            </h2>

            <v-expansion-panels variant="accordion" class="faq-accordion">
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
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script>
export default {
  name: 'FAQSection',
  data() {
    return {
      faqs: [
        {
          question: 'Tailored Solutions for Your Business Needs',
          answer: 'We understand that every business is unique. Our team takes the time to understand your goals, challenges, and audience to create custom solutions that meet your specific needs. Whether it\'s a high-conversion e-commerce platform, a powerful SaaS application, or a dynamic company website, we design and develop solutions that align with your business vision.'
        },
        {
          question: 'Proven Expertise & Experience',
          answer: 'With years of experience in the web development industry, our team consists of experts in design, development, UX/UI, and digital strategy. We\'ve successfully delivered projects for businesses across various industries, from startups to global enterprises. Our technical know-how ensures your project is in capable hands.'
        },
        {
          question: 'Cutting-Edge Technologies',
          answer: 'We stay ahead of the curve by leveraging the latest technologies and development trends. From AI-powered features and headless CMS to responsive design and secure e-commerce solutions, we use the most effective tools to deliver high-performance, scalable websites and apps that stand the test of time.'
        },
        {
          question: 'Fast and Reliable Execution',
          answer: 'We know time is money, and we are committed to delivering on time, every time. Our agile development process allows us to move quickly while maintaining high-quality standards. Whether you\'re launching a new website or scaling an existing one, we ensure minimal downtime and fast delivery without compromising on quality.'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.faq-section {
  background: #f8f9fa;

  .faq-image {
    border-radius: 16px;
  }

  .faq-content {
    .section-subtitle {
      .subtitle-chip {
        background: rgba(14, 90, 242, 0.1) !important;
        border-color: #0E5AF2 !important;
        color: #0E5AF2 !important;
        font-weight: 600;
      }
    }

    .section-title {
      font-size: clamp(2rem, 4vw, 2.5rem);
      font-weight: 700;
      color: #333;
    }

    .faq-accordion {
      .v-expansion-panel {
        border-radius: 8px;
        margin-bottom: 1rem;
        background: white;
        box-shadow: 0 2px 8px rgba(0, 0, 0, 0.1);

        &::before {
          display: none;
        }

        .v-expansion-panel-text {
          padding: 1rem 1.5rem;
          color: #666;
          line-height: 1.6;
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .faq-section {
    .faq-image {
      height: 300px;
    }
  }
}
</style>
