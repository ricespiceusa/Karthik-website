<template>
  <div class="contact-page">
    <!-- Animated Background -->
    <div class="bg-shapes">
      <div class="shape shape-1"></div>
      <div class="shape shape-2"></div>
      <div class="shape shape-3"></div>
    </div>

    <!-- Header Section -->
    <section class="hero-section">
      <v-parallax :src="'/images/contact/contact-bg-1.jpg'" height="500">
        <div class="overlay"></div>
        <v-container>
          <div class="hero-content text-center">
            <v-chip
              color="white"
              text-color="primary"
              class="mb-4 badge animate__fadeInLeft"
              size="large"
            >
              <v-icon start>mdi-message-outline</v-icon>
              Get In Touch
            </v-chip>
            <h1 class="display-1 font-weight-black mb-3 animate__fadeInUp">
              Let's Start a <span class="gradient-text">Conversation</span>
            </h1>
            <p class="subtitle-1 mb-6 max-width-600 mx-auto animate__fadeInUp animation-delay-1">
              Ready to bring your ideas to life? We'd love to hear from you.
            </p>
            <div class="stats d-flex justify-center flex-wrap gap-4 animate__fadeInUp animation-delay-2">
              <div class="stat-item">
                <div class="stat-value">24/7</div>
                <div class="stat-label">Support</div>
              </div>
              <v-divider vertical class="mx-2"></v-divider>
              <div class="stat-item">
                <div class="stat-value">&lt;2h</div>
                <div class="stat-label">Response</div>
              </div>
              <v-divider vertical class="mx-2"></v-divider>
              <div class="stat-item">
                <div class="stat-value">100%</div>
                <div class="stat-label">Satisfaction</div>
              </div>
            </div>
          </div>
        </v-container>
      </v-parallax>
    </section>

    <!-- Contact Form + Info -->
    <section class="contact-section py-16">
      <v-container>
        <v-row>
          <!-- Contact Form -->
          <v-col cols="12" lg="8">
            <div class="form-card pa-8 pa-md-10">
              <div class="text-center mb-8">
                <h2 class="text-h4 font-weight-bold mb-2">
                  <v-icon color="primary" class="mr-2">mdi-send</v-icon>
                  Send Us a Message
                </h2>
                <p class="text-body-1 text-medium-emphasis">
                  We'll respond within 24 hours.
                </p>
              </div>

              <v-form ref="contactForm" v-model="formValid" @submit.prevent="submitForm">
                <v-row class="form-fields-grid">
                  <!-- Name Field -->
                  <v-col cols="12" md="6">
                    <div class="form-field-wrapper">
                      <v-text-field
                        v-model="form.name"
                        label="Full Name *"
                        variant="outlined"
                        :rules="nameRules"
                        class="modern-input elegant-input"
                        required
                      >
                        <template v-slot:prepend-inner>
                          <v-icon class="field-icon">mdi-account</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <!-- Email Field -->
                  <v-col cols="12" md="6">
                    <div class="form-field-wrapper">
                      <v-text-field
                        v-model="form.email"
                        label="Email Address *"
                        type="email"
                        variant="outlined"
                        :rules="emailRules"
                        class="modern-input elegant-input"
                        required
                      >
                        <template v-slot:prepend-inner>
                          <v-icon class="field-icon">mdi-email</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <!-- Phone Field -->
                  <v-col cols="12" md="6">
                    <div class="form-field-wrapper">
                      <v-text-field
                        v-model="form.phone"
                        label="Phone Number"
                        type="tel"
                        variant="outlined"
                        class="modern-input elegant-input"
                      >
                        <template v-slot:prepend-inner>
                          <v-icon class="field-icon">mdi-phone</v-icon>
                        </template>
                      </v-text-field>
                    </div>
                  </v-col>

                  <!-- Service Field -->
                  <v-col cols="12" md="6">
                    <div class="form-field-wrapper">
                      <v-select
                        v-model="form.service"
                        :items="serviceOptions"
                        label="Service Interested In"
                        variant="outlined"
                        class="modern-input elegant-input"
                      >
                        <template v-slot:prepend-inner>
                          <v-icon class="field-icon">mdi-cog</v-icon>
                        </template>
                      </v-select>
                    </div>
                  </v-col>

                  <!-- Message Field - Full Width -->
                  <v-col cols="12">
                    <div class="form-field-wrapper message-field">
                      <v-textarea
                        v-model="form.message"
                        label="Your Message *"
                        variant="outlined"
                        :rules="messageRules"
                        :rows="$vuetify.display.xs ? 4 : 6"
                        class="modern-textarea elegant-textarea"
                        placeholder="Tell us about your project, requirements, timeline, and any specific details..."
                        required
                      >
                        <template v-slot:prepend-inner>
                          <div class="textarea-icon">
                            <v-icon>mdi-message-text</v-icon>
                          </div>
                        </template>
                      </v-textarea>
                    </div>
                  </v-col>
                </v-row>

                <!-- Form Actions -->
                <div class="form-actions">
                  <div class="form-status">
                    <div class="status-indicator">
                      <v-icon class="status-icon">mdi-account-check</v-icon>
                      <span class="status-text">Ready to send your message</span>
                    </div>
                  </div>

                  <v-btn
                    size="large"
                    color="primary"
                    :loading="loading"
                    @click="submitForm"
                    class="submit-btn elegant-submit"
                    :disabled="!canProceed"
                  >
                    <v-icon left>mdi-send</v-icon>
                    Send Message
                    <v-icon right>mdi-rocket</v-icon>
                  </v-btn>
                </div>
              </v-form>

              <!-- Form Success/Error Messages -->
              <div v-if="submitMessage" class="form-message" :class="submitMessage.type">
                <v-icon class="message-icon">{{ submitMessage.icon }}</v-icon>
                <span class="message-text">{{ submitMessage.text }}</span>
              </div>
            </div>
          </v-col>

          <!-- Contact Info Sidebar -->
          <v-col cols="12" lg="4">
            <div class="info-grid">
              <!-- Contact Cards -->
              <div
                v-for="(item, i) in contactInfo"
                :key="item.id"
                class="info-card pa-5"
                :class="`delay-${i + 1}`"
              >
                <div class="icon-circle mb-4">
                  <v-icon size="28" color="white">{{ item.icon }}</v-icon>
                </div>
                <h3 class="text-h6 font-weight-bold mb-2">{{ item.title }}</h3>
                <p
                  v-for="line in item.details"
                  :key="line"
                  class="text-body-2 text-medium-emphasis mb-1"
                >
                  {{ line }}
                </p>
                <v-btn
                  v-if="item.link"
                  :href="item.link"
                  target="_blank"
                  variant="text"
                  color="primary"
                  class="mt-3 text-none"
                >
                  {{ item.action }}
                  <v-icon end size="18">{{ item.actionIcon }}</v-icon>
                </v-btn>
              </div>


              <!-- Social Links -->
              <div class="social-links-card animate-fade-in-up">
                <h3 class="social-title">Follow Us</h3>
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
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Map Section -->
    <section class="map-section py-16 bg-grey-lighten-4">
      <v-container>
        <div class="text-center mb-10">
          <h2 class="text-h4 font-weight-black mb-3">Find Us</h2>
          <p class="text-body-1 text-medium-emphasis max-width-600 mx-auto">
            Visit our office in the heart of Madhapur, Hyderabad
          </p>
        </div>
        <div class="map-container rounded-xl overflow-hidden elevation-10">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3806.231098931832!2d78.38817967540449!3d17.448649683449077!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3bcb91c2b35acfa3%3A0xd7a7648df698afb0!2sMadhapur%2C%20Ayyappa%20Society!5e0!3m2!1sen!2sin!4v1728544302884!5m2!1sen!2sin"
            width="100%"
            height="450"
            style="border:0;"
            allowfullscreen=""
            loading="lazy"
          ></iframe>
          <div class="map-overlay">
            <div class="d-flex align-center">
              <v-icon color="primary" class="mr-3" size="32">mdi-map-marker</v-icon>
              <div>
                <div class="font-weight-bold">Our Office</div>
                <div class="text-caption">Madhapur, Hyderabad<br>500081, India</div>
              </div>
            </div>
            <v-btn
              href="https://maps.google.com/?q=Madhapur,Hyderabad"
              target="_blank"
              variant="elevated"
              color="primary"
              class="mt-3"
            >
              <v-icon start>mdi-directions</v-icon>
              Directions
            </v-btn>
          </div>
        </div>
      </v-container>
    </section>

    <!-- FAQ -->
    <section class="faq-section py-16">
      <v-container>
        <div class="text-center mb-10">
          <h2 class="text-h4 font-weight-black mb-3">FAQ</h2>
          <p class="text-body-1 text-medium-emphasis max-width-600 mx-auto">
            Common questions answered
          </p>
        </div>
        <v-expansion-panels variant="accordion" class="max-width-800 mx-auto">
          <v-expansion-panel
            v-for="(faq, i) in faqs"
            :key="i"
            class="mb-3 rounded-lg elevation-2"
          >
            <v-expansion-panel-title>
              <v-icon class="mr-3" color="primary">{{ faq.icon }}</v-icon>
              <span class="font-weight-medium">{{ faq.question }}</span>
            </v-expansion-panel-title>
            <v-expansion-panel-text class="text-body-2">
              {{ faq.answer }}
            </v-expansion-panel-text>
          </v-expansion-panel>
        </v-expansion-panels>
      </v-container>
    </section>
  </div>
