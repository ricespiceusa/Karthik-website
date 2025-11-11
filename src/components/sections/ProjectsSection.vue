<template>
  <section class="projects-section">
    <!-- Animated Background Elements -->
    <div class="projects-bg-elements">
      <div class="bg-grid"></div>
      <div class="floating-elements">
        <div class="element-1"></div>
        <div class="element-2"></div>
        <div class="element-3"></div>
      </div>
    </div>

    <v-container class="projects-container">
      <!-- Section Header -->
      <div class="projects-header animate-fade-in-up">
        <div class="header-badge animate-slide-in-left">
          <div class="badge-icon">
            <v-icon>mdi-briefcase</v-icon>
          </div>
          <span class="badge-text">Our Portfolio</span>
          <div class="badge-decoration"></div>
        </div>

        <h2 class="section-title animate-fade-in-up">
          <span class="title-primary">Showcasing Our</span>
          <span class="title-gradient">Success Stories</span>
        </h2>

        <p class="section-description animate-fade-in-up">
          Explore our portfolio of innovative solutions that have transformed businesses and delivered exceptional results.
        </p>

        <!-- Project Stats -->
        <div class="projects-stats animate-fade-in-up">
          <div class="stat-item">
            <div class="stat-number">{{ projects.length }}+</div>
            <div class="stat-label">Projects Completed</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="stat-number">98%</div>
            <div class="stat-label">Client Satisfaction</div>
          </div>
          <div class="stat-divider"></div>
          <div class="stat-item">
            <div class="stat-number">24/7</div>
            <div class="stat-label">Ongoing Support</div>
          </div>
        </div>
      </div>

      <!-- Advanced Filter System -->
      <div class="filter-system animate-fade-in-up">
        <div class="filter-header">
          <h3 class="filter-title">Filter by Category</h3>
          <div class="active-filter">
            <span class="filter-label">Active:</span>
            <span class="filter-value">{{ activeFilterLabel }}</span>
            <span class="project-count">({{ filteredProjects.length }})</span>
          </div>
        </div>

        <div class="filter-buttons">
          <button
            v-for="filter in filters"
            :key="filter.id"
            :class="['filter-btn', { active: selectedCategory === filter.id }]"
            @click="selectedCategory = filter.id"
          >
            <div class="filter-icon">
              <v-icon>{{ filter.icon }}</v-icon>
            </div>
            <span class="filter-text">{{ filter.label }}</span>
            <span class="filter-count">{{ getFilterCount(filter.id) }}</span>
          </button>
        </div>
      </div>

      <!-- Projects Showcase -->
      <div class="projects-showcase">
        <!-- Loading State -->
        <div v-if="isLoading" class="loading-state">
          <div class="loading-card" v-for="i in 6" :key="i">
            <div class="loading-image"></div>
            <div class="loading-content">
              <div class="loading-line"></div>
              <div class="loading-line short"></div>
            </div>
          </div>
        </div>

        <!-- Projects Grid -->
        <div v-else class="projects-grid">
          <div
            v-for="(project, index) in paginatedProjects"
            :key="project.id"
            class="project-wrapper"
            v-scroll-animate="{ delay: index * 150 }"
          >
            <div class="project-card">
              <!-- Card Background Effects -->
              <div class="card-bg-effects">
                <div class="card-glow"></div>
                <div class="card-particles">
                  <div class="particle" v-for="i in 3" :key="i"></div>
                </div>
              </div>

              <!-- Project Image -->
              <div class="project-image-container">
                <div class="image-wrapper">
                  <img
                    :src="project.image"
                    :alt="project.title"
                    class="project-image"
                  />
                  <div class="image-overlay"></div>

                  <!-- Project Status -->
                  <div class="project-status">
                    <div class="status-badge" :class="project.status">
                      {{ project.statusLabel }}
                    </div>
                  </div>

                  <!-- Quick Actions -->
                  <div class="quick-actions">
                    <button class="action-btn" @click="previewProject(project)">
                      <v-icon>mdi-eye</v-icon>
                    </button>
                    <button class="action-btn" @click="likeProject(project)">
                      <v-icon>{{ project.liked ? 'mdi-heart' : 'mdi-heart-outline' }}</v-icon>
                    </button>
                  </div>
                </div>

                <!-- Tech Stack -->
                <div class="tech-stack">
                  <div
                    v-for="tech in project.technologies"
                    :key="tech"
                    class="tech-item"
                  >
                    <span class="tech-name">{{ tech }}</span>
                  </div>
                </div>
              </div>

              <!-- Project Info -->
              <div class="project-info">
                <div class="project-header">
                  <div class="project-category">
                    <v-icon class="category-icon">{{ project.categoryIcon }}</v-icon>
                    <span class="category-text">{{ project.category }}</span>
                  </div>
                  <div class="project-date">{{ project.date }}</div>
                </div>

                <h3 class="project-title">{{ project.title }}</h3>
                <p class="project-description">{{ project.description }}</p>

                <!-- Project Metrics -->
                <div class="project-metrics">
                  <div class="metric-item">
                    <v-icon class="metric-icon">mdi-account-group</v-icon>
                    <span class="metric-value">{{ project.teamSize }}</span>
                    <span class="metric-label">Team</span>
                  </div>
                  <div class="metric-item">
                    <v-icon class="metric-icon">mdi-clock-outline</v-icon>
                    <span class="metric-value">{{ project.duration }}</span>
                    <span class="metric-label">Duration</span>
                  </div>
                  <div class="metric-item">
                    <v-icon class="metric-icon">mdi-trending-up</v-icon>
                    <span class="metric-value">{{ project.impact }}</span>
                    <span class="metric-label">Impact</span>
                  </div>
                </div>

                <!-- Project Tags -->
                <div class="project-tags">
                  <span
                    v-for="tag in project.tags"
                    :key="tag"
                    class="tag"
                  >
                    #{{ tag }}
                  </span>
                </div>

                <!-- Action Buttons -->
                <div class="project-actions">
                  <v-btn
                    size="small"
                    variant="outlined"
                    class="action-btn view-details"
                    :to="`/projects/${project.id}`"
                  >
                    <v-icon left size="small">mdi-eye</v-icon>
                    View Details
                  </v-btn>
                  <v-btn
                    size="small"
                    class="action-btn view-live"
                    :href="project.liveUrl"
                    target="_blank"
                    v-if="project.liveUrl"
                  >
                    <v-icon left size="small">mdi-open-in-new</v-icon>
                    Live Demo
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

        <!-- Load More Button -->
        <div v-if="hasMoreProjects" class="load-more-container animate-fade-in-up">
          <v-btn
            size="large"
            variant="outlined"
            class="load-more-btn"
            @click="loadMoreProjects"
            :loading="loadingMore"
          >
            <v-icon left>mdi-refresh</v-icon>
            Load More Projects
            <v-icon right>mdi-chevron-down</v-icon>
          </v-btn>
        </div>
      </div>
    </v-container>

    <!-- Project Preview Modal -->
    <v-dialog v-model="previewModal" max-width="1200px" class="project-modal">
      <div v-if="selectedProject" class="modal-content">
        <div class="modal-header">
          <div class="modal-close" @click="previewModal = false">
            <v-icon>mdi-close</v-icon>
          </div>
        </div>
        <div class="modal-body">
          <div class="modal-image">
            <img :src="selectedProject.image" :alt="selectedProject.title" />
          </div>
          <div class="modal-info">
            <h3 class="modal-title">{{ selectedProject.title }}</h3>
            <p class="modal-description">{{ selectedProject.fullDescription }}</p>
            <div class="modal-details">
              <div class="detail-item">
                <strong>Client:</strong> {{ selectedProject.client }}
              </div>
              <div class="detail-item">
                <strong>Duration:</strong> {{ selectedProject.duration }}
              </div>
              <div class="detail-item">
                <strong>Team Size:</strong> {{ selectedProject.teamSize }}
              </div>
            </div>
          </div>
        </div>
      </div>
    </v-dialog>
  </section>
