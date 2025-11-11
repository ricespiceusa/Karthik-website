<template>
  <div class="home-page">
    <!-- Hero Section -->
    <HeroSection />

    <!-- About Section -->
    <AboutSection />

    <!-- Counter Section -->
    <CounterSection />

    <!-- Services Section -->
    <ServicesSection />

    <!-- Projects Section -->
    <ProjectsSection />

    <!-- CTA Section -->
    <CTASection />

    <!-- Team Section -->
    <TeamSection />

    <!-- Testimonials Section -->
    <TestimonialsSection />

    <!-- FAQ Section -->
    <FAQSection />

    <!-- Blog Section -->
    <BlogSection />

    <!-- Brands Section -->
    <BrandsSection />
  </div>
</template>

<script>
import HeroSection from '../components/sections/HeroSection.vue'
import AboutSection from '../components/sections/AboutSection.vue'
import CounterSection from '../components/sections/CounterSection.vue'
import ServicesSection from '../components/sections/ServicesSection.vue'
import ProjectsSection from '../components/sections/ProjectsSection.vue'
import CTASection from '../components/sections/CTASection.vue'
import TeamSection from '../components/sections/TeamSection.vue'
import TestimonialsSection from '../components/sections/TestimonialsSection.vue'
import FAQSection from '../components/sections/FAQSection.vue'
import BlogSection from '../components/sections/BlogSection.vue'
import BrandsSection from '../components/sections/BrandsSection.vue'

export default {
  name: 'Home',
  components: {
    HeroSection,
    AboutSection,
    CounterSection,
    ServicesSection,
    ProjectsSection,
    CTASection,
    TeamSection,
    TestimonialsSection,
    FAQSection,
    BlogSection,
    BrandsSection
  }
}
</script>

<style lang="scss" scoped>
.home-page {
  // Page-specific styles
}
</style>
