<template>
  <div class="careers-page">
    <!-- Page Header -->
    <section class="page-header">
      <v-parallax
        src="/images/ai-pictures-1920-x-1080-1mlhu5tbilw90or1.jpg"
        height="400"
        class="page-header-parallax"
      >
        <div class="page-header-overlay" />
        <div class="floating-elements">
          <div class="floating-shape shape-1"></div>
          <div class="floating-shape shape-2"></div>
          <div class="floating-shape shape-3"></div>
        </div>
        <v-container class="page-header-content">
          <div class="hero-content">
            <h1 class="page-title animate-fade-in-up">Join Our Team</h1>
            <p class="page-subtitle animate-fade-in-up animate-stagger-1">
              Shape the future of technology with innovative minds and cutting-edge solutions
            </p>
            <div class="hero-stats animate-fade-in-up animate-stagger-2">
              <div class="stat-item">
                <div class="stat-number">50+</div>
                <div class="stat-label">Team Members</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">15+</div>
                <div class="stat-label">Countries</div>
              </div>
              <div class="stat-item">
                <div class="stat-number">24/7</div>
                <div class="stat-label">Innovation</div>
              </div>
            </div>
          </div>
        </v-container>
      </v-parallax>
    </section>

    <!-- Why Join Us Section -->
    <section class="why-join-section py-16">
      <v-container>
        <div class="section-header text-center mb-12">
          <h2 class="section-title animate-fade-in-up">Why Join Parnika Tech?</h2>
          <p class="section-description animate-fade-in-up animate-stagger-1">
            We're not just building software, we're building the future. Join a team that values innovation,
            creativity, and making a real impact in the tech industry.
          </p>
        </div>

        <v-row class="benefits-grid">
          <v-col cols="12" md="4" v-for="(benefit, index) in benefits" :key="benefit.id">
            <div
              class="benefit-card card-modern animate-fade-in-up"
              :style="{ 'animation-delay': `${index * 0.1}s` }"
            >
              <div class="benefit-icon">
                <v-icon size="48" :color="benefit.color">{{ benefit.icon }}</v-icon>
              </div>
              <h3 class="benefit-title">{{ benefit.title }}</h3>
              <p class="benefit-description">{{ benefit.description }}</p>
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Current Openings Section -->
    <section class="openings-section py-16">
      <v-container>
        <div class="section-header text-center mb-12">
          <h2 class="section-title animate-fade-in-up">Current Openings</h2>
          <p class="section-description animate-fade-in-up animate-stagger-1">
            Discover exciting opportunities to grow your career with us. We're looking for passionate
            individuals ready to make a difference.
          </p>
        </div>

        <!-- Job Categories Filter -->
        <div class="job-filters animate-fade-in-up animate-stagger-2">
          <v-chip-group
            v-model="selectedCategory"
            mandatory
            class="category-chips"
          >
            <v-chip
              v-for="category in categories"
              :key="category.value"
              :value="category.value"
              class="category-chip"
              :class="{ 'active': selectedCategory === category.value }"
            >
              {{ category.label }}
            </v-chip>
          </v-chip-group>
        </div>

        <!-- Job Listings -->
        <div class="job-listings">
          <div
            v-for="(job, index) in filteredJobs"
            :key="job.id"
            class="job-card card-modern animate-fade-in-up"
            :style="{ 'animation-delay': `${index * 0.1}s` }"
            :class="{ 'expanded': expandedJob === job.id }"
            @click="toggleJobDetails(job.id)"
          >
            <div class="job-header">
              <div class="job-info">
                <div class="job-title-section">
                  <h3 class="job-title">{{ job.title }}</h3>
                  <div class="job-meta">
                    <v-chip size="small" class="job-type-chip" :color="getJobTypeColor(job.type)">
                      {{ job.type }}
                    </v-chip>
                    <span class="job-location">
                      <v-icon size="16">mdi-map-marker</v-icon>
                      {{ job.location }}
                    </span>
                  </div>
                </div>
                <div class="job-salary">
                  <span class="salary-amount">{{ job.salary }}</span>
                  <span class="salary-period">/ year</span>
                </div>
              </div>
              <div class="job-actions">
                <v-btn
                  icon
                  variant="text"
                  class="expand-btn"
                  :class="{ 'rotated': expandedJob === job.id }"
                >
                  <v-icon>mdi-chevron-down</v-icon>
                </v-btn>
              </div>
            </div>

            <!-- Job Details (Expandable) -->
            <v-expand-transition>
              <div v-if="expandedJob === job.id" class="job-details">
                <div class="job-overview">
                  <h4 class="details-title">Job Overview</h4>
                  <p class="job-description">{{ job.description }}</p>
                </div>

                <div class="job-requirements">
                  <h4 class="details-title">Requirements</h4>
                  <ul class="requirements-list">
                    <li v-for="req in job.requirements" :key="req" class="requirement-item">
                      <v-icon size="16" color="success">mdi-check-circle</v-icon>
                      {{ req }}
                    </li>
                  </ul>
                </div>

                <div class="job-responsibilities">
                  <h4 class="details-title">Key Responsibilities</h4>
                  <ul class="responsibilities-list">
                    <li v-for="resp in job.responsibilities" :key="resp" class="responsibility-item">
                      <v-icon size="16" color="primary">mdi-star</v-icon>
                      {{ resp }}
                    </li>
                  </ul>
                </div>

                <div class="job-benefits">
                  <h4 class="details-title">What We Offer</h4>
                  <div class="benefits-grid">
                    <div v-for="benefit in job.benefits" :key="benefit" class="benefit-tag">
                      <v-icon size="14">{{ benefit.icon }}</v-icon>
                      {{ benefit.text }}
                    </div>
                  </div>
                </div>

                <div class="job-cta">
                  <v-btn
                    color="primary"
                    size="large"
                    class="apply-btn"
                    @click.stop="applyForJob(job)"
                  >
                    <v-icon left>mdi-send</v-icon>
                    Apply Now
                  </v-btn>
                  <v-btn
                    variant="outlined"
                    size="large"
                    class="share-btn"
                    @click.stop="shareJob(job)"
                  >
                    <v-icon left>mdi-share</v-icon>
                    Share
                  </v-btn>
                </div>
              </div>
            </v-expand-transition>
          </div>
        </div>

        <!-- No Jobs Message -->
        <div v-if="filteredJobs.length === 0" class="no-jobs animate-fade-in-up">
          <v-icon size="64" color="grey">mdi-briefcase-search</v-icon>
          <h3>No openings in this category</h3>
          <p>Check back later or explore other categories</p>
        </div>
      </v-container>
    </section>

    <!-- Culture Section -->
    <section class="culture-section py-16">
      <v-container>
        <v-row class="align-center">
          <v-col cols="12" lg="6">
            <div class="culture-content">
              <h2 class="section-title animate-fade-in-left">Our Culture</h2>
              <p class="culture-description animate-fade-in-left animate-stagger-1">
                At Parnika Tech, we foster a culture of innovation, collaboration, and continuous learning.
                Our diverse team works together to solve complex challenges and create meaningful solutions.
              </p>
              <div class="culture-values animate-fade-in-left animate-stagger-2">
                <div v-for="value in cultureValues" :key="value.id" class="value-item">
                  <div class="value-icon">
                    <v-icon size="24" :color="value.color">{{ value.icon }}</v-icon>
                  </div>
                  <div class="value-content">
                    <h4 class="value-title">{{ value.title }}</h4>
                    <p class="value-description">{{ value.description }}</p>
                  </div>
                </div>
              </div>
            </div>
          </v-col>
          <v-col cols="12" lg="6">
            <div class="culture-image animate-fade-in-right">
              <v-img
                src="/images/about/ab-tb7-1.jpg"
                height="500"
                cover
                class="culture-img"
              />
            </div>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <!-- Job Application Modal -->
    <v-dialog
      v-model="applicationDialog"
      max-width="600"
      class="application-modal"
      scrollable
    >
      <v-card class="application-card">
        <!-- Modal Header -->
        <div class="modal-header">
          <div class="header-content">
            <h3 class="modal-title">Apply for {{ selectedJob?.title }}</h3>
            <p class="modal-location">📍 {{ selectedJob?.location }}</p>
          </div>
          <button class="close-modal" @click="closeApplicationDialog">&times;</button>
        </div>

        <!-- Modal Body -->
        <div class="modal-body">
          <v-form ref="applicationForm" v-model="applicationValid" class="application-form">
            <!-- Full Name -->
            <div class="form-group">
              <label for="applicantName">Full Name *</label>
              <input
                type="text"
                id="applicantName"
                v-model="application.name"
                required
                class="form-input"
              />
            </div>

            <!-- Email -->
            <div class="form-group">
              <label for="applicantEmail">Email Address *</label>
              <input
                type="email"
                id="applicantEmail"
                v-model="application.email"
                required
                class="form-input"
                :class="{ 'error': emailError }"
                @blur="validateEmail"
                @input="validateEmail"
              />
              <span v-if="emailError" class="error-message">{{ emailError }}</span>
            </div>

            <!-- Phone -->
            <div class="form-group">
              <label for="applicantPhone">Phone Number *</label>
              <input
                type="tel"
                id="applicantPhone"
                v-model="application.phone"
                required
                class="form-input"
                :class="{ 'error': phoneError }"
                @blur="validatePhone"
                @input="validatePhone"
                placeholder="+1 (123) 456-7890"
              />
              <span v-if="phoneError" class="error-message">{{ phoneError }}</span>
            </div>

            <!-- LinkedIn -->
            <div class="form-group">
              <label for="applicantLinkedin">LinkedIn Profile (Optional)</label>
              <input
                type="url"
                id="applicantLinkedin"
                v-model="application.linkedin"
                placeholder="https://linkedin.com/in/yourprofile"
                class="form-input"
              />
            </div>

            <!-- Resume Upload -->
            <div class="form-group">
              <label>Resume / CV *</label>
              <div
                class="file-upload-area"
                :class="{ 'dragover': dragOver.resume }"
                @click="triggerFileInput('resume')"
                @dragover.prevent="dragOver.resume = true"
                @dragleave="dragOver.resume = false"
                @drop.prevent="handleFileDrop($event, 'resume')"
              >
                <div class="file-upload-icon">📄</div>
                <p>Click to upload or drag and drop</p>
                <small>PDF, DOC, DOCX (Max 5MB)</small>
              </div>
              <input
                ref="resumeInput"
                type="file"
                class="file-upload-input"
                accept=".pdf,.doc,.docx"
                @change="handleFileUpload($event, 'resume')"
              />
              <div class="uploaded-file" :class="{ 'show': uploadedFiles.resume }">
                <span>{{ uploadedFiles.resume?.name }}</span>
                <button type="button" class="remove-file" @click.stop="removeFile('resume')">Remove</button>
              </div>
            </div>

            <!-- Cover Letter Upload -->
            <div class="form-group">
              <label>Cover Letter (Optional)</label>
              <div
                class="file-upload-area"
                :class="{ 'dragover': dragOver.coverLetter }"
                @click="triggerFileInput('coverLetter')"
                @dragover.prevent="dragOver.coverLetter = true"
                @dragleave="dragOver.coverLetter = false"
                @drop.prevent="handleFileDrop($event, 'coverLetter')"
              >
                <div class="file-upload-icon">📝</div>
                <p>Click to upload or drag and drop</p>
                <small>PDF, DOC, DOCX (Max 5MB)</small>
              </div>
              <input
                ref="coverLetterInput"
                type="file"
                class="file-upload-input"
                accept=".pdf,.doc,.docx"
                @change="handleFileUpload($event, 'coverLetter')"
              />
              <div class="uploaded-file" :class="{ 'show': uploadedFiles.coverLetter }">
                <span>{{ uploadedFiles.coverLetter?.name }}</span>
                <button type="button" class="remove-file" @click.stop="removeFile('coverLetter')">Remove</button>
              </div>
            </div>

            <!-- Additional Info -->
            <div class="form-group">
              <label for="additionalInfo">Why do you want to join our team? *</label>
              <textarea
                id="additionalInfo"
                v-model="application.additionalInfo"
                required
                rows="4"
                class="form-textarea"
              ></textarea>
            </div>

            <!-- Submit Button -->
            <button
              type="button"
              class="submit-btn"
              :disabled="submitting || !isFormValid"
              @click="submitApplication"
            >
              {{ submitting ? 'Submitting...' : 'Submit Application' }}
            </button>
          </v-form>
        </div>
      </v-card>
    </v-dialog>
  </div>
