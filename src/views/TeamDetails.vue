<template>
  <div class="team-details-page">
    <!-- Page Header -->
    <section class="page-header">
      <v-parallax
        src="/images/breadcumb/breadcumb-bg.jpg"
        height="300"
        class="page-header-parallax"
      >
        <div class="page-header-overlay" />
        <v-container class="page-header-content">
          <h1 class="page-title">Team Details</h1>
          <v-breadcrumbs :items="breadcrumbs" class="page-breadcrumbs">
            <template v-slot:divider>
              <v-icon>mdi-chevron-right</v-icon>
            </template>
          </v-breadcrumbs>
        </v-container>
      </v-parallax>
    </section>

    <!-- Team Member Details -->
    <section class="team-member-section py-16">
      <v-container>
        <v-row class="align-center">
          <v-col cols="12" md="4" class="mb-8 mb-md-0">
            <v-card class="team-member-card" elevation="8">
              <v-img
                src="/images/team/t-5-1.jpg"
                height="400"
                cover
                class="team-member-image"
              />
              <div class="social-links">
                <v-btn icon="mdi-facebook" variant="text" />
                <v-btn icon="mdi-twitter" variant="text" />
                <v-btn icon="mdi-linkedin" variant="text" />
                <v-btn icon="mdi-instagram" variant="text" />
              </div>
            </v-card>
          </v-col>

          <v-col cols="12" md="8">
            <div class="team-member-info">
              <h1 class="member-name mb-2">Daniel Matthew</h1>
              <p class="member-position mb-4">Chief Expert</p>

              <p class="member-bio mb-6">
                Daniel is our lead technology strategist with over 15 years of experience in software development and digital transformation. He specializes in creating innovative solutions that drive business growth and improve operational efficiency.
              </p>

              <v-row class="member-stats mb-6">
                <v-col cols="6" md="3">
                  <div class="stat-item">
                    <div class="stat-number">15+</div>
                    <div class="stat-label">Years Experience</div>
                  </div>
                </v-col>
                <v-col cols="6" md="3">
                  <div class="stat-item">
                    <div class="stat-number">50+</div>
                    <div class="stat-label">Projects Done</div>
                  </div>
                </v-col>
                <v-col cols="6" md="3">
                  <div class="stat-item">
                    <div class="stat-number">100%</div>
                    <div class="stat-label">Client Satisfaction</div>
                  </div>
                </v-col>
                <v-col cols="6" md="3">
                  <div class="stat-item">
                    <div class="stat-number">24/7</div>
                    <div class="stat-label">Support</div>
                  </div>
                </v-col>
              </v-row>

              <div class="member-skills">
                <h3 class="skills-title mb-4">Expertise</h3>
                <v-row>
                  <v-col cols="12" md="6">
                    <v-list density="compact">
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>Software Architecture</v-list-item-title>
                      </v-list-item>
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>Cloud Solutions</v-list-item-title>
                      </v-list-item>
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>Digital Strategy</v-list-item-title>
                      </v-list-item>
                    </v-list>
                  </v-col>
                  <v-col cols="12" md="6">
                    <v-list density="compact">
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>Team Leadership</v-list-item-title>
                      </v-list-item>
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>Project Management</v-list-item-title>
                      </v-list-item>
                      <v-list-item>
                        <v-list-item-icon>
                          <v-icon color="primary">mdi-check-circle</v-icon>
                        </v-list-item-icon>
                        <v-list-item-title>Client Relations</v-list-item-title>
                      </v-list-item>
                    </v-list>
                  </v-col>
                </v-row>
              </div>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Other Team Members -->
    <section class="other-team-section py-16 bg-grey-lighten-5">
      <v-container>
        <v-row class="justify-center text-center mb-12">
          <v-col cols="12" md="8">
            <h2 class="section-title">Meet Our Team</h2>
            <p class="section-description">
              Our talented team of professionals is dedicated to delivering exceptional results.
            </p>
          </v-col>
        </v-row>

        <v-row>
          <v-col
            v-for="member in teamMembers"
            :key="member.id"
            cols="12"
            md="6"
            lg="3"
            class="mb-6"
          >
            <v-card class="team-member-card h-100" elevation="4" hover>
              <v-img
                :src="member.image"
                height="250"
                cover
                class="team-member-image"
              />
              <v-card-text class="text-center pa-4">
                <h3 class="member-name mb-1">{{ member.name }}</h3>
                <p class="member-position mb-3">{{ member.position }}</p>
                <div class="social-links-small">
                  <v-btn icon="mdi-facebook" variant="text" size="small" />
                  <v-btn icon="mdi-twitter" variant="text" size="small" />
                  <v-btn icon="mdi-linkedin" variant="text" size="small" />
                </div>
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
  name: 'TeamDetails',
  data() {
    return {
      breadcrumbs: [
        { title: 'Home', to: '/' },
        { title: 'About', to: '/about' },
        { title: 'Team Details' }
      ],
      teamMembers: [
        {
          id: 1,
          name: 'Vivi Marian',
          position: 'Customer Success Manager',
          image: '/images/team/t-5-2.jpg'
        },
        {
          id: 2,
          name: 'Rodja Hartmann',
          position: 'Founder & CEO',
          image: '/images/team/t-5-3.jpg'
        },
        {
          id: 3,
          name: 'Willam Deo',
          position: 'Developer',
          image: '/images/team/t-5-4.jpg'
        },
        {
          id: 4,
          name: 'Peter Parker',
          position: 'Design Expert',
          image: '/images/team/t-5-5.jpg'
        }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.team-details-page {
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

  .team-member-section {
    .team-member-card {
      position: relative;
      border-radius: 16px;
      overflow: hidden;

      .team-member-image {
        border-radius: 16px;
      }

      .social-links {
        position: absolute;
        bottom: 20px;
        left: 50%;
        transform: translateX(-50%);
        background: rgba(255, 255, 255, 0.9);
        border-radius: 25px;
        padding: 0.5rem;

        .v-btn {
          color: #0E5AF2 !important;
        }
      }
    }

    .team-member-info {
      .member-name {
        font-size: 2.5rem;
        font-weight: 700;
        color: #333;
      }

      .member-position {
        font-size: 1.1rem;
        color: #0E5AF2;
        font-weight: 600;
      }

      .member-bio {
        font-size: 1.1rem;
        line-height: 1.6;
        color: #666;
      }

      .member-stats {
        .stat-item {
          text-align: center;

          .stat-number {
            font-size: 2rem;
            font-weight: 700;
            color: #0E5AF2;
            margin-bottom: 0.25rem;
          }

          .stat-label {
            font-size: 0.875rem;
            color: #666;
            font-weight: 500;
          }
        }
      }

      .skills-title {
        font-size: 1.5rem;
        font-weight: 600;
        color: #333;
      }
    }
  }

  .other-team-section {
    .section-title {
      font-size: 2.5rem;
      font-weight: 700;
      margin-bottom: 1rem;
    }

    .section-description {
      font-size: 1.1rem;
      color: #666;
    }

    .team-member-card {
      border-radius: 12px;
      overflow: hidden;
      transition: transform 0.3s ease;

      &:hover {
        transform: translateY(-8px);
      }

      .member-name {
        font-size: 1.1rem;
        font-weight: 600;
      }

      .member-position {
        font-size: 0.9rem;
        color: #0E5AF2;
      }

      .social-links-small {
        .v-btn {
          color: #0E5AF2 !important;
        }
      }
    }
  }
}
</style>
