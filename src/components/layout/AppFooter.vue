<template>
  <footer class="app-footer">
    <v-container>
      <!-- Main Footer Content -->
      <div class="footer-main">
        <v-row>
          <!-- Company Info Section -->
          <v-col cols="12" md="4">
            <div class="footer-brand">
              <v-img
                src="/images/parni-it-solutions-high-resolution-logo-transparent (3) (1).png"
                alt="Parnika Tech Solutions"
                max-width="180"
                contain
                class="footer-logo"
              />
              <p class="footer-tagline">
                Transforming Ideas Into <span class="highlight">Digital Reality</span>
              </p>
              <p class="footer-description">
                Delivering innovative technology solutions that empower businesses to thrive in the digital age.
              </p>
              
              <!-- Social Links -->
              <div class="social-links">
                <a
                  v-for="social in socialLinks"
                  :key="social.platform"
                  :href="social.url"
                  :class="['social-link', `social-${social.platform}`]"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <v-icon>{{ social.icon }}</v-icon>
                </a>
              </div>
            </div>
          </v-col>

          <!-- Quick Links -->
          <v-col cols="6" md="2">
            <div class="footer-section">
              <h4 class="section-title">Company</h4>
              <nav class="footer-nav">
                <router-link to="/about" class="footer-link">About Us</router-link>
                <router-link to="/careers" class="footer-link">Careers</router-link>
                <router-link to="/contact" class="footer-link">Contact</router-link>
              </nav>
            </div>
          </v-col>

          <!-- Services Links -->
          <v-col cols="6" md="2">
            <div class="footer-section">
              <h4 class="section-title">Services</h4>
              <nav class="footer-nav">
                <router-link to="/services" class="footer-link">Web Development</router-link>
                <router-link to="/services" class="footer-link">Mobile Apps</router-link>
                <router-link to="/services" class="footer-link">Cloud Services</router-link>
                <router-link to="/services" class="footer-link">IT Consulting</router-link>
              </nav>
            </div>
          </v-col>

          <!-- Contact Info -->
          <v-col cols="12" md="4">
            <div class="footer-section">
              <h4 class="section-title">Get In Touch</h4>
              <div class="contact-info">
                <div class="contact-item">
                  <v-icon size="18" class="contact-icon">mdi-phone</v-icon>
                  <a href="tel:+911132542598" class="contact-link">(+91) 113254 2598</a>
                </div>
                <div class="contact-item">
                  <v-icon size="18" class="contact-icon">mdi-email</v-icon>
                  <a href="mailto:info@parniitsolutions.com" class="contact-link">info@parniitsolutions.com</a>
                </div>
                <div class="contact-item">
                  <v-icon size="18" class="contact-icon">mdi-map-marker</v-icon>
                  <span class="contact-text">Madhapur, Hyderabad, India</span>
                </div>
              </div>

              <!-- Newsletter -->
              <div class="newsletter-form">
                <v-text-field
                  v-model="newsletterEmail"
                  placeholder="Enter your email"
                  variant="outlined"
                  density="compact"
                  hide-details
                  class="newsletter-input"
                  prepend-inner-icon="mdi-email-outline"
                >
                  <template v-slot:append>
                    <v-btn
                      color="primary"
                      variant="flat"
                      size="small"
                      class="newsletter-btn"
                      @click="subscribeNewsletter"
                    >
                      <v-icon>mdi-send</v-icon>
                      Subscribe
                    </v-btn>
                  </template>
                </v-text-field>
              </div>
            </div>
          </v-col>
        </v-row>
      </div>

      <!-- Footer Bottom -->
      <div class="footer-bottom">
        <div class="footer-bottom-content">
          <div class="copyright">
            © {{ currentYear }} <span class="brand-name">Parnika Tech Solutions</span>. All rights reserved.
          </div>
          <div class="footer-links-bottom">
            <a href="#" class="footer-link-bottom">Privacy Policy</a>
            <span class="separator">•</span>
            <a href="#" class="footer-link-bottom">Terms of Service</a>
            <span class="separator">•</span>
            <a href="#" class="footer-link-bottom">Cookie Policy</a>
          </div>
        </div>

        <!-- Trust Badges -->
        <div class="trust-badges">
          <div class="trust-badge">
            <v-icon size="14">mdi-shield-check</v-icon>
            SSL Secured
          </div>
          <div class="trust-badge">
            <v-icon size="14">mdi-lock</v-icon>
            GDPR Compliant
          </div>
          <div class="trust-badge">
            <v-icon size="14">mdi-star</v-icon>
            5-Star Rated
          </div>
        </div>
      </div>
    </v-container>
  </footer>