</template>

<script>
export default {
  name: 'ProjectsSection',
  data() {
    return {
      selectedCategory: 'all',
      isLoading: false,
      loadingMore: false,
      previewModal: false,
      selectedProject: null,
      currentPage: 1,
      itemsPerPage: 6,
      filters: [
        { id: 'all', label: 'All Projects', icon: 'mdi-view-grid' },
        { id: 'business', label: 'Business', icon: 'mdi-briefcase' },
        { id: 'solution', label: 'Solutions', icon: 'mdi-lightbulb' },
        { id: 'marketing', label: 'Marketing', icon: 'mdi-bullhorn' },
        { id: 'software', label: 'Software', icon: 'mdi-code-tags' },
        { id: 'development', label: 'Development', icon: 'mdi-hammer-wrench' }
      ],
      projects: [
        {
          id: 1,
          title: 'E-Commerce Revolution',
          category: 'Web Development',
          categoryIcon: 'mdi-shopping',
          description: 'Complete e-commerce platform transformation with advanced features and seamless user experience.',
          fullDescription: 'A comprehensive e-commerce solution that increased sales by 150% through modern design, advanced analytics, and seamless checkout process.',
          image: '/images/gallery/gal-tb7-1.jpg',
          date: '2024',
          status: 'completed',
          statusLabel: 'Completed',
          client: 'TechCorp Inc.',
          duration: '4 months',
          teamSize: '8 members',
          impact: '+150% Sales',
          technologies: ['React', 'Node.js', 'MongoDB', 'Stripe'],
          tags: ['business', 'development', 'software'],
          liveUrl: 'https://example.com/project1',
          liked: false
        },
        {
          id: 2,
          title: 'Mobile Banking App',
          category: 'Mobile Development',
          categoryIcon: 'mdi-cellphone-cog',
          description: 'Secure and user-friendly mobile banking application with biometric authentication.',
          fullDescription: 'A cutting-edge mobile banking app featuring biometric login, real-time transactions, and advanced security measures.',
          image: '/images/gallery/gal-tb7-2.jpg',
          date: '2024',
          status: 'completed',
          statusLabel: 'Completed',
          client: 'SecureBank',
          duration: '6 months',
          teamSize: '12 members',
          impact: '1M+ Users',
          technologies: ['React Native', 'Firebase', 'Node.js', 'PostgreSQL'],
          tags: ['business', 'solution', 'software'],
          liveUrl: null,
          liked: true
        },
        {
          id: 3,
          title: 'Digital Marketing Platform',
          category: 'Marketing Technology',
          categoryIcon: 'mdi-bullhorn',
          description: 'AI-powered marketing automation platform with advanced analytics and campaign management.',
          fullDescription: 'An intelligent marketing platform that automates campaigns, provides deep insights, and maximizes ROI through AI-driven optimization.',
          image: '/images/gallery/gal-tb7-3.jpg',
          date: '2024',
          status: 'in-progress',
          statusLabel: 'In Progress',
          client: 'MarketPro Agency',
          duration: '3 months',
          teamSize: '6 members',
          impact: '+300% ROI',
          technologies: ['Vue.js', 'Python', 'TensorFlow', 'AWS'],
          tags: ['marketing', 'development', 'solution'],
          liveUrl: 'https://marketpro.ai',
          liked: false
        },
        {
          id: 4,
          title: 'Healthcare Management System',
          category: 'Enterprise Software',
          categoryIcon: 'mdi-hospital',
          description: 'Comprehensive healthcare management system with patient records and appointment scheduling.',
          fullDescription: 'A complete digital transformation for healthcare facilities, featuring patient management, appointment scheduling, and medical record digitization.',
          image: '/images/gallery/gal-tb7-6.jpg',
          date: '2024',
          status: 'completed',
          statusLabel: 'Completed',
          client: 'MedCare Hospital',
          duration: '8 months',
          teamSize: '15 members',
          impact: '50% Efficiency',
          technologies: ['Angular', 'Java', 'MySQL', 'Docker'],
          tags: ['business', 'development', 'software'],
          liveUrl: null,
          liked: true
        },
        {
          id: 5,
          title: 'Cloud Infrastructure Migration',
          category: 'Cloud Solutions',
          categoryIcon: 'mdi-cloud-upload',
          description: 'Large-scale cloud migration project with zero downtime and enhanced performance.',
          fullDescription: 'Successfully migrated legacy systems to cloud infrastructure, achieving 99.9% uptime and 40% cost reduction.',
          image: '/images/gallery/gal-tb7-4.jpg',
          date: '2023',
          status: 'completed',
          statusLabel: 'Completed',
          client: 'GlobalTech Corp',
          duration: '5 months',
          teamSize: '10 members',
          impact: '40% Cost Savings',
          technologies: ['AWS', 'Terraform', 'Kubernetes', 'Python'],
          tags: ['solution', 'software', 'business'],
          liveUrl: null,
          liked: false
        },
        {
          id: 6,
          title: 'Brand Identity Redesign',
          category: 'UI/UX Design',
          categoryIcon: 'mdi-palette',
          description: 'Complete brand identity overhaul with modern design system and user experience optimization.',
          fullDescription: 'Comprehensive brand redesign including logo, website, mobile app, and marketing materials with a focus on user experience and brand consistency.',
          image: '/images/gallery/gal-tb7-5.jpg',
          date: '2023',
          status: 'completed',
          statusLabel: 'Completed',
          client: 'Creative Studios',
          duration: '3 months',
          teamSize: '5 members',
          impact: '85% Engagement',
          technologies: ['Figma', 'Adobe Creative Suite', 'React', 'SCSS'],
          tags: ['business', 'software', 'marketing'],
          liveUrl: 'https://creativestudios.design',
          liked: true
        },
        {
          id: 7,
          title: 'AI-Powered Analytics Dashboard',
          category: 'Data Analytics',
          categoryIcon: 'mdi-chart-line',
          description: 'Advanced analytics platform with AI-driven insights and predictive modeling.',
          fullDescription: 'A sophisticated analytics dashboard that uses machine learning to provide actionable business insights and predictive analytics.',
          image: '/images/gallery/gal-tb7-1.jpg',
          date: '2024',
          status: 'in-progress',
          statusLabel: 'In Progress',
          client: 'DataDriven Inc.',
          duration: '4 months',
          teamSize: '7 members',
          impact: 'Real-time Insights',
          technologies: ['Python', 'TensorFlow', 'React', 'D3.js'],
          tags: ['business', 'solution', 'software'],
          liveUrl: 'https://datadriven.ai',
          liked: false
        },
        {
          id: 8,
          title: 'IoT Smart Home System',
          category: 'IoT Solutions',
          categoryIcon: 'mdi-home-automation',
          description: 'Connected smart home ecosystem with voice control and energy optimization.',
          fullDescription: 'Comprehensive IoT solution for smart homes featuring voice control, energy monitoring, security systems, and automated routines.',
          image: '/images/gallery/gal-tb7-2.jpg',
          date: '2024',
          status: 'completed',
          statusLabel: 'Completed',
          client: 'SmartLiving Co.',
          duration: '6 months',
          teamSize: '9 members',
          impact: '30% Energy Savings',
          technologies: ['Arduino', 'Node.js', 'MQTT', 'React Native'],
          tags: ['business', 'solution', 'development'],
          liveUrl: null,
          liked: true
        }
      ]
    }
  },
  computed: {
    filteredProjects() {
      if (this.selectedCategory === 'all') {
        return this.projects
      }
      return this.projects.filter(project => project.tags.includes(this.selectedCategory))
    },
    paginatedProjects() {
      const start = 0
      const end = this.currentPage * this.itemsPerPage
      return this.filteredProjects.slice(start, end)
    },
    hasMoreProjects() {
      return this.paginatedProjects.length < this.filteredProjects.length
    },
    activeFilterLabel() {
      const filter = this.filters.find(f => f.id === this.selectedCategory)
      return filter ? filter.label : 'All'
    }
  },
  methods: {
    getFilterCount(filterId) {
      if (filterId === 'all') {
        return this.projects.length
      }
      return this.projects.filter(project => project.tags.includes(filterId)).length
    },
    previewProject(project) {
      this.selectedProject = project
      this.previewModal = true
    },
    likeProject(project) {
      project.liked = !project.liked
      // Here you could save to localStorage or send to API
    },
    async loadMoreProjects() {
      if (this.loadingMore) return

      this.loadingMore = true

      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000))

      this.currentPage++
      this.loadingMore = false
    }
  },
  watch: {
    selectedCategory() {
      this.currentPage = 1 // Reset pagination when filter changes
    }
  }
}
</script>