</template>

<script>
export default {
  name: 'Careers',
  data() {
    return {
      selectedCategory: 'all',
      expandedJob: null,
      applicationDialog: false,
      selectedJob: null,
      submitting: false,
      application: {
        name: '',
        email: '',
        phone: '',
        linkedin: '',
        additionalInfo: ''
      },
      uploadedFiles: {
        resume: null,
        coverLetter: null
      },
      dragOver: {
        resume: false,
        coverLetter: false
      },
      applicationValid: false,
      emailError: '',
      phoneError: '',

      // Benefits data
      benefits: [
        {
          id: 1,
          title: 'Innovation First',
          description: 'Work on cutting-edge technologies and be part of groundbreaking projects that shape the future.',
          icon: 'mdi-lightbulb-on',
          color: '#667eea'
        },
        {
          id: 2,
          title: 'Growth & Learning',
          description: 'Continuous learning opportunities, mentorship programs, and career advancement paths.',
          icon: 'mdi-school',
          color: '#764ba2'
        },
        {
          id: 3,
          title: 'Work-Life Balance',
          description: 'Flexible working hours, remote work options, and a supportive environment for your well-being.',
          icon: 'mdi-balance-scale',
          color: '#4facfe'
        },
        {
          id: 4,
          title: 'Competitive Benefits',
          description: 'Comprehensive health insurance, performance bonuses, and excellent compensation packages.',
          icon: 'mdi-gift',
          color: '#43e97b'
        },
        {
          id: 5,
          title: 'Collaborative Culture',
          description: 'Join a diverse team that values collaboration, creativity, and open communication.',
          icon: 'mdi-account-group',
          color: '#f093fb'
        },
        {
          id: 6,
          title: 'Impact & Purpose',
          description: 'Make a real difference by working on projects that solve meaningful problems for our clients.',
          icon: 'mdi-target',
          color: '#f5576c'
        }
      ],

      // Job categories
      categories: [
        { value: 'all', label: 'All Positions' },
        { value: 'development', label: 'Development' },
        { value: 'design', label: 'Design' },
        { value: 'devops', label: 'DevOps' },
        { value: 'marketing', label: 'Marketing' },
        { value: 'management', label: 'Management' }
      ],

      // Job listings
      jobs: [
        {
          id: 1,
          title: 'Senior Frontend Developer',
          category: 'development',
          type: 'Full-time',
          location: 'Remote / Hybrid',
          salary: '$80,000 - $120,000',
          description: 'We are seeking a Senior Frontend Developer to join our dynamic team. You will be responsible for developing user-facing web applications using modern JavaScript frameworks and best practices.',
          requirements: [
            '5+ years of experience in frontend development',
            'Proficiency in React, Vue.js, or Angular',
            'Strong knowledge of HTML5, CSS3, and JavaScript (ES6+)',
            'Experience with state management (Redux, Vuex, NgRx)',
            'Knowledge of testing frameworks (Jest, Cypress)',
            'Familiarity with RESTful APIs and GraphQL',
            'Understanding of responsive design and cross-browser compatibility'
          ],
          responsibilities: [
            'Develop and maintain high-quality frontend applications',
            'Collaborate with designers to implement pixel-perfect UIs',
            'Optimize applications for maximum speed and scalability',
            'Write clean, maintainable, and well-documented code',
            'Participate in code reviews and mentor junior developers',
            'Stay up-to-date with emerging trends and technologies'
          ],
          benefits: [
            { icon: 'mdi-laptop', text: 'Remote Work' },
            { icon: 'mdi-account-plus', text: 'Health Insurance' },
            { icon: 'mdi-school', text: 'Learning Budget' },
            { icon: 'mdi-airplane', text: 'Paid Vacation' }
          ]
        },
        {
          id: 2,
          title: 'Backend Developer',
          category: 'development',
          type: 'Full-time',
          location: 'On-site / Hybrid',
          salary: '$75,000 - $110,000',
          description: 'Join our backend development team to build robust, scalable server-side applications. You will work with modern technologies and contribute to the architecture of our systems.',
          requirements: [
            '4+ years of backend development experience',
            'Strong knowledge of Node.js, Python, or Java',
            'Experience with databases (PostgreSQL, MongoDB, Redis)',
            'Understanding of microservices architecture',
            'Knowledge of cloud platforms (AWS, Azure, GCP)',
            'Experience with containerization (Docker, Kubernetes)',
            'Familiarity with CI/CD pipelines'
          ],
          responsibilities: [
            'Design and develop scalable backend services',
            'Implement RESTful APIs and GraphQL endpoints',
            'Optimize database queries and application performance',
            'Ensure security best practices in all developments',
            'Collaborate with frontend developers on API design',
            'Write comprehensive tests and documentation'
          ],
          benefits: [
            { icon: 'mdi-shield-check', text: 'Health Benefits' },
            { icon: 'mdi-trending-up', text: 'Career Growth' },
            { icon: 'mdi-coffee', text: 'Free Meals' },
            { icon: 'mdi-gamepad-variant', text: 'Team Events' }
          ]
        },
        {
          id: 3,
          title: 'UI/UX Designer',
          category: 'design',
          type: 'Full-time',
          location: 'Remote',
          salary: '$65,000 - $95,000',
          description: 'We are looking for a creative UI/UX Designer to create intuitive and visually appealing user experiences. You will work closely with our development team to bring designs to life.',
          requirements: [
            '3+ years of UI/UX design experience',
            'Proficiency in Figma, Adobe XD, or Sketch',
            'Strong portfolio demonstrating design skills',
            'Understanding of user-centered design principles',
            'Knowledge of design systems and component libraries',
            'Experience with user research and usability testing',
            'Basic knowledge of HTML/CSS is a plus'
          ],
          responsibilities: [
            'Create wireframes, prototypes, and high-fidelity designs',
            'Conduct user research and usability testing',
            'Develop and maintain design systems',
            'Collaborate with developers to ensure design implementation',
            'Present design concepts to stakeholders',
            'Stay current with design trends and best practices'
          ],
          benefits: [
            { icon: 'mdi-palette', text: 'Design Tools' },
            { icon: 'mdi-lightbulb-on', text: 'Creative Freedom' },
            { icon: 'mdi-laptop', text: 'Remote Work' },
            { icon: 'mdi-school', text: 'Design Workshops' }
          ]
        },
        {
          id: 4,
          title: 'DevOps Engineer',
          category: 'devops',
          type: 'Full-time',
          location: 'Hybrid',
          salary: '$85,000 - $130,000',
          description: 'As a DevOps Engineer, you will be responsible for building and maintaining our infrastructure, ensuring reliable deployments, and implementing automation solutions.',
          requirements: [
            '4+ years of DevOps or infrastructure experience',
            'Strong knowledge of AWS/Azure/GCP cloud platforms',
            'Experience with containerization (Docker, Kubernetes)',
            'Proficiency in Infrastructure as Code (Terraform, CloudFormation)',
            'Knowledge of CI/CD tools (Jenkins, GitLab CI, GitHub Actions)',
            'Scripting skills (Bash, Python, Go)',
            'Experience with monitoring tools (Prometheus, Grafana)'
          ],
          responsibilities: [
            'Design and maintain cloud infrastructure',
            'Implement and improve CI/CD pipelines',
            'Monitor system performance and reliability',
            'Automate deployment and scaling processes',
            'Ensure security best practices in infrastructure',
            'Collaborate with development teams on DevOps practices'
          ],
          benefits: [
            { icon: 'mdi-cloud', text: 'Cloud Access' },
            { icon: 'mdi-certificate', text: 'Certifications' },
            { icon: 'mdi-shield-check', text: 'Security Training' },
            { icon: 'mdi-server', text: 'Latest Tools' }
          ]
        },
        {
          id: 5,
          title: 'Full Stack Developer',
          category: 'development',
          type: 'Full-time',
          location: 'Remote / On-site',
          salary: '$70,000 - $105,000',
          description: 'We are seeking a versatile Full Stack Developer to work on both frontend and backend components of our applications. You will be involved in the entire development lifecycle.',
          requirements: [
            '3+ years of full-stack development experience',
            'Frontend: React/Vue.js, HTML5, CSS3, JavaScript',
            'Backend: Node.js/Python, REST APIs, databases',
            'Experience with version control (Git)',
            'Knowledge of testing frameworks',
            'Understanding of agile development methodologies',
            'Familiarity with cloud deployment'
          ],
          responsibilities: [
            'Develop end-to-end web applications',
            'Design and implement APIs',
            'Create responsive user interfaces',
            'Optimize application performance',
            'Write automated tests',
            'Participate in code reviews and team collaboration'
          ],
          benefits: [
            { icon: 'mdi-code-tags', text: 'Tech Stack Freedom' },
            { icon: 'mdi-laptop', text: 'Flexible Work' },
            { icon: 'mdi-account-group', text: 'Team Collaboration' },
            { icon: 'mdi-trophy', text: 'Achievement Rewards' }
          ]
        },
        {
          id: 6,
          title: 'Product Manager',
          category: 'management',
          type: 'Full-time',
          location: 'On-site',
          salary: '$90,000 - $140,000',
          description: 'Join our product team as a Product Manager to drive product strategy, roadmap planning, and feature development. You will work closely with stakeholders and development teams.',
          requirements: [
            '4+ years of product management experience',
            'Strong analytical and problem-solving skills',
            'Experience with product lifecycle management',
            'Knowledge of agile methodologies (Scrum, Kanban)',
            'Excellent communication and leadership skills',
            'Understanding of market research and competitive analysis',
            'Technical background preferred'
          ],
          responsibilities: [
            'Define product vision and strategy',
            'Create and maintain product roadmaps',
            'Gather and prioritize product requirements',
            'Work with design and development teams',
            'Analyze product metrics and user feedback',
            'Coordinate product launches and releases'
          ],
          benefits: [
            { icon: 'mdi-chart-line', text: 'Data-Driven Role' },
            { icon: 'mdi-account-tie', text: 'Leadership Growth' },
            { icon: 'mdi-presentation', text: 'Stakeholder Meetings' },
            { icon: 'mdi-target', text: 'Impact Focus' }
          ]
        }
      ],

      // Culture values
      cultureValues: [
        {
          id: 1,
          title: 'Innovation',
          description: 'We encourage creative thinking and embrace new technologies to solve complex problems.',
          icon: 'mdi-lightbulb-on',
          color: '#667eea'
        },
        {
          id: 2,
          title: 'Collaboration',
          description: 'We believe in the power of teamwork and open communication across all levels.',
          icon: 'mdi-account-group',
          color: '#764ba2'
        },
        {
          id: 3,
          title: 'Excellence',
          description: 'We strive for the highest quality in everything we do, from code to customer service.',
          icon: 'mdi-star',
          color: '#4facfe'
        },
        {
          id: 4,
          title: 'Growth',
          description: 'We invest in our people\'s development and provide opportunities for career advancement.',
          icon: 'mdi-trending-up',
          color: '#43e97b'
        }
      ],

      // Form validation rules
      nameRules: [
        v => !!v || 'Name is required',
        v => (v && v.length >= 2) || 'Name must be at least 2 characters'
      ],
      emailRules: [
        v => !!v || 'Email is required',
        v => /.+@.+\..+/.test(v) || 'Email must be valid'
      ],
      fileRules: [
        v => !!v || 'Resume is required',
        v => !v || v.size < 10000000 || 'File size should be less than 10 MB'
      ]
    }
  },

  computed: {
    filteredJobs() {
      if (this.selectedCategory === 'all') {
        return this.jobs
      }
      return this.jobs.filter(job => job.category === this.selectedCategory)
    },
    isFormValid() {
      return !!(
        this.application.name &&
        this.application.email &&
        this.application.phone &&
        this.application.additionalInfo &&
        this.uploadedFiles.resume &&
        !this.emailError &&
        !this.phoneError
      )
    }
  },

  methods: {
    toggleJobDetails(jobId) {
      this.expandedJob = this.expandedJob === jobId ? null : jobId
    },

    getJobTypeColor(type) {
      const colors = {
        'Full-time': 'success',
        'Part-time': 'warning',
        'Contract': 'info',
        'Internship': 'secondary'
      }
      return colors[type] || 'primary'
    },

    applyForJob(job) {
      this.selectedJob = job
      this.applicationDialog = true
    },

    closeApplicationDialog() {
      this.applicationDialog = false
      this.selectedJob = null
      this.resetApplication()
    },

    resetApplication() {
      this.application = {
        name: '',
        email: '',
        phone: '',
        linkedin: '',
        additionalInfo: ''
      }
      this.uploadedFiles = {
        resume: null,
        coverLetter: null
      }
      this.dragOver = {
        resume: false,
        coverLetter: false
      }
      this.emailError = ''
      this.phoneError = ''
      this.$refs.applicationForm?.resetValidation()
    },

    validateEmail() {
      const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
      if (!this.application.email) {
        this.emailError = 'Email address is required'
      } else if (!emailRegex.test(this.application.email)) {
        this.emailError = 'Please enter a valid email address'
      } else {
        this.emailError = ''
      }
    },

    validatePhone() {
      // Remove all non-digit characters for validation
      const phoneDigits = this.application.phone.replace(/\D/g, '')
      
      if (!this.application.phone) {
        this.phoneError = 'Phone number is required'
      } else if (phoneDigits.length < 10) {
        this.phoneError = 'Phone number must be at least 10 digits'
      } else if (phoneDigits.length > 15) {
        this.phoneError = 'Phone number is too long'
      } else if (!/^[\d\s\+\-\(\)]+$/.test(this.application.phone)) {
        this.phoneError = 'Phone number can only contain numbers, spaces, +, -, ( )'
      } else {
        this.phoneError = ''
      }
    },

    triggerFileInput(type) {
      this.$refs[`${type}Input`].click()
    },

    handleFileUpload(event, type) {
      const file = event.target.files[0]
      if (file) {
        // Check file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
          alert('File size must be less than 5MB')
          event.target.value = ''
          return
        }
        this.uploadedFiles[type] = file
      }
    },

    handleFileDrop(event, type) {
      this.dragOver[type] = false
      const files = event.dataTransfer.files
      if (files.length > 0) {
        const file = files[0]
        // Check file size (5MB max)
        if (file.size > 5 * 1024 * 1024) {
          alert('File size must be less than 5MB')
          return
        }
        this.uploadedFiles[type] = file
        // Update the input element
        const dataTransfer = new DataTransfer()
        dataTransfer.items.add(file)
        this.$refs[`${type}Input`].files = dataTransfer.files
      }
    },

    removeFile(type) {
      this.uploadedFiles[type] = null
      if (this.$refs[`${type}Input`]) {
        this.$refs[`${type}Input`].value = ''
      }
    },

    async submitApplication() {
      // Validate email and phone before submission
      this.validateEmail()
      this.validatePhone()

      if (this.emailError || this.phoneError) {
        alert('Please correct the errors in the form before submitting')
        return
      }

      if (!this.uploadedFiles.resume) {
        alert('Please upload your resume/CV')
        return
      }

      if (!this.isFormValid) {
        alert('Please fill in all required fields')
        return
      }

      this.submitting = true

      try {
        // Simulate API call
        await new Promise(resolve => setTimeout(resolve, 2000))

        // Here you would normally send the application to your backend
        console.log('Application submitted:', {
          job: this.selectedJob,
          application: this.application,
          files: this.uploadedFiles
        })

        // Show success message
        alert(`Thank you for applying for the ${this.selectedJob?.title} position! We've received your application and will review it shortly. You'll hear from us within 5-7 business days.`)

        this.closeApplicationDialog()
      } catch (error) {
        alert('Failed to submit application. Please try again.')
      } finally {
        this.submitting = false
      }
    },

    shareJob(job) {
      if (navigator.share) {
        navigator.share({
          title: `${job.title} at Parnika Tech Solutions`,
          text: `Check out this exciting opportunity: ${job.title}`,
          url: `${window.location.origin}/careers#job-${job.id}`
        })
      } else {
        // Fallback: copy to clipboard
        const url = `${window.location.origin}/careers#job-${job.id}`
        navigator.clipboard.writeText(url)
        this.$emit('show-snackbar', {
          text: 'Job link copied to clipboard!',
          color: 'success'
        })
      }
    }
  }
}
</script>

