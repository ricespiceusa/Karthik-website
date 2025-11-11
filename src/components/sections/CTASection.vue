<template>
  <section class="cta-section">
    <v-container>
      <v-card class="cta-card" elevation="8" style="background-image: url('/images/bg/cta-tlb-7-1.jpg'); background-size: cover; background-position: center;">
        <v-card-text class="text-center pa-8">
          <v-icon size="64" color="primary" class="mb-4">mdi-rocket-launch</v-icon>
          <h2 class="cta-title mb-4">
            Our Best IT-Solution for <router-link to="/contact" class="cta-link">Contact.US</router-link>
          </h2>
          <p class="cta-description mb-6">
            Ready to transform your business with cutting-edge technology solutions?
            Contact us today to discuss your project requirements.
          </p>
          <v-btn
            size="large"
            color="primary"
            variant="flat"
            to="/contact"
          >
            Read More
            <v-icon end>mdi-arrow-right</v-icon>
          </v-btn>
        </v-card-text>
      </v-card>
    </v-container>
  </section>
</template>

<script>
export default {
  name: 'CTASection'
}
</script>

<style lang="scss" scoped>
.cta-section {
  padding: 4rem 0;
  background: linear-gradient(135deg, #0E5AF2 0%, #4CAF50 100%);

  .cta-card {
    border-radius: 16px;
    background: rgba(255, 255, 255, 0.95);
    backdrop-filter: blur(10px);

    .cta-title {
      font-size: clamp(1.5rem, 3vw, 2.5rem);
      font-weight: 700;
      color: #000;

      .cta-link {
        color: #0E5AF2;
        text-decoration: none;
        font-weight: 800;
      }
    }

    .cta-description {
      font-size: 1.1rem;
      color: #666;
      max-width: 600px;
      margin: 0 auto;
      line-height: 1.6;
    }
  }
}
</style>
