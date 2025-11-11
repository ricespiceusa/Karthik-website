<template>
  <section class="team-section">
    <!-- Animated Background Elements -->
    <div class="team-bg-elements">
      <div class="bg-shape shape-1"></div>
      <div class="bg-shape shape-2"></div>
      <div class="bg-shape shape-3"></div>
      <div class="floating-dots">
        <div class="dot dot-1"></div>
        <div class="dot dot-2"></div>
        <div class="dot dot-3"></div>
        <div class="dot dot-4"></div>
      </div>
    </div>

    <v-container class="team-container">
      <!-- Section Header -->
      <div class="team-header" v-scroll-animate>
        <div class="header-badge" v-scroll-animate="{ delay: 200 }">
          <div class="badge-icon">
            <v-icon>mdi-account-group</v-icon>
          </div>
          <span class="badge-text">Our Team</span>
          <div class="badge-decoration"></div>
        </div>

        <h2 class="section-title" v-scroll-animate="{ delay: 400 }">
          <span class="title-primary">Meet Our</span>
          <span class="title-gradient">Expert Team</span>
        </h2>

        <p class="section-description" v-scroll-animate="{ delay: 600 }">
          Passionate professionals dedicated to transforming your ideas into exceptional digital experiences
        </p>

        <!-- Stats Row -->
        <div class="team-stats" v-scroll-animate="{ delay: 800 }">
          <div class="stat-item">
            <div class="stat-number">50+</div>
            <div class="stat-label">Projects Delivered</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="stat-number">5</div>
            <div class="stat-label">Years Experience</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="stat-number">24/7</div>
            <div class="stat-label">Support Available</div>
          </div>
        </div>
      </div>

      <!-- Team Grid -->
      <div class="team-grid">
        <div
          v-for="(member, index) in teamMembers"
          :key="member.id"
          class="team-member-wrapper"
          v-scroll-animate="{ delay: index * 200 }"
        >
          <div class="team-member-card">
            <!-- Card Background Effects -->
            <div class="card-bg-effects">
              <div class="card-glow"></div>
              <div class="card-particles">
                <div class="particle particle-1"></div>
                <div class="particle particle-2"></div>
                <div class="particle particle-3"></div>
              </div>
            </div>

            <!-- Member Image -->
            <div class="member-image-container">
              <div class="image-wrapper">
                <img
                  :src="member.image"
                  :alt="member.name"
                  class="member-image"
                />
                <div class="image-overlay"></div>
                <div class="member-status">
                  <div class="status-dot"></div>
                  <span class="status-text">Available</span>
                </div>
              </div>
            </div>

            <!-- Member Info -->
            <div class="member-info">
              <div class="member-header">
                <h3 class="member-name">{{ member.name }}</h3>
                <div class="member-role">
                  <v-icon class="role-icon">{{ member.roleIcon }}</v-icon>
                  <span class="role-text">{{ member.position }}</span>
                </div>
              </div>

              <!-- Skills/Expertise -->
              <div class="member-skills">
                <div
                  v-for="skill in member.skills"
                  :key="skill.name"
                  class="skill-item"
                >
                  <span class="skill-name">{{ skill.name }}</span>
                  <div class="skill-bar">
                    <div
                      class="skill-progress"
                      :style="{ width: skill.level + '%' }"
                    ></div>
                  </div>
                </div>
              </div>

              <!-- Experience & Projects -->
              <div class="member-stats">
                <div class="stat-item">
                  <v-icon class="stat-icon">mdi-calendar</v-icon>
                  <span class="stat-text">{{ member.experience }} Years</span>
                </div>
                <div class="stat-item">
                  <v-icon class="stat-icon">mdi-briefcase</v-icon>
                  <span class="stat-text">{{ member.projects }} Projects</span>
                </div>
              </div>

              <!-- Bio -->
              <p class="member-bio">{{ member.bio }}</p>

              <!-- Social Links -->
              <div class="social-links">
                <a
                  v-for="social in member.social"
                  :key="social.platform"
                  :href="social.url"
                  class="social-link"
                  :class="`social-${social.platform}`"
                >
                  <v-icon>{{ social.icon }}</v-icon>
                </a>
              </div>

              <!-- Action Buttons -->
              <div class="member-actions">
                <v-btn
                  size="small"
                  variant="outlined"
                  class="action-btn view-profile"
                  :to="`/team/${member.id}`"
                >
                  <v-icon left size="small">mdi-eye</v-icon>
                  View Profile
                </v-btn>
                <v-btn
                  size="small"
                  class="action-btn contact-member"
                  :to="`/contact?expert=${member.id}`"
                >
                  <v-icon left size="small">mdi-message</v-icon>
                  Contact
                </v-btn>
              </div>
            </div>

            <!-- Hover Effects -->
            <div class="card-hover-effects">
              <div class="hover-gradient"></div>
              <div class="hover-border"></div>
            </div>
          </div>
        </div>
      </div>

      <!-- Call to Action -->
      <div class="team-cta animate-fade-in-up">
        <div class="cta-content">
          <h3 class="cta-title">Ready to Work with Our Experts?</h3>
          <p class="cta-description">
            Let's discuss your project and find the perfect team member for your needs.
          </p>
          <v-btn
            size="large"
            class="cta-button"
            to="/contact"
          >
            <v-icon left>mdi-send</v-icon>
            Get In Touch
            <v-icon right>mdi-arrow-right</v-icon>
          </v-btn>
        </div>
      </div>
    </v-container>
  </section>