<style lang="scss" scoped>
// Modern Projects Section Styles
.projects-section {
  position: relative;
  padding: 120px 0;
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);
  overflow: hidden;

  // Animated Background Elements
  .projects-bg-elements {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;
    overflow: hidden;
    pointer-events: none;

    .bg-grid {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      background-image:
        radial-gradient(circle at 1px 1px, rgba(102, 126, 234, 0.15) 1px, transparent 0);
      background-size: 40px 40px;
      animation: grid-shift 30s linear infinite;
    }

    .floating-elements {
      .element-1 {
        position: absolute;
        top: 20%;
        left: -5%;
        width: 200px;
        height: 200px;
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%);
        border-radius: 50%;
        animation: float-element 25s ease-in-out infinite;
      }

      .element-2 {
        position: absolute;
        bottom: 30%;
        right: -10%;
        width: 150px;
        height: 150px;
        background: linear-gradient(135deg, rgba(79, 172, 254, 0.08) 0%, rgba(43, 233, 179, 0.04) 100%);
        border-radius: 50%;
        animation: float-element-reverse 20s ease-in-out infinite;
      }

      .element-3 {
        position: absolute;
        top: 60%;
        left: 80%;
        width: 100px;
        height: 100px;
        background: linear-gradient(135deg, rgba(255, 107, 107, 0.06) 0%, rgba(255, 177, 153, 0.03) 100%);
        border-radius: 50%;
        animation: float-element 30s ease-in-out infinite;
      }
    }
  }
}