<style lang="scss">
// Global styles for category filter chips
.job-filters {
  .v-chip-group {
    justify-content: center !important;
  }

  .v-chip-group__content {
    justify-content: center !important;
    gap: 1rem !important;
    flex-wrap: wrap !important;
    padding: 0.5rem !important;
  }

  .category-chip {
    margin: 0.5rem !important;
    padding: 0.75rem 2rem !important;
    border-radius: 50px !important;
    font-weight: 600 !important;
    font-size: 1rem !important;
    letter-spacing: 0.5px !important;
    background: transparent !important;
    color: #555 !important;
    border: none !important;
    box-shadow: none !important;
    transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1) !important;
    cursor: pointer !important;
    position: relative !important;
    overflow: visible !important;
    height: auto !important;
    min-height: 44px !important;
    text-transform: none !important;

    .v-chip__content {
      font-weight: 600 !important;
      z-index: 2 !important;
      position: relative !important;
    }

    // Gradient underline effect
    &::before {
      content: '';
      position: absolute;
      bottom: 8px;
      left: 50%;
      width: 0;
      height: 2px;
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
      transform: translateX(-50%);
      transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 1;
      border-radius: 2px;
    }

    // Background circle on hover
    &::after {
      content: '';
      position: absolute;
      top: 50%;
      left: 50%;
      width: 0;
      height: 0;
      background: rgba(102, 126, 234, 0.08);
      border-radius: 50px;
      transform: translate(-50%, -50%);
      transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
      z-index: 0;
    }

    // Hover state
    &:hover {
      color: #667eea !important;
      transform: translateY(-2px) !important;

      &::before {
        width: 70%;
      }

      &::after {
        width: calc(100% + 1rem);
        height: calc(100% + 0.5rem);
      }
    }

    // Active/Selected state
    &.active,
    &.v-chip--selected {
      background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
      color: white !important;
      box-shadow: 0 4px 20px rgba(102, 126, 234, 0.3) !important;

      &::before {
        display: none;
      }

      &::after {
        width: 100%;
        height: 100%;
        background: rgba(255, 255, 255, 0.15);
        border-radius: 50px;
      }

      &:hover {
        box-shadow: 0 6px 24px rgba(102, 126, 234, 0.4) !important;
        transform: translateY(-3px) !important;
      }
    }

    // Pressed state
    &:active {
      transform: translateY(0) scale(0.98) !important;
    }
  }
}