</template>

<script>
export default {
  name: 'AppFooter',
  data() {
    return {
      newsletterEmail: '',
      currentYear: new Date().getFullYear(),
      socialLinks: [
        {
          platform: 'facebook',
          icon: 'mdi-facebook',
          url: 'https://facebook.com/parnikatech'
        },
        {
          platform: 'twitter',
          icon: 'mdi-twitter',
          url: 'https://twitter.com/parnikatech'
        },
        {
          platform: 'linkedin',
          icon: 'mdi-linkedin',
          url: 'https://linkedin.com/company/parnika-tech-solutions'
        },
        {
          platform: 'instagram',
          icon: 'mdi-instagram',
          url: 'https://instagram.com/parnikatech'
        },
        {
          platform: 'youtube',
          icon: 'mdi-youtube',
          url: 'https://youtube.com/@parnikatech'
        }
      ]
    }
  },
  methods: {
    subscribeNewsletter() {
      if (this.newsletterEmail) {
        // Handle newsletter subscription
        console.log('Newsletter subscription:', this.newsletterEmail)
        this.newsletterEmail = ''
      }
    }
  }
}
</script>

<style lang="scss" scoped>
.app-footer {
  background: linear-gradient(135deg, #1a1a2e 0%, #16213e 100%);
  color: rgba(255, 255, 255, 0.9);
  padding: 4rem 0 0;
  position: relative;
  overflow: hidden;

  &::before {
    content: '';
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    height: 1px;
    background: linear-gradient(90deg, transparent, rgba(102, 126, 234, 0.5), transparent);
  }

  .footer-main {
    padding-bottom: 3rem;
  }

  // Brand Section
  .footer-brand {
    .footer-logo {
      margin-bottom: 1.5rem;
      filter: brightness(1.2);
    }

    .footer-tagline {
      font-size: 1.1rem;
      font-weight: 600;
      margin-bottom: 0.75rem;
      line-height: 1.4;

      .highlight {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }
    }

    .footer-description {
      font-size: 0.9rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.7);
      margin-bottom: 1.5rem;
    }

    .social-links {
      display: flex;
      gap: 0.75rem;
      flex-wrap: wrap;

      .social-link {
        width: 40px;
        height: 40px;
        border-radius: 10px;
        display: flex;
        align-items: center;
        justify-content: center;
        background: rgba(255, 255, 255, 0.05);
        border: 1px solid rgba(255, 255, 255, 0.1);
        transition: all 0.3s ease;
        color: white;
        text-decoration: none;

        .v-icon {
          font-size: 20px;
        }

        &:hover {
          transform: translateY(-3px);
          border-color: rgba(102, 126, 234, 0.5);
          box-shadow: 0 4px 12px rgba(102, 126, 234, 0.3);
        }

        &.social-facebook:hover {
          background: #1877f2;
          border-color: #1877f2;
        }

        &.social-twitter:hover {
          background: #1da1f2;
          border-color: #1da1f2;
        }

        &.social-linkedin:hover {
          background: #0077b5;
          border-color: #0077b5;
        }

        &.social-instagram:hover {
          background: linear-gradient(45deg, #f09433 0%, #e6683c 25%, #dc2743 50%, #cc2366 75%, #bc1888 100%);
          border-color: #e6683c;
        }

        &.social-youtube:hover {
          background: #ff0000;
          border-color: #ff0000;
        }
      }
    }
  }

  // Footer Sections
  .footer-section {
    .section-title {
      font-size: 1.1rem;
      font-weight: 700;
      margin-bottom: 1.25rem;
      color: white;
      position: relative;
      padding-bottom: 0.75rem;

      &::after {
        content: '';
        position: absolute;
        bottom: 0;
        left: 0;
        width: 40px;
        height: 2px;
        background: linear-gradient(90deg, #667eea, #764ba2);
        border-radius: 2px;
      }
    }

    .footer-nav {
      display: flex;
      flex-direction: column;
      gap: 0.75rem;

      .footer-link {
        color: rgba(255, 255, 255, 0.7);
        text-decoration: none;
        font-size: 0.9rem;
        transition: all 0.3s ease;
        display: inline-block;
        position: relative;
        padding-left: 15px;

        &::before {
          content: '→';
          position: absolute;
          left: 0;
          opacity: 0;
          transition: all 0.3s ease;
        }

        &:hover {
          color: #667eea;
          padding-left: 20px;

          &::before {
            opacity: 1;
          }
        }
      }
    }

    .contact-info {
      display: flex;
      flex-direction: column;
      gap: 1rem;
      margin-bottom: 1.5rem;

      .contact-item {
        display: flex;
        align-items: center;
        gap: 0.75rem;

        .contact-icon {
          color: #667eea;
          flex-shrink: 0;
        }

        .contact-link,
        .contact-text {
          color: rgba(255, 255, 255, 0.8);
          text-decoration: none;
          font-size: 0.9rem;
          transition: color 0.3s ease;
        }

        .contact-link:hover {
          color: #667eea;
        }
      }
    }

    .newsletter-form {
      .newsletter-input {
        ::v-deep .v-field {
          background: rgba(255, 255, 255, 0.05);
          border-radius: 12px;
          border-color: rgba(255, 255, 255, 0.1);

          &:hover {
            border-color: rgba(102, 126, 234, 0.5);
          }

          input {
            color: white;
          }
        }

        ::v-deep .v-field__prepend-inner {
          .v-icon {
            color: rgba(255, 255, 255, 0.5);
          }
        }

        .newsletter-btn {
          text-transform: none;
          font-weight: 600;
          box-shadow: none;
          display: flex;
          align-items: center;
          gap: 0.5rem;
          line-height: 1;

          .v-icon {
            font-size: 18px;
            line-height: 1;
          }
        }
      }
    }
  }

  // Footer Bottom
  .footer-bottom {
    border-top: 1px solid rgba(255, 255, 255, 0.1);
    padding: 2rem 0;

    .footer-bottom-content {
      display: flex;
      justify-content: space-between;
      align-items: center;
      flex-wrap: wrap;
      gap: 1.5rem;
      margin-bottom: 1.5rem;

      .copyright {
        font-size: 0.9rem;
        color: rgba(255, 255, 255, 0.6);

        .brand-name {
          color: #667eea;
          font-weight: 600;
        }
      }

      .footer-meta {
        .crafted-text {
          font-size: 0.9rem;
          color: rgba(255, 255, 255, 0.6);
          display: flex;
          align-items: center;
          gap: 0.25rem;
        }
      }

      .footer-links-bottom {
        display: flex;
        align-items: center;
        gap: 1rem;
        font-size: 0.85rem;

        .footer-link-bottom {
          color: rgba(255, 255, 255, 0.6);
          text-decoration: none;
          transition: color 0.3s ease;

          &:hover {
            color: #667eea;
          }
        }

        .separator {
          color: rgba(255, 255, 255, 0.3);
        }
      }
    }

    .trust-badges {
      display: flex;
      justify-content: center;
      gap: 2rem;
      flex-wrap: wrap;

      .trust-badge {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        padding: 0.5rem 1rem;
        background: rgba(76, 175, 80, 0.1);
        border: 1px solid rgba(76, 175, 80, 0.3);
        border-radius: 20px;
        font-size: 0.85rem;
        color: #4caf50;
        font-weight: 500;

        .v-icon {
          color: #4caf50;
        }
      }
    }
  }
}

// Responsive Design
@media (max-width: 960px) {
  .app-footer {
    padding: 3rem 0 0;

    .footer-main {
      padding-bottom: 2rem;
    }

    .footer-bottom-content {
      flex-direction: column;
      text-align: center;
      gap: 1rem;

      .footer-links-bottom {
        justify-content: center;
      }
    }
  }
}

@media (max-width: 600px) {
  .app-footer {
    padding: 2rem 0 0;

    .footer-brand {
      margin-bottom: 2rem;
    }

    .footer-section {
      margin-bottom: 2rem;
    }

    .trust-badges {
      gap: 0.75rem;

      .trust-badge {
        font-size: 0.75rem;
        padding: 0.4rem 0.8rem;
      }
    }
  }
}
</style>