</template>

<script>
export default {
  name: 'TeamSection',
  data() {
    return {
      teamMembers: [
        {
          id: 1,
          name: 'Daniel Matthew',
          position: 'Chief Technology Officer',
          roleIcon: 'mdi-code-braces',
          experience: 8,
          projects: 150,
          image: '/images/team/t-5-1.jpg',
          bio: 'Full-stack developer with expertise in modern web technologies and cloud architecture.',
          skills: [
            { name: 'React/Vue.js', level: 95 },
            { name: 'Node.js', level: 90 },
            { name: 'AWS', level: 85 },
            { name: 'Python', level: 80 }
          ],
          social: [
            { platform: 'linkedin', icon: 'mdi-linkedin', url: 'https://linkedin.com/in/daniel-matthew' },
            { platform: 'github', icon: 'mdi-github', url: 'https://github.com/danielmatthew' },
            { platform: 'twitter', icon: 'mdi-twitter', url: 'https://twitter.com/danielmatthew' }
          ]
        },
        {
          id: 2,
          name: 'Vivi Marian',
          position: 'Customer Success Manager',
          roleIcon: 'mdi-account-heart',
          experience: 6,
          projects: 200,
          image: '/images/team/t-5-2.jpg',
          bio: 'Dedicated to ensuring client satisfaction and building long-lasting partnerships.',
          skills: [
            { name: 'Client Relations', level: 98 },
            { name: 'Project Management', level: 92 },
            { name: 'Communication', level: 95 },
            { name: 'Problem Solving', level: 90 }
          ],
          social: [
            { platform: 'linkedin', icon: 'mdi-linkedin', url: 'https://linkedin.com/in/vivi-marian' },
            { platform: 'twitter', icon: 'mdi-twitter', url: 'https://twitter.com/vivimarian' },
            { platform: 'email', icon: 'mdi-email', url: 'mailto:vivi@company.com' }
          ]
        },
        {
          id: 3,
          name: 'Rodja Hartmann',
          position: 'Founder & CEO',
          roleIcon: 'mdi-crown',
          experience: 12,
          projects: 500,
          image: '/images/team/t-5-3.jpg',
          bio: 'Visionary leader with a passion for innovation and driving technological excellence.',
          skills: [
            { name: 'Leadership', level: 100 },
            { name: 'Strategy', level: 98 },
            { name: 'Business Development', level: 95 },
            { name: 'Innovation', level: 97 }
          ],
          social: [
            { platform: 'linkedin', icon: 'mdi-linkedin', url: 'https://linkedin.com/in/rodja-hartmann' },
            { platform: 'twitter', icon: 'mdi-twitter', url: 'https://twitter.com/rodjahartmann' },
            { platform: 'website', icon: 'mdi-web', url: 'https://rodjahartmann.com' }
          ]
        },
        {
          id: 4,
          name: 'Willam Deo',
          position: 'Senior Developer',
          roleIcon: 'mdi-code-tags',
          experience: 7,
          projects: 120,
          image: '/images/team/t-5-4.jpg',
          bio: 'Passionate about clean code, performance optimization, and user experience.',
          skills: [
            { name: 'JavaScript', level: 95 },
            { name: 'TypeScript', level: 90 },
            { name: 'React', level: 92 },
            { name: 'Database Design', level: 85 }
          ],
          social: [
            { platform: 'github', icon: 'mdi-github', url: 'https://github.com/willamdeo' },
            { platform: 'linkedin', icon: 'mdi-linkedin', url: 'https://linkedin.com/in/willam-deo' },
            { platform: 'stackoverflow', icon: 'mdi-stack-overflow', url: 'https://stackoverflow.com/users/willamdeo' }
          ]
        },
        {
          id: 5,
          name: 'Peter Parker',
          position: 'UX/UI Designer',
          roleIcon: 'mdi-palette',
          experience: 5,
          projects: 85,
          image: '/images/team/t-5-5.jpg',
          bio: 'Creative designer focused on user-centered design and beautiful interfaces.',
          skills: [
            { name: 'UI/UX Design', level: 98 },
            { name: 'Figma', level: 95 },
            { name: 'Prototyping', level: 90 },
            { name: 'Design Systems', level: 88 }
          ],
          social: [
            { platform: 'dribbble', icon: 'mdi-dribbble', url: 'https://dribbble.com/peterparker' },
            { platform: 'behance', icon: 'mdi-palette-swatch', url: 'https://behance.net/peterparker' },
            { platform: 'linkedin', icon: 'mdi-linkedin', url: 'https://linkedin.com/in/peter-parker-design' }
          ]
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
// Modern Team Section Styles
.team-section {
  position: relative;
  padding: 120px 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  overflow: hidden;

  // Animated Background Elements
  .team-bg-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    pointer-events: none;

    .bg-shape {
      position: absolute;
      border-radius: 50%;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%);
      animation: shape-float 20s ease-in-out infinite;

      &.shape-1 {
        width: 300px;
        height: 300px;
        top: -10%;
        right: -5%;
        animation-delay: 0s;
      }

      &.shape-2 {
        width: 200px;
        height: 200px;
        bottom: 20%;
        left: -5%;
        background: linear-gradient(135deg, rgba(79, 172, 254, 0.08) 0%, rgba(43, 233, 179, 0.04) 100%);
        animation-delay: -7s;
      }

      &.shape-3 {
        width: 150px;
        height: 150px;
        top: 50%;
        right: 20%;
        background: linear-gradient(135deg, rgba(255, 107, 107, 0.06) 0%, rgba(255, 177, 153, 0.03) 100%);
        animation-delay: -14s;
      }
    }

    .floating-dots {
      .dot {
        position: absolute;
        width: 6px;
        height: 6px;
        background: rgba(102, 126, 234, 0.4);
        border-radius: 50%;
        animation: dot-pulse 3s ease-in-out infinite;

        &.dot-1 { top: 20%; left: 15%; animation-delay: 0s; }
        &.dot-2 { top: 60%; right: 10%; animation-delay: 1s; }
        &.dot-3 { bottom: 30%; left: 70%; animation-delay: 2s; }
        &.dot-4 { bottom: 15%; right: 25%; animation-delay: 0.5s; }
      }
    }
  }
}

.team-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
}

// Section Header
.team-header {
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
      color: #667eea;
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
      background: linear-gradient(90deg, #667eea, #764ba2);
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
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      background-clip: text;
    }
  }

  .section-description {
    font-size: 1.2rem;
    color: #666;
    line-height: 1.7;
    max-width: 600px;
    margin: 0 auto 2rem;
  }

  .team-stats {
    display: flex;
    justify-content: center;
    align-items: center;
    gap: 2rem;
    flex-wrap: wrap;

    .stat-item {
      text-align: center;

      .stat-number {
        font-size: 2.5rem;
        font-weight: 900;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
        line-height: 1;
      }

      .stat-label {
        font-size: 0.9rem;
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
}

// Team Grid
.team-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
  gap: 2rem;
  margin-bottom: 4rem;
}

.team-member-wrapper {
  position: relative;
}

.team-member-card {
  position: relative;
  background: white;
  border-radius: 20px;
  overflow: hidden;
  box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);
  transition: all 0.4s cubic-bezier(0.4, 0, 0.2, 1);
  border: 1px solid rgba(255, 255, 255, 0.8);
  backdrop-filter: blur(20px);

  &:hover {
    transform: translateY(-10px) scale(1.02);
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.15);

    .card-glow {
      opacity: 1;
    }

    .image-overlay {
      opacity: 0.3;
    }

    .member-status {
      opacity: 1;
      transform: translateY(0);
    }
  }

  // Background Effects
  .card-bg-effects {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;

    .card-glow {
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
      transition: opacity 0.4s ease;
    }

    .card-particles {
      .particle {
        position: absolute;
        width: 4px;
        height: 4px;
        background: rgba(102, 126, 234, 0.4);
        border-radius: 50%;

        &.particle-1 { top: 20%; right: 20%; animation: particle-float 4s ease-in-out infinite; }
        &.particle-2 { top: 60%; right: 30%; animation: particle-float 6s ease-in-out infinite 1s; }
        &.particle-3 { bottom: 30%; right: 25%; animation: particle-float 5s ease-in-out infinite 2s; }
      }
    }
  }

  // Member Image
  .member-image-container {
    position: relative;
    height: 280px;
    overflow: hidden;

    .image-wrapper {
      width: 100%;
      height: 100%;
      position: relative;

      .member-image {
        width: 100%;
        height: 100%;
        object-fit: cover;
        transition: transform 0.4s ease;
      }

      .image-overlay {
        position: absolute;
        top: 0;
        left: 0;
        right: 0;
        bottom: 0;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.2) 0%, rgba(118, 75, 162, 0.1) 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      .member-status {
        position: absolute;
        top: 20px;
        right: 20px;
        display: flex;
        align-items: center;
        gap: 0.5rem;
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(10px);
        padding: 0.5rem 1rem;
        border-radius: 20px;
        opacity: 0;
        transform: translateY(-10px);
        transition: all 0.3s ease;

        .status-dot {
          width: 8px;
          height: 8px;
          background: #4caf50;
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(76, 175, 80, 0.5);
        }

        .status-text {
          font-size: 0.8rem;
          font-weight: 600;
          color: #1a1a1a;
        }
      }
    }
  }

  // Member Info
  .member-info {
    padding: 2rem;

    .member-header {
      margin-bottom: 1.5rem;

      .member-name {
        font-size: 1.5rem;
        font-weight: 700;
        color: #1a1a1a;
        margin-bottom: 0.5rem;
      }

      .member-role {
        display: flex;
        align-items: center;
        gap: 0.5rem;

        .role-icon {
          color: #667eea;
          font-size: 1.1rem;
        }

        .role-text {
          font-size: 0.95rem;
          font-weight: 600;
          color: #667eea;
        }
      }
    }

    // Skills Section
    .member-skills {
      margin-bottom: 1.5rem;

      .skill-item {
        margin-bottom: 1rem;

        .skill-name {
          display: block;
          font-size: 0.85rem;
          font-weight: 600;
          color: #666;
          margin-bottom: 0.5rem;
        }

        .skill-bar {
          width: 100%;
          height: 6px;
          background: rgba(102, 126, 234, 0.1);
          border-radius: 3px;
          overflow: hidden;

          .skill-progress {
            height: 100%;
            background: linear-gradient(90deg, #667eea 0%, #764ba2 100%);
            border-radius: 3px;
            transition: width 0.8s ease;
          }
        }
      }
    }

    // Stats Section
    .member-stats {
      display: flex;
      gap: 1.5rem;
      margin-bottom: 1.5rem;

      .stat-item {
        display: flex;
        align-items: center;
        gap: 0.5rem;

        .stat-icon {
          color: #667eea;
          font-size: 1rem;
        }

        .stat-text {
          font-size: 0.85rem;
          font-weight: 600;
          color: #666;
        }
      }
    }

    // Bio
    .member-bio {
      font-size: 0.9rem;
      line-height: 1.6;
      color: #666;
      margin-bottom: 1.5rem;
    }

    // Social Links
    .social-links {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 1.5rem;

      .social-link {
        display: flex;
        align-items: center;
        justify-content: center;
        width: 36px;
        height: 36px;
        border-radius: 50%;
        transition: all 0.3s ease;
        text-decoration: none;

        &.social-linkedin {
          background: linear-gradient(135deg, #0077b5 0%, #005885 100%);
          color: white;

          &:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(0, 119, 181, 0.3);
          }
        }

        &.social-github {
          background: linear-gradient(135deg, #333 0%, #24292e 100%);
          color: white;

          &:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(51, 51, 51, 0.3);
          }
        }

        &.social-twitter {
          background: linear-gradient(135deg, #1da1f2 0%, #0d95e8 100%);
          color: white;

          &:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(29, 161, 242, 0.3);
          }
        }

        &.social-dribbble {
          background: linear-gradient(135deg, #ea4c89 0%, #c32361 100%);
          color: white;

          &:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(234, 76, 137, 0.3);
          }
        }

        &.social-behance {
          background: linear-gradient(135deg, #1769ff 0%, #0051cc 100%);
          color: white;

          &:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(23, 105, 255, 0.3);
          }
        }

        &.social-email {
          background: linear-gradient(135deg, #ea4335 0%, #d33b2c 100%);
          color: white;

          &:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(234, 67, 53, 0.3);
          }
        }

        &.social-website {
          background: linear-gradient(135deg, #34a853 0%, #2d8f42 100%);
          color: white;

          &:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(52, 168, 83, 0.3);
          }
        }

        &.social-stackoverflow {
          background: linear-gradient(135deg, #f48024 0%, #d3690f 100%);
          color: white;

          &:hover {
            transform: scale(1.1);
            box-shadow: 0 5px 15px rgba(244, 128, 36, 0.3);
          }
        }
      }
    }

    // Action Buttons
    .member-actions {
      display: flex;
      gap: 0.75rem;

      .action-btn {
        flex: 1;
        border-radius: 8px;
        font-weight: 600;
        text-transform: none;

        &.view-profile {
          border-color: #667eea !important;
          color: #667eea !important;

          &:hover {
            background: rgba(102, 126, 234, 0.1) !important;
          }
        }

        &.contact-member {
          background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
          color: white !important;

          &:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3) !important;
          }
        }
      }
    }
  }

  // Hover Effects
  .card-hover-effects {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    pointer-events: none;

    .hover-gradient {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background: linear-gradient(135deg, rgba(102, 126, 234, 0.05) 0%, rgba(118, 75, 162, 0.03) 100%);
      opacity: 0;
      transition: opacity 0.3s ease;
    }

    .hover-border {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      border: 2px solid transparent;
      border-radius: 20px;
      background: linear-gradient(135deg, #667eea, #764ba2) border-box;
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

// Team CTA
.team-cta {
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
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      color: white;
      border-radius: 12px;
      padding: 1rem 2rem;
      font-weight: 600;
      text-transform: none;
      box-shadow: 0 10px 30px rgba(102, 126, 234, 0.3);
      transition: all 0.3s ease;
      display: flex;
      align-items: center;
      justify-content: center;
      line-height: 1;

      .v-icon {
        line-height: 1;
      }

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 15px 40px rgba(102, 126, 234, 0.4);
      }
    }
  }
}

// Animations
@keyframes shape-float {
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

@keyframes dot-pulse {
  0%, 100% {
    opacity: 0.4;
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
    transform: translateY(-10px) translateX(5px);
    opacity: 0.8;
  }
  50% {
    transform: translateY(-5px) translateX(-3px);
    opacity: 0.6;
  }
  75% {
    transform: translateY(-15px) translateX(2px);
    opacity: 0.9;
  }
}

// Responsive Design
@media (max-width: 1024px) {
  .team-grid {
    grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
    gap: 1.5rem;
  }

  .team-member-card {
    .member-image-container {
      height: 240px;
    }

    .member-info {
      padding: 1.5rem;
    }
  }
}

@media (max-width: 768px) {
  .team-section {
    padding: 80px 0;
  }

  .team-container {
    padding: 0 1rem;
  }

  .team-header {
    margin-bottom: 3rem;

    .section-title {
      font-size: clamp(2rem, 6vw, 3rem);
    }

    .section-description {
      font-size: 1.1rem;
    }

    .team-stats {
      gap: 1.5rem;

      .stat-item .stat-number {
        font-size: 2rem;
      }
    }
  }

  .team-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .team-member-card {
    .member-image-container {
      height: 220px;
    }

    .member-info {
      padding: 1.5rem;

      .member-skills {
        .skill-item {
          margin-bottom: 0.875rem;

          .skill-bar {
            height: 5px;
          }
        }
      }

      .member-stats {
        flex-direction: column;
        gap: 0.75rem;
      }

      .social-links {
        justify-content: center;
      }

      .member-actions {
        flex-direction: column;
        gap: 0.5rem;

        .action-btn {
          width: 100%;
        }
      }
    }
  }

  .team-cta {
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
  .team-section {
    padding: 60px 0;
  }

  .team-header {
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

    .team-stats {
      .stat-item .stat-number {
        font-size: 1.8rem;
      }

      .stat-divider {
        height: 30px;
      }
    }
  }

  .team-member-card {
    .member-info {
      padding: 1.25rem;

      .member-name {
        font-size: 1.25rem;
      }

      .social-links {
        gap: 0.5rem;

        .social-link {
          width: 32px;
          height: 32px;
        }
      }
    }
  }

  .team-cta {
    padding: 1.5rem 1rem;

    .cta-content {
      .cta-title {
        font-size: 1.25rem;
      }
    }
  }
}
</style>