// Responsive adjustments for chips
@media (max-width: 768px) {
  .job-filters {
    .category-chip {
      padding: 0.65rem 1.5rem !important;
      font-size: 0.9rem !important;
      min-height: 40px !important;
    }
  }
}

// Global modal styles (not scoped to ensure they apply)
.application-modal {
  .v-overlay__content {
    max-width: 600px !important;
    width: 90% !important;
  }

  .v-card {
    border-radius: 15px !important;
    overflow: hidden !important;
    max-height: 85vh !important;
    box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3) !important;
    padding: 0 !important;
  }

  input[type="text"],
  input[type="email"],
  input[type="tel"],
  input[type="url"],
  textarea {
    width: 100%;
    padding: 0.8rem !important;
    border: 2px solid #e0e0e0 !important;
    border-radius: 8px !important;
    font-size: 1rem !important;
    transition: border-color 0.3s !important;
    font-family: inherit !important;
    box-sizing: border-box !important;
    background: white !important;

    &:focus {
      outline: none !important;
      border-color: #667eea !important;
      box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1) !important;
    }

    &::placeholder {
      color: #999 !important;
    }
  }

  textarea {
    min-height: 120px !important;
    resize: vertical !important;
    line-height: 1.5 !important;
  }

  .form-group {
    margin-bottom: 1.5rem !important;

    label {
      display: block !important;
      margin-bottom: 0.5rem !important;
      font-weight: 600 !important;
      color: #333 !important;
      font-size: 0.95rem !important;
    }
  }

  .file-upload-area {
    border: 2px dashed #667eea !important;
    border-radius: 10px !important;
    padding: 2rem !important;
    text-align: center !important;
    background: #f8f9ff !important;
    transition: all 0.3s !important;
    cursor: pointer !important;

    &:hover {
      border-color: #764ba2 !important;
      background: #f0f2ff !important;
    }

    &.dragover {
      border-color: #764ba2 !important;
      background: #e8ebff !important;
      transform: scale(1.02) !important;
    }

    .file-upload-icon {
      font-size: 3rem !important;
      margin-bottom: 1rem !important;
    }

    p {
      color: #667eea !important;
      font-weight: 600 !important;
      margin-bottom: 0.5rem !important;
      margin-top: 0 !important;
    }

    small {
      color: #666 !important;
      display: block !important;
    }
  }

  .file-upload-input {
    display: none !important;
  }

  .uploaded-file {
    display: none !important;
    background: #e8f5e9 !important;
    padding: 1rem !important;
    border-radius: 8px !important;
    margin-top: 1rem !important;
    align-items: center !important;
    gap: 0.5rem !important;

    &.show {
      display: flex !important;
    }

    span {
      flex: 1 !important;
      color: #2e7d32 !important;
      font-weight: 500 !important;
    }

    .remove-file {
      background: #f44336 !important;
      color: white !important;
      border: none !important;
      padding: 0.3rem 0.8rem !important;
      border-radius: 5px !important;
      cursor: pointer !important;
      font-size: 0.9rem !important;
      transition: all 0.3s !important;

      &:hover {
        background: #d32f2f !important;
      }
    }
  }

  .modal-header {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    color: white !important;
    padding: 2rem !important;
    border-radius: 15px 15px 0 0 !important;
    position: relative !important;

    .header-content {
      .modal-title {
        margin: 0 !important;
        font-size: 1.8rem !important;
        font-weight: 600 !important;
        color: white !important;
      }

      .modal-location {
        margin: 0.5rem 0 0 0 !important;
        opacity: 0.9 !important;
        font-size: 1rem !important;
        color: white !important;
      }
    }

    .close-modal {
      position: absolute !important;
      right: 1.5rem !important;
      top: 1.5rem !important;
      color: white !important;
      font-size: 2rem !important;
      font-weight: bold !important;
      cursor: pointer !important;
      background: none !important;
      border: none !important;
      width: 40px !important;
      height: 40px !important;
      display: flex !important;
      align-items: center !important;
      justify-content: center !important;
      border-radius: 50% !important;
      transition: all 0.3s !important;

      &:hover {
        background: rgba(255, 255, 255, 0.2) !important;
        transform: rotate(90deg) !important;
      }
    }
  }

  .modal-body {
    padding: 2rem !important;
    overflow-y: auto !important;
    flex: 1 !important;
  }

  .submit-btn {
    background: linear-gradient(135deg, #667eea 0%, #764ba2 100%) !important;
    color: white !important;
    padding: 1rem 3rem !important;
    border: none !important;
    border-radius: 30px !important;
    font-size: 1.1rem !important;
    font-weight: 600 !important;
    cursor: pointer !important;
    transition: all 0.3s !important;
    width: 100% !important;
    margin-top: 1rem !important;

    &:hover:not(:disabled) {
      transform: translateY(-3px) !important;
      box-shadow: 0 15px 30px rgba(102, 126, 234, 0.4) !important;
    }

    &:disabled {
      opacity: 0.6 !important;
      cursor: not-allowed !important;
    }
  }
}