</template>

<script>
export default {
  name: 'Contact',
  data() {
    return {
      formValid: false,
      loading: false,
      currentStep: 0,
      submitMessage: null,
      breadcrumbs: [
        { title: 'Home', to: '/' },
        { title: 'Contact' }
      ],
      formSteps: [
        { id: 'contact', label: 'Contact Info', icon: 'mdi-account' }
      ],
      form: {
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      },
      serviceOptions: [
        { title: 'Web Development', value: 'web-development' },
        { title: 'Mobile App Development', value: 'mobile-development' },
        { title: 'UI/UX Design', value: 'ui-ux-design' },
        { title: 'Digital Marketing', value: 'digital-marketing' },
        { title: 'Cloud Solutions', value: 'cloud-solutions' },
        { title: 'Consulting', value: 'consulting' },
        { title: 'Other', value: 'other' }
      ],
      budgetOptions: [
        { title: 'Under $5,000', value: 'under-5k' },
        { title: '$5,000 - $10,000', value: '5k-10k' },
        { title: '$10,000 - $25,000', value: '10k-25k' },
        { title: '$25,000 - $50,000', value: '25k-50k' },
        { title: '$50,000+', value: '50k-plus' }
      ],
      timelineOptions: [
        { title: 'ASAP', value: 'asap' },
        { title: '1-3 months', value: '1-3-months' },
        { title: '3-6 months', value: '3-6-months' },
        { title: '6+ months', value: '6-plus-months' },
        { title: 'Flexible', value: 'flexible' }
      ],
      contactInfo: [
        {
          id: 'phone',
          title: 'Call Us',
          icon: 'mdi-phone',
          glowColor: 'rgba(102, 126, 234, 0.15)',
          details: ['(+91) 113254 2598', '24/7 Available'],
          action: {
            text: 'Call Now',
            icon: 'mdi-phone-in-talk',
            link: 'tel:+911132542598'
          }
        },
        {
          id: 'email',
          title: 'Email Us',
          icon: 'mdi-email',
          glowColor: 'rgba(234, 67, 53, 0.15)',
          details: ['info@parniitsolutions.com', 'Response within 24 hours'],
          action: {
            text: 'Send Email',
            icon: 'mdi-send',
            link: 'mailto:info@parniitsolutions.com'
          }
        },
        {
          id: 'location',
          title: 'Visit Us',
          icon: 'mdi-map-marker',
          glowColor: 'rgba(52, 168, 83, 0.15)',
          details: ['Madhapur, Hyderabad', '500081, India'],
          action: {
            text: 'Get Directions',
            icon: 'mdi-directions',
            link: 'https://maps.google.com/?q=Madhapur,Hyderabad'
          }
        },
        {
          id: 'chat',
          title: 'Live Chat',
          icon: 'mdi-message-text',
          glowColor: 'rgba(255, 193, 7, 0.15)',
          details: ['Instant support', 'Real-time assistance'],
          action: {
            text: 'Start Chat',
            icon: 'mdi-chat',
            link: '#chat'
          }
        }
      ],
      socialLinks: [
        { platform: 'linkedin', icon: 'mdi-linkedin', url: 'https://linkedin.com/company/parnika-tech-solutions' },
        { platform: 'twitter', icon: 'mdi-twitter', url: 'https://twitter.com/parnikatech' },
        { platform: 'facebook', icon: 'mdi-facebook', url: 'https://facebook.com/parnikatech' },
        { platform: 'instagram', icon: 'mdi-instagram', url: 'https://instagram.com/parnikatech' }
      ],
      faqs: [
        {
          id: 1,
          question: 'How long does a typical project take?',
          icon: 'mdi-clock-outline',
          answer: 'Project timelines vary depending on complexity and scope. Simple websites take 2-4 weeks, while complex applications can take 3-6 months. We provide detailed timelines during our initial consultation.'
        },
        {
          id: 2,
          question: 'Do you provide ongoing support after project completion?',
          icon: 'mdi-shield-check',
          answer: 'Yes! We offer comprehensive maintenance and support packages. This includes bug fixes, updates, performance monitoring, and technical support for up to 12 months after project delivery.'
        },
        {
          id: 3,
          question: 'What is your development process?',
          icon: 'mdi-cog',
          answer: 'Our process includes: 1) Discovery & Planning, 2) Design & Prototyping, 3) Development & Testing, 4) Deployment & Launch, and 5) Ongoing Support. We follow agile methodologies for efficient project management.'
        },
        {
          id: 4,
          question: 'Do you work with international clients?',
          icon: 'mdi-earth',
          answer: 'Absolutely! We work with clients worldwide and have successfully delivered projects for companies in the US, UK, Australia, and across Asia. We handle all time zone differences and communication preferences.'
        },
        {
          id: 5,
          question: 'What technologies do you specialize in?',
          icon: 'mdi-code-braces',
          answer: 'We specialize in modern web technologies including React, Vue.js, Node.js, Python, and cloud platforms like AWS. We also have expertise in mobile app development for iOS and Android platforms.'
        }
      ],
      nameRules: [
        v => !!v || 'Name is required',
        v => (v && v.length >= 2) || 'Name must be at least 2 characters'
      ],
      emailRules: [
        v => !!v || 'Email is required',
        v => /.+@.+\..+/.test(v) || 'Please enter a valid email address'
      ],
      subjectRules: [
        v => !!v || 'Project title is required',
        v => (v && v.length >= 5) || 'Project title must be at least 5 characters'
      ],
      messageRules: [
        v => !!v || 'Project description is required',
        v => (v && v.length >= 20) || 'Please provide more details about your project (minimum 20 characters)'
      ]
    }
  },
  computed: {
    canProceed() {
      return this.form.name && this.form.email && this.form.message &&
             /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(this.form.email)
    },
  },
  methods: {
    nextStep() {
      if (this.canProceed && this.currentStep < this.formSteps.length - 1) {
        this.currentStep++
      }
    },
    prevStep() {
      if (this.currentStep > 0) {
        this.currentStep--
      }
    },
    async submitForm() {
      const { valid } = await this.$refs.contactForm.validate()

      if (valid && this.currentStep === this.formSteps.length - 1) {
        this.loading = true
        this.submitMessage = null

        try {
          // Here you would make an API call to your backend
          // For now, we'll simulate the call
          await new Promise(resolve => setTimeout(r, 3000))

          // Show success message
          this.submitMessage = {
            type: 'success',
            icon: 'mdi-check-circle',
            text: 'Thank you! Your message has been sent successfully. We\'ll get back to you within 24 hours.'
          }

          // Reset form after successful submission
          setTimeout(() => {
            this.resetForm()
            this.currentStep = 0
            this.submitMessage = null
          }, 3000)

        } catch (error) {
          this.submitMessage = {
            type: 'error',
            icon: 'mdi-alert-circle',
            text: 'Sorry, there was an error sending your message. Please try again or contact us directly.'
          }
        } finally {
          this.loading = false
        }
      }
    },
    resetForm() {
      this.form = {
        name: '',
        email: '',
        phone: '',
        service: '',
        message: ''
      }
      this.currentStep = 0
      this.$refs.contactForm.resetValidation()
    }
  }
}
</script>