.projects-container {
  max-width: 1400px;
  margin: 0 auto;
  padding: 0 2rem;
  position: relative;
  z-index: 2;
}

// Section Header
.projects-header {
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
    max-width: 700px;
    margin: 0 auto 2rem;
  }

  .projects-stats {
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

// Advanced Filter System
.filter-system {
  margin-bottom: 3rem;

  .filter-header {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin-bottom: 2rem;
    flex-wrap: wrap;
    gap: 1rem;

    .filter-title {
      font-size: 1.25rem;
      font-weight: 700;
      color: #1a1a1a;
    }

    .active-filter {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.5rem 1rem;
      background: rgba(102, 126, 234, 0.1);
      border-radius: 20px;

      .filter-label {
        font-size: 0.85rem;
        color: #666;
        font-weight: 500;
      }

      .filter-value {
        font-size: 0.9rem;
        font-weight: 600;
        color: #667eea;
      }

      .project-count {
        font-size: 0.8rem;
        color: #666;
        background: rgba(255, 255, 255, 0.8);
        padding: 0.125rem 0.375rem;
        border-radius: 10px;
      }
    }
  }

  .filter-buttons {
    display: flex;
    gap: 0.75rem;
    flex-wrap: wrap;
    justify-content: center;

    .filter-btn {
      display: flex;
      align-items: center;
      gap: 0.5rem;
      padding: 0.75rem 1.25rem;
      background: white;
      border: 2px solid rgba(102, 126, 234, 0.2);
      border-radius: 25px;
      cursor: pointer;
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);

      &:hover {
        transform: translateY(-2px);
        box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
        border-color: #667eea;
      }

      &.active {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border-color: #667eea;
        box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);

        .filter-icon {
          color: white;
        }

        .filter-count {
          background: rgba(255, 255, 255, 0.2);
          color: white;
        }
      }

      .filter-icon {
        color: #667eea;
        font-size: 1.1rem;
        flex-shrink: 0;
      }

      .filter-text {
        font-weight: 600;
        font-size: 0.9rem;
        color: #1a1a1a;
      }

      .filter-count {
        font-size: 0.75rem;
        background: rgba(102, 126, 234, 0.1);
        color: #667eea;
        padding: 0.125rem 0.375rem;
        border-radius: 8px;
        font-weight: 600;
        min-width: 20px;
        text-align: center;
      }
    }
  }
}