@keyframes slideDown {
  from {
    transform: translateY(-50px);
    opacity: 0;
  }
  to {
    transform: translateY(0);
    opacity: 1;
  }
}
</style>

<style lang="scss" scoped>
.careers-page {
  .page-header {
    position: relative;
    overflow: hidden;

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
          rgba(102, 126, 234, 0.8) 0%,
          rgba(118, 75, 162, 0.8) 100%
        );
      }
    }

    .floating-elements {
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      pointer-events: none;

      .floating-shape {
        position: absolute;
        border-radius: 50%;
        background: rgba(255, 255, 255, 0.1);
        backdrop-filter: blur(10px);
        animation: float 6s ease-in-out infinite;

        &.shape-1 {
          width: 60px;
          height: 60px;
          top: 20%;
          left: 10%;
          animation-delay: 0s;
        }

        &.shape-2 {
          width: 40px;
          height: 40px;
          top: 60%;
          right: 15%;
          animation-delay: 2s;
        }

        &.shape-3 {
          width: 80px;
          height: 80px;
          bottom: 20%;
          left: 20%;
          animation-delay: 4s;
        }
      }
    }

    .page-header-content {
      position: relative;
      z-index: 2;
      height: 100%;
      display: flex;
      align-items: center;
      color: white;
      text-align: center;
    }

    .hero-content {
      width: 100%;

      .page-title {
        font-size: clamp(2.5rem, 5vw, 5rem);
        font-weight: 700;
        margin-bottom: 1rem;
        background: linear-gradient(135deg, #ffffff 0%, #f0f0f0 100%);
        -webkit-background-clip: text;
        -webkit-text-fill-color: transparent;
        background-clip: text;
      }

      .page-subtitle {
        font-size: clamp(1rem, 2vw, 1.25rem);
        margin-bottom: 3rem;
        opacity: 0.9;
        max-width: 600px;
        margin-left: auto;
        margin-right: auto;
      }

      .hero-stats {
        display: flex;
        justify-content: center;
        gap: 3rem;

        .stat-item {
          text-align: center;

          .stat-number {
            font-size: 2.5rem;
            font-weight: 700;
            margin-bottom: 0.5rem;
          }

          .stat-label {
            font-size: 0.9rem;
            opacity: 0.8;
          }
        }
      }
    }
  }

  .why-join-section {
    background: #f8f9fa;

    .section-header {
      .section-title {
        font-size: 2.5rem;
        font-weight: 700;
        color: #333;
        margin-bottom: 1rem;
      }

      .section-description {
        font-size: 1.1rem;
        color: #666;
        max-width: 600px;
        margin: 0 auto;
      }
    }

    .benefits-grid {
      .benefit-card {
        text-align: center;
        padding: 2rem;
        height: 100%;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

        &:hover {
          transform: translateY(-8px);
        }

        .benefit-icon {
          margin-bottom: 1.5rem;
          display: flex;
          justify-content: center;
        }

        .benefit-title {
          font-size: 1.25rem;
          font-weight: 600;
          margin-bottom: 1rem;
          color: #333;
        }

        .benefit-description {
          color: #666;
          line-height: 1.6;
        }
      }
    }
  }

  .openings-section {
    background: white;

    .section-header {
      .section-title {
        font-size: 2.5rem;
        font-weight: 700;
        color: #333;
        margin-bottom: 1rem;
      }

      .section-description {
        font-size: 1.1rem;
        color: #666;
        max-width: 600px;
        margin: 0 auto;
      }
    }

    .job-filters {
      display: flex;
      justify-content: center;
      margin-bottom: 3rem;
      padding: 1rem;

      .category-chips {
        display: flex;
        gap: 1rem;
        flex-wrap: wrap;
        justify-content: center;
        padding: 0.5rem;
      }
    }

    .job-listings {
      .job-card {
        margin-bottom: 1rem;
        cursor: pointer;
        transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);

        &:hover {
          transform: translateY(-4px);
        }

        &.expanded {
          margin-bottom: 2rem;
        }

        .job-header {
          display: flex;
          justify-content: space-between;
          align-items: flex-start;
          gap: 1rem;

          .job-info {
            flex: 1;

            .job-title-section {
              margin-bottom: 0.75rem;

              .job-title {
                font-size: 1.25rem;
                font-weight: 600;
                color: #333;
                margin-bottom: 0.5rem;
              }

              .job-meta {
                display: flex;
                align-items: center;
                gap: 1rem;
                flex-wrap: wrap;

                .job-type-chip {
                  font-size: 0.75rem;
                  font-weight: 500;
                }

                .job-location {
                  display: flex;
                  align-items: center;
                  gap: 0.25rem;
                  font-size: 0.9rem;
                  color: #666;

                  .v-icon {
                    color: #999;
                  }
                }
              }
            }

            .job-salary {
              .salary-amount {
                font-size: 1.1rem;
                font-weight: 600;
                color: var(--primary-color);
              }

              .salary-period {
                font-size: 0.9rem;
                color: #666;
              }
            }
          }

          .job-actions {
            .expand-btn {
              transition: transform 0.3s cubic-bezier(0.4, 0, 0.2, 1);

              &.rotated {
                transform: rotate(180deg);
              }
            }
          }
        }

        .job-details {
          margin-top: 2rem;
          padding-top: 2rem;
          border-top: 1px solid rgba(0, 0, 0, 0.1);

          .details-title {
            font-size: 1.1rem;
            font-weight: 600;
            color: #333;
            margin-bottom: 1rem;
          }

          .job-description {
            color: #666;
            line-height: 1.6;
            margin-bottom: 2rem;
          }

          .requirements-list,
          .responsibilities-list {
            list-style: none;
            padding: 0;
            margin-bottom: 2rem;

            .requirement-item,
            .responsibility-item {
              display: flex;
              align-items: flex-start;
              gap: 0.75rem;
              margin-bottom: 0.75rem;
              color: #555;
              line-height: 1.5;

              .v-icon {
                flex-shrink: 0;
                margin-top: 0.125rem;
              }
            }
          }

          .benefits-grid {
            display: flex;
            flex-wrap: wrap;
            gap: 0.75rem;
            margin-bottom: 2rem;

            .benefit-tag {
              display: flex;
              align-items: center;
              gap: 0.5rem;
              padding: 0.5rem 1rem;
              background: rgba(102, 126, 234, 0.1);
              border-radius: 20px;
              font-size: 0.9rem;
              color: var(--primary-color);
              border: 1px solid rgba(102, 126, 234, 0.2);
            }
          }

          .job-cta {
            display: flex;
            gap: 1rem;
            justify-content: flex-end;
            flex-wrap: wrap;

            .apply-btn {
              background: var(--primary-gradient);
              color: white;
            }

            .share-btn {
              border-color: var(--primary-color);
              color: var(--primary-color);
            }
          }
        }
      }
    }

    .no-jobs {
      text-align: center;
      padding: 4rem 2rem;
      color: #666;

      h3 {
        margin: 1rem 0 0.5rem 0;
        color: #333;
      }

      p {
        margin: 0;
      }
    }
  }

  .culture-section {
    background: linear-gradient(135deg, #f8f9fa 0%, #e9ecef 100%);

    .culture-content {
      .section-title {
        font-size: 2.5rem;
        font-weight: 700;
        color: #333;
        margin-bottom: 1.5rem;
      }

      .culture-description {
        font-size: 1.1rem;
        color: #666;
        line-height: 1.6;
        margin-bottom: 2rem;
      }

      .culture-values {
        .value-item {
          display: flex;
          align-items: flex-start;
          gap: 1rem;
          margin-bottom: 2rem;

          .value-icon {
            flex-shrink: 0;
            margin-top: 0.25rem;
          }

          .value-content {
            .value-title {
              font-size: 1.1rem;
              font-weight: 600;
              color: #333;
              margin-bottom: 0.5rem;
            }

            .value-description {
              color: #666;
              line-height: 1.5;
            }
          }
        }
      }
    }

    .culture-image {
      .culture-img {
        border-radius: 16px;
        box-shadow: 0 20px 40px rgba(0, 0, 0, 0.1);
      }
    }
  }

  .application-modal {
    ::v-deep .v-overlay__content {
      max-width: 600px;
      width: 90%;
    }

    ::v-deep .v-card {
      border-radius: 15px !important;
      overflow: hidden !important;
      max-height: 85vh !important;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3) !important;
    }

    .application-card {
      border-radius: 15px;
      overflow: hidden;
      max-height: 85vh;
      display: flex;
      flex-direction: column;
      box-shadow: 0 20px 60px rgba(0, 0, 0, 0.3);
      animation: slideDown 0.3s ease;
      background: white;
      padding: 0 !important;

      .modal-header {
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        padding: 2rem;
        border-radius: 15px 15px 0 0;
        position: relative;

        .header-content {
          .modal-title {
            margin: 0;
            font-size: 1.8rem;
            font-weight: 600;
          }

          .modal-location {
            margin: 0.5rem 0 0 0;
            opacity: 0.9;
            font-size: 1rem;
          }
        }

        .close-modal {
          position: absolute;
          right: 1.5rem;
          top: 1.5rem;
          color: white;
          font-size: 2rem;
          font-weight: bold;
          cursor: pointer;
          background: none;
          border: none;
          width: 40px;
          height: 40px;
          display: flex;
          align-items: center;
          justify-content: center;
          border-radius: 50%;
          transition: all 0.3s;

          &:hover {
            background: rgba(255, 255, 255, 0.2);
            transform: rotate(90deg);
          }
        }
      }

      .modal-body {
        padding: 2rem;
        overflow-y: auto;
        flex: 1;

        .application-form {
          .form-group {
            margin-bottom: 1.5rem;

            label {
              display: block;
              margin-bottom: 0.5rem;
              font-weight: 600;
              color: #333;
              font-size: 0.95rem;
            }

            .form-input,
            .form-textarea {
              width: 100%;
              padding: 0.8rem;
              border: 2px solid #e0e0e0 !important;
              border-radius: 8px;
              font-size: 1rem;
              transition: border-color 0.3s;
              font-family: inherit;
              box-sizing: border-box;
              background: white;

              &:focus {
                outline: none;
                border-color: #667eea !important;
                box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
              }

              &::placeholder {
                color: #999;
              }

              &.error {
                border-color: #dc3545 !important;
                background-color: #fff5f5 !important;
                color: #dc3545 !important;

                &:focus {
                  border-color: #dc3545 !important;
                  box-shadow: 0 0 0 3px rgba(220, 53, 69, 0.15) !important;
                }
              }
            }

            .error-message {
              display: block;
              color: #e74c3c !important;
              font-size: 0.875rem !important;
              margin-top: 0.5rem !important;
              font-weight: 400 !important;
              line-height: 1.4 !important;
              padding-left: 2px !important;
            }

            .form-textarea {
              min-height: 120px;
              resize: vertical;
              line-height: 1.5;
            }

            .file-upload-area {
              border: 2px dashed #667eea;
              border-radius: 10px;
              padding: 2rem;
              text-align: center;
              background: #f8f9ff;
              transition: all 0.3s;
              cursor: pointer;

              &:hover {
                border-color: #764ba2;
                background: #f0f2ff;
              }

              &.dragover {
                border-color: #764ba2;
                background: #e8ebff;
                transform: scale(1.02);
              }

              .file-upload-icon {
                font-size: 3rem;
                margin-bottom: 1rem;
              }

              p {
                color: #667eea;
                font-weight: 600;
                margin-bottom: 0.5rem;
              }

              small {
                color: #666;
                display: block;
              }
            }

            .file-upload-input {
              display: none;
            }

            .uploaded-file {
              display: none;
              background: #e8f5e9;
              padding: 1rem;
              border-radius: 8px;
              margin-top: 1rem;
              align-items: center;
              gap: 0.5rem;

              &.show {
                display: flex;
              }

              span {
                flex: 1;
                color: #2e7d32;
                font-weight: 500;
              }

              .remove-file {
                background: #f44336;
                color: white;
                border: none;
                padding: 0.3rem 0.8rem;
                border-radius: 5px;
                cursor: pointer;
                font-size: 0.9rem;
                transition: all 0.3s;

                &:hover {
                  background: #d32f2f;
                }
              }
            }
          }

          .submit-btn {
            background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
            color: white;
            padding: 1rem 3rem;
            border: none;
            border-radius: 30px;
            font-size: 1.1rem;
            font-weight: 600;
            cursor: pointer;
            transition: all 0.3s;
            width: 100%;

            &:hover:not(:disabled) {
              transform: translateY(-3px);
              box-shadow: 0 15px 30px rgba(102, 126, 234, 0.4);
            }

            &:disabled {
              opacity: 0.6;
              cursor: not-allowed;
            }
          }
        }
      }
    }
  }

  @keyframes slideDown {
    from {
      transform: translateY(-50px);
      opacity: 0;
    }
    to {
      transform: translateY(0);
      opacity: 1;
    }
  }
}

@keyframes float {
  0%, 100% {
    transform: translateY(0px);
  }
  50% {
    transform: translateY(-20px);
  }
}

// Responsive Design
@media (max-width: 768px) {
  .careers-page {
    .page-header {
      .hero-content {
        .hero-stats {
          flex-direction: column;
          gap: 1.5rem;

          .stat-item {
            .stat-number {
              font-size: 2rem;
            }
          }
        }
      }
    }

    .why-join-section {
      .benefits-grid {
        .benefit-card {
          padding: 1.5rem;
        }
      }
    }

    .openings-section {
      .job-listings {
        .job-card {
          .job-header {
            flex-direction: column;
            align-items: flex-start;
            gap: 1rem;

            .job-info {
              width: 100%;
            }

            .job-actions {
              align-self: flex-end;
            }
          }

          .job-details {
            .job-cta {
              flex-direction: column;

              .apply-btn,
              .share-btn {
                width: 100%;
              }
            }
          }
        }
      }
    }

    .culture-section {
      .culture-content {
        margin-bottom: 2rem;
      }
    }

  }
}
</style>