<style scoped>
/* Layout */
.contact-page { position: relative; overflow: hidden; }

.bg-shapes { position: absolute; inset: 0; pointer-events: none; overflow: hidden; }

.shape {
  position: absolute;
  border-radius: 50%;
  background: linear-gradient(135deg, rgba(102,126,234,.1), rgba(118,75,162,.05));
  animation: float 20s infinite ease-in-out;
}

.shape-1 { width: 320px; height: 320px; top: -10%; right: -5%; animation-delay: 0s; }
.shape-2 { width: 220px; height: 220px; bottom: 20%; left: -8%; animation-delay: -7s; }
.shape-3 { width: 180px; height: 180px; top: 40%; right: 15%; animation-delay: -14s; }

/* Hero */
.overlay {
  position: absolute;
  inset: 0;
  background: linear-gradient(135deg, rgba(0,0,0,.7), rgba(102,126,234,.6));
}

.hero-content { color: white; }

.gradient-text {
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  -webkit-background-clip: text;
  background-clip: text;
  color: transparent;
}

.stats { gap: 2rem; }

.stat-value {
  font-size: 1.75rem;
  font-weight: 900;
  background: linear-gradient(135deg, #ffd700, #ffed4e);
  -webkit-background-clip: text;
  color: transparent;
}

.stat-label { font-size: .85rem; opacity: .9; }

/* Form Card */
.form-card {
  background: white;
  border-radius: 24px;
  box-shadow: 0 20px 60px rgba(0,0,0,.1);
  border: 1px solid rgba(102,126,234,.1);
}

/* Info Grid */
.info-grid {
  display: grid;
  gap: 1.5rem;
  grid-template-columns: 1fr;
}

@media (min-width: 960px) {
  .info-grid { grid-template-columns: repeat(2, 1fr); }
  .info-grid > *:nth-child(5), .info-grid > *:nth-child(6) { grid-column: span 2; }
}

.info-card {
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 40px rgba(0,0,0,.08);
  border: 1px solid rgba(102,126,234,.1);
  transition: transform .3s ease, box-shadow .3s ease;
}

.info-card:hover { transform: translateY(-6px); box-shadow: 0 20px 50px rgba(0,0,0,.15); }

.icon-circle {
  width: 60px; height: 60px;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  display: flex;
  align-items: center;
  justify-content: center;
  box-shadow: 0 8px 25px rgba(102,126,234,.3);
}

/* Map */
.map-container { position: relative; }

.map-overlay {
  position: absolute;
  top: 24px; right: 24px;
  background: rgba(255,255,255,.95);
  backdrop-filter: blur(12px);
  padding: 1.5rem;
  border-radius: 16px;
  box-shadow: 0 8px 32px rgba(0,0,0,.1);
  min-width: 260px;
}

/* Animations */
@keyframes float {
  0%, 100% { transform: translateY(0) rotate(0deg); }
  50% { transform: translateY(-30px) rotate(180deg); }
}

.animate__fadeInLeft { animation: fadeInLeft .8s ease-out; }
.animate__fadeInUp { animation: fadeInUp .8s ease-out; }
.animation-delay-1 { animation-delay: .2s; }
.animation-delay-2 { animation-delay: .4s; }
.delay-1 { animation-delay: .1s; }
.delay-2 { animation-delay: .2s; }
.delay-3 { animation-delay: .3s; }
.delay-4 { animation-delay: .4s; }

@keyframes fadeInLeft {
  from { opacity: 0; transform: translateX(-30px); }
  to { opacity: 1; transform: translateX(0); }
}

@keyframes fadeInUp {
  from { opacity: 0; transform: translateY(20px); }
  to { opacity: 1; transform: translateY(0); }
}

/* Responsive */
.max-width-600 { max-width: 600px; }

.max-width-800 { max-width: 800px; }

.gap-3 { gap: .75rem; }

.gap-4 { gap: 1rem; }

/* Social Links Styling */
.social-links-card {
  background: white;
  border-radius: 20px;
  padding: 2rem;
  box-shadow: 0 10px 40px rgba(0,0,0,.08);
  border: 1px solid rgba(102,126,234,.1);
}

.social-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-align: center;
  color: #333;
}