// Projects Showcase
.projects-showcase {
  .loading-state {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;

    .loading-card {
      background: white;
      border-radius: 20px;
      overflow: hidden;
      box-shadow: 0 10px 40px rgba(0, 0, 0, 0.1);

      .loading-image {
        height: 280px;
        background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
        background-size: 200% 100%;
        animation: loading-shimmer 1.5s infinite;
      }

      .loading-content {
        padding: 2rem;

        .loading-line {
          height: 16px;
          background: linear-gradient(90deg, #f0f0f0 25%, #e0e0e0 50%, #f0f0f0 75%);
          background-size: 200% 100%;
          animation: loading-shimmer 1.5s infinite;
          border-radius: 8px;
          margin-bottom: 1rem;

          &.short {
            width: 60%;
            height: 12px;
          }
        }
      }
    }
  }

  .projects-grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(320px, 1fr));
    gap: 2rem;
  }
}

.project-wrapper {
  position: relative;
}

.project-card {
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
      opacity: 0.2;
    }

    .quick-actions {
      opacity: 1;
      transform: translateY(0);
    }

    .tech-stack {
      opacity: 1;
      transform: translateY(0);
    }
  }

  // Card Background Effects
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

        &:nth-child(1) { top: 20%; right: 20%; animation: particle-float 4s ease-in-out infinite; }
        &:nth-child(2) { top: 60%; right: 30%; animation: particle-float 6s ease-in-out infinite 1s; }
        &:nth-child(3) { bottom: 30%; right: 25%; animation: particle-float 5s ease-in-out infinite 2s; }
      }
    }
  }

  // Project Image Container
  .project-image-container {
    position: relative;
    height: 280px;
    overflow: hidden;

    .image-wrapper {
      width: 100%;
      height: 100%;
      position: relative;

      .project-image {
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
        background: linear-gradient(135deg, rgba(102, 126, 234, 0.1) 0%, rgba(118, 75, 162, 0.05) 100%);
        opacity: 0;
        transition: opacity 0.3s ease;
      }

      // Project Status Badge
      .project-status {
        position: absolute;
        top: 20px;
        left: 20px;

        .status-badge {
          padding: 0.375rem 0.875rem;
          border-radius: 20px;
          font-size: 0.75rem;
          font-weight: 700;
          text-transform: uppercase;
          letter-spacing: 0.5px;

          &.completed {
            background: linear-gradient(135deg, #4caf50 0%, #45a049 100%);
            color: white;
            box-shadow: 0 4px 15px rgba(76, 175, 80, 0.3);
          }

          &.in-progress {
            background: linear-gradient(135deg, #ff9800 0%, #f57c00 100%);
            color: white;
            box-shadow: 0 4px 15px rgba(255, 152, 0, 0.3);
          }
        }
      }

      // Quick Actions
      .quick-actions {
        position: absolute;
        top: 20px;
        right: 20px;
        display: flex;
        flex-direction: column;
        gap: 0.5rem;
        opacity: 0;
        transform: translateY(-10px);
        transition: all 0.3s ease;

        .action-btn {
          width: 40px;
          height: 40px;
          background: rgba(255, 255, 255, 0.9);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(255, 255, 255, 0.3);
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          cursor: pointer;
          transition: all 0.3s ease;
          color: #666;

          &:hover {
            transform: scale(1.1);
            background: white;
            color: #667eea;
            box-shadow: 0 4px 15px rgba(0, 0, 0, 0.1);
          }
        }
      }
    }

    // Tech Stack
    .tech-stack {
      position: absolute;
      bottom: 20px;
      left: 20px;
      right: 20px;
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      opacity: 0;
      transform: translateY(10px);
      transition: all 0.3s ease;

      .tech-item {
        background: rgba(255, 255, 255, 0.9);
        backdrop-filter: blur(10px);
        padding: 0.25rem 0.625rem;
        border-radius: 12px;
        border: 1px solid rgba(255, 255, 255, 0.3);

        .tech-name {
          font-size: 0.75rem;
          font-weight: 600;
          color: #1a1a1a;
        }
      }
    }
  }

  // Project Info
  .project-info {
    padding: 2rem;

    .project-header {
      display: flex;
      justify-content: space-between;
      align-items: flex-start;
      margin-bottom: 1rem;

      .project-category {
        display: flex;
        align-items: center;
        gap: 0.5rem;

        .category-icon {
          color: #667eea;
          font-size: 1.1rem;
        }

        .category-text {
          font-size: 0.9rem;
          font-weight: 600;
          color: #667eea;
          text-transform: uppercase;
          letter-spacing: 0.5px;
        }
      }

      .project-date {
        font-size: 0.8rem;
        color: #666;
        font-weight: 500;
      }
    }

    .project-title {
      font-size: 1.4rem;
      font-weight: 700;
      color: #1a1a1a;
      margin-bottom: 1rem;
      line-height: 1.3;
    }

    .project-description {
      font-size: 0.9rem;
      color: #666;
      line-height: 1.6;
      margin-bottom: 1.5rem;
    }

    // Project Metrics
    .project-metrics {
      display: flex;
      gap: 0.75rem;
      margin-bottom: 1.5rem;
      flex-wrap: wrap;
      align-items: center;

      .metric-item {
        display: flex;
        align-items: center;
        gap: 0.35rem;
        flex-shrink: 0;
        min-width: 0;
        background: rgba(102, 126, 234, 0.05);
        padding: 0.4rem 0.7rem;
        border-radius: 20px;
        border: 1px solid rgba(102, 126, 234, 0.1);
        transition: all 0.3s ease;

        &:hover {
          background: rgba(102, 126, 234, 0.1);
          border-color: rgba(102, 126, 234, 0.2);
          transform: translateY(-1px);
        }

        .metric-icon {
          color: #667eea;
          font-size: 0.95rem;
          flex-shrink: 0;
        }

        .metric-value {
          font-size: 0.8rem;
          font-weight: 700;
          color: #1a1a1a;
          white-space: nowrap;
        }

        .metric-label {
          font-size: 0.7rem;
          color: #666;
          font-weight: 500;
          white-space: nowrap;
        }

        &:last-child {
          .metric-value {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
            background-clip: text;
            font-weight: 800;
          }
        }
      }
    }

    // Project Tags
    .project-tags {
      display: flex;
      gap: 0.5rem;
      flex-wrap: wrap;
      margin-bottom: 1.5rem;

      .tag {
        font-size: 0.75rem;
        color: #667eea;
        background: rgba(102, 126, 234, 0.1);
        padding: 0.25rem 0.625rem;
        border-radius: 12px;
        font-weight: 500;
      }
    }

    // Action Buttons
    .project-actions {
      display: flex;
      gap: 0.75rem;

      .action-btn {
        flex: 1;
        border-radius: 8px;
        font-weight: 600;
        text-transform: none;

        &.view-details {
          border-color: #667eea !important;
          color: #667eea !important;

          &:hover {
            background: rgba(102, 126, 234, 0.1) !important;
          }
        }

        &.view-live {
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
}

// Load More
.load-more-container {
  display: flex;
  justify-content: center;
  margin-top: 3rem;

  .load-more-btn {
    background: white;
    border: 2px solid rgba(102, 126, 234, 0.2);
    color: #667eea;
    border-radius: 12px;
    font-weight: 600;
    text-transform: none;
    box-shadow: 0 4px 15px rgba(0, 0, 0, 0.05);

    &:hover {
      background: rgba(102, 126, 234, 0.05);
      border-color: #667eea;
      transform: translateY(-2px);
      box-shadow: 0 8px 25px rgba(0, 0, 0, 0.1);
    }
  }
}

// Project Modal
.project-modal {
  .modal-content {
    background: white;
    border-radius: 20px;
    overflow: hidden;
    box-shadow: 0 25px 60px rgba(0, 0, 0, 0.2);

    .modal-header {
      padding: 1.5rem 2rem;
      border-bottom: 1px solid #e0e0e0;
      display: flex;
      justify-content: flex-end;

      .modal-close {
        cursor: pointer;
        padding: 0.5rem;
        border-radius: 50%;
        transition: background 0.3s ease;

        &:hover {
          background: rgba(0, 0, 0, 0.1);
        }
      }
    }

    .modal-body {
      display: grid;
      grid-template-columns: 1fr 1fr;
      gap: 2rem;
      padding: 2rem;

      .modal-image {
        img {
          width: 100%;
          border-radius: 12px;
        }
      }

      .modal-info {
        .modal-title {
          font-size: 2rem;
          font-weight: 700;
          color: #1a1a1a;
          margin-bottom: 1rem;
        }

        .modal-description {
          font-size: 1rem;
          color: #666;
          line-height: 1.6;
          margin-bottom: 2rem;
        }

        .modal-details {
          display: grid;
          gap: 1rem;

          .detail-item {
            display: flex;
            gap: 1rem;

            strong {
              color: #1a1a1a;
              min-width: 80px;
            }
          }
        }
      }
    }
  }
}

// Animations
@keyframes grid-shift {
  0%, 100% {
    background-position: 0 0;
  }
  50% {
    background-position: 40px 40px;
  }
}

@keyframes float-element {
  0%, 100% {
    transform: translateY(0px) rotate(0deg) scale(1);
  }
  33% {
    transform: translateY(-30px) rotate(120deg) scale(1.1);
  }
  66% {
    transform: translateY(15px) rotate(240deg) scale(0.9);
  }
}

@keyframes float-element-reverse {
  0%, 100% {
    transform: translateY(0px) rotate(360deg) scale(1);
  }
  33% {
    transform: translateY(20px) rotate(240deg) scale(1.05);
  }
  66% {
    transform: translateY(-25px) rotate(120deg) scale(0.95);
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

@keyframes loading-shimmer {
  0% {
    background-position: -200% 0;
  }
  100% {
    background-position: 200% 0;
  }
}

// Responsive Design
@media (max-width: 1200px) {
  .projects-grid {
    grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
  }
}

@media (max-width: 1024px) {
  .project-modal .modal-body {
    grid-template-columns: 1fr;
    gap: 1.5rem;
  }

  .filter-system .filter-header {
    flex-direction: column;
    align-items: flex-start;
    gap: 1rem;
  }

  .projects-stats {
    .stat-item .stat-number {
      font-size: 2rem;
    }
  }
}

@media (max-width: 768px) {
  .projects-section {
    padding: 80px 0;
  }

  .projects-container {
    padding: 0 1rem;
  }

  .projects-header {
    margin-bottom: 3rem;

    .section-title {
      font-size: clamp(2rem, 6vw, 3rem);
    }

    .section-description {
      font-size: 1.1rem;
    }

    .projects-stats {
      gap: 1.5rem;

      .stat-item .stat-number {
        font-size: 1.8rem;
      }
    }
  }

  .filter-system {
    .filter-buttons {
      gap: 0.5rem;

      .filter-btn {
        padding: 0.625rem 1rem;
        font-size: 0.85rem;

        .filter-icon {
          font-size: 1rem;
        }

        .filter-text {
          font-size: 0.8rem;
        }

        .filter-count {
          font-size: 0.7rem;
        }
      }
    }
  }

  .projects-grid {
    grid-template-columns: 1fr;
    gap: 2rem;
  }

  .project-card {
    .project-image-container {
      height: 240px;
    }

    .project-info {
      padding: 1.5rem;

      .project-title {
        font-size: 1.25rem;
      }

      .project-metrics {
        flex-direction: column;
        gap: 0.75rem;
      }

      .project-tags {
        gap: 0.375rem;

        .tag {
          font-size: 0.7rem;
          padding: 0.2rem 0.5rem;
        }
      }

      .project-actions {
        flex-direction: column;
        gap: 0.5rem;

        .action-btn {
          width: 100%;
        }
      }
    }

    .tech-stack {
      .tech-item {
        .tech-name {
          font-size: 0.7rem;
        }
      }
    }
  }
}

@media (max-width: 480px) {
  .projects-section {
    padding: 60px 0;
  }

  .projects-header {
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

    .projects-stats {
      .stat-item .stat-number {
        font-size: 1.6rem;
      }

      .stat-divider {
        height: 30px;
      }
    }
  }

  .filter-system {
    margin-bottom: 2rem;

    .filter-buttons {
      justify-content: flex-start;
      overflow-x: auto;
      padding-bottom: 0.5rem;

      &::-webkit-scrollbar {
        height: 4px;
      }

      &::-webkit-scrollbar-track {
        background: rgba(102, 126, 234, 0.1);
        border-radius: 2px;
      }

      &::-webkit-scrollbar-thumb {
        background: #667eea;
        border-radius: 2px;
      }
    }
  }

  .project-card {
    .project-info {
      padding: 1.25rem;

      .project-header {
        flex-direction: column;
        gap: 0.5rem;
        align-items: flex-start;
      }

      .project-title {
        font-size: 1.1rem;
      }

      .project-description {
        font-size: 0.875rem;
      }
    }

    .project-status {
      top: 15px;
      left: 15px;

      .status-badge {
        padding: 0.25rem 0.625rem;
        font-size: 0.65rem;
      }
    }

    .quick-actions {
      top: 15px;
      right: 15px;

      .action-btn {
        width: 35px;
        height: 35px;
      }
    }

    .tech-stack {
      bottom: 15px;
      left: 15px;
      right: 15px;
    }
  }

  .project-modal .modal-body {
    padding: 1.5rem;
  }
}
</style>