.social-links {
  display: flex;
  gap: 1rem;
  justify-content: center;
  flex-wrap: wrap;
}

.social-link {
  width: 56px;
  height: 56px;
  border-radius: 50%;
  display: flex;
  align-items: center;
  justify-content: center;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  position: relative;
  overflow: hidden;
  text-decoration: none;
  box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
}

.social-link::before {
  content: '';
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: inherit;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
  z-index: 0;
}

.social-link:hover::before {
  transform: scale(1.1);
}

.social-link .v-icon {
  color: white !important;
  font-size: 24px;
  z-index: 1;
  position: relative;
  transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.social-link:hover {
  transform: translateY(-5px);
  box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
}

.social-link:hover .v-icon {
  transform: scale(1.15) rotate(5deg);
}

/* LinkedIn - Blue */
.social-linkedin {
  background: linear-gradient(135deg, #0077b5, #0e6ba8);
}

.social-linkedin:hover {
  box-shadow: 0 8px 25px rgba(0, 119, 181, 0.4);
}

/* Twitter/X - Black/Blue */
.social-twitter {
  background: linear-gradient(135deg, #1DA1F2, #0d8bd9);
}

.social-twitter:hover {
  box-shadow: 0 8px 25px rgba(29, 161, 242, 0.4);
}

/* Facebook - Blue */
.social-facebook {
  background: linear-gradient(135deg, #1877f2, #0c63d4);
}

.social-facebook:hover {
  box-shadow: 0 8px 25px rgba(24, 119, 242, 0.4);
}

/* Instagram - Gradient */
.social-instagram {
  background: linear-gradient(135deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
}

.social-instagram:hover {
  box-shadow: 0 8px 25px rgba(225, 48, 108, 0.4);
}

/* Pulse animation on hover */
@keyframes pulse {
  0%, 100% {
    transform: scale(1);
  }
  50% {
    transform: scale(1.05);
  }
}

.social-link:active {
  transform: translateY(-2px) scale(0.95);
}

/* FAQ Section Styling */
.faq-section {
  background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);
  position: relative;
  overflow: hidden;
}

.faq-section::before {
  content: '';
  position: absolute;
  top: -50%;
  right: -20%;
  width: 500px;
  height: 500px;
  background: radial-gradient(circle, rgba(102, 126, 234, 0.08) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.faq-section::after {
  content: '';
  position: absolute;
  bottom: -30%;
  left: -15%;
  width: 400px;
  height: 400px;
  background: radial-gradient(circle, rgba(118, 75, 162, 0.08) 0%, transparent 70%);
  border-radius: 50%;
  pointer-events: none;
}

.faq-section .v-expansion-panels {
  position: relative;
  z-index: 1;
}

.faq-section .v-expansion-panel {
  background: white !important;
  border-radius: 16px !important;
  overflow: hidden;
  border: 2px solid transparent !important;
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
  box-shadow: 0 4px 20px rgba(0, 0, 0, 0.08) !important;
}

.faq-section .v-expansion-panel:hover {
  border-color: rgba(102, 126, 234, 0.3) !important;
  box-shadow: 0 8px 30px rgba(102, 126, 234, 0.15) !important;
  transform: translateY(-2px);
}

.faq-section .v-expansion-panel--active {
  border-color: #667eea !important;
  box-shadow: 0 8px 30px rgba(102, 126, 234, 0.2) !important;
}

.faq-section .v-expansion-panel-title {
  padding: 1.5rem 2rem !important;
  font-size: 1.1rem !important;
  font-weight: 600 !important;
  color: #333 !important;
  transition: all 0.3s ease !important;
  background: white !important;
}

.faq-section .v-expansion-panel-title:hover {
  background: rgba(102, 126, 234, 0.03) !important;
}

.faq-section .v-expansion-panel--active .v-expansion-panel-title {
  background: linear-gradient(135deg, rgba(102, 126, 234, 0.08) 0%, rgba(118, 75, 162, 0.05) 100%) !important;
  color: #667eea !important;
}

.faq-section .v-expansion-panel-title .v-icon {
  font-size: 24px !important;
  transition: all 0.3s ease !important;
}

.faq-section .v-expansion-panel--active .v-expansion-panel-title .v-icon {
  transform: scale(1.1);
  filter: drop-shadow(0 2px 4px rgba(102, 126, 234, 0.3));
}

.faq-section .v-expansion-panel-text {
  padding: 0 2rem 1.5rem 2rem !important;
  color: #555 !important;
  line-height: 1.8 !important;
  font-size: 1rem !important;
  background: white !important;
}

.faq-section .v-expansion-panel-text::before {
  content: '';
  display: block;
  width: 60px;
  height: 3px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  border-radius: 2px;
  margin-bottom: 1rem;
}

/* FAQ Header Styling */
.faq-section .text-h4 {
  font-size: 2.5rem !important;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
}

/* Animation for expansion */
.faq-section .v-expansion-panel-text__wrapper {
  animation: slideDown 0.3s ease-out;
}

@keyframes slideDown {
  from {
    opacity: 0;
    transform: translateY(-10px);
  }
  to {
    opacity: 1;
    transform: translateY(0);
  }
}

/* Responsive adjustments */
@media (max-width: 600px) {
  .hero-section .v-parallax { height: 400px !important; }
  .form-card { padding: 1.5rem !important; }
  .info-grid { gap: 1rem; }
  .map-overlay { position: static; margin: 1rem; }
  
  .social-link {
    width: 50px;
    height: 50px;
  }
  
  .social-link .v-icon {
    font-size: 22px;
  }
  
  .faq-section .v-expansion-panel-title {
    padding: 1.25rem 1.5rem !important;
    font-size: 1rem !important;
  }
  
  .faq-section .v-expansion-panel-text {
    padding: 0 1.5rem 1.25rem 1.5rem !important;
    font-size: 0.95rem !important;
  }
  
  .faq-section .text-h4 {
    font-size: 2rem !important;
  }
}
</style>