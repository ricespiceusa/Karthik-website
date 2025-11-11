<template>
  <section class="blog-section py-16">
    <v-container>
      <v-row class="justify-center text-center mb-12">
        <v-col cols="12" md="8">
          <div class="section-subtitle mb-4">
            <v-chip
              color="primary"
              variant="outlined"
              class="subtitle-chip"
            >
              <v-icon start>mdi-newspaper</v-icon>
              OUR LARGEST BLOG
            </v-chip>
          </div>

          <h2 class="section-title mb-4">
            Latest News From The Blog & Article
          </h2>
        </v-col>
      </v-row>

      <v-row>
        <v-col cols="12" md="6" class="mb-6">
          <v-card class="blog-card featured" elevation="4">
            <v-img
              src="/images/blog/blog-tb7-1.png"
              height="300"
              cover
              class="blog-image"
            />
            <v-card-text class="pa-6">
              <div class="blog-meta mb-3">
                <v-chip size="small" color="primary" variant="outlined" class="me-2">
                  25 JUNE, 2024
                </v-chip>
                <span class="text-caption text-secondary">POST BY: ADMIN</span>
              </div>
              <h3 class="blog-title mb-4">
                Inside hutch's playbook for crafting future centric digital experiences
              </h3>
              <v-btn
                variant="text"
                color="primary"
                class="blog-link pa-0"
                to="/blog-details"
              >
                Read Details
                <v-icon end size="small">mdi-arrow-right</v-icon>
              </v-btn>
            </v-card-text>
          </v-card>
        </v-col>

        <v-col cols="12" md="6">
          <v-row>
            <v-col cols="12" class="mb-6">
              <v-card class="blog-card secondary" elevation="4">
                <v-row no-gutters>
                  <v-col cols="6">
                    <v-img
                      src="/images/blog/blog-tb7-2.png"
                      height="200"
                      cover
                      class="blog-image"
                    />
                  </v-col>
                  <v-col cols="6">
                    <v-card-text class="pa-4">
                      <div class="blog-meta mb-2">
                        <span class="text-caption">25 JUNE, 2024</span><br>
                        <span class="text-caption text-secondary">POST BY: ADMIN</span>
                      </div>
                      <h4 class="blog-title-small mb-3">
                        Web Design agency ensures your website rises to the top of search rankings
                      </h4>
                      <v-btn
                        variant="text"
                        color="primary"
                        class="blog-link pa-0"
                        to="/blog-details"
                      >
                        Read Details
                        <v-icon end size="small">mdi-arrow-right</v-icon>
                      </v-btn>
                    </v-card-text>
                  </v-col>
                </v-row>
              </v-card>
            </v-col>

            <v-col cols="12">
              <v-card class="blog-card secondary" elevation="4">
                <v-row no-gutters>
                  <v-col cols="6">
                    <v-img
                      src="/images/blog/blog-tb7-3.png"
                      height="200"
                      cover
                      class="blog-image"
                    />
                  </v-col>
                  <v-col cols="6">
                    <v-card-text class="pa-4">
                      <div class="blog-meta mb-2">
                        <span class="text-caption">25 JUNE, 2024</span><br>
                        <span class="text-caption text-secondary">POST BY: ADMIN</span>
                      </div>
                      <h4 class="blog-title-small mb-3">
                        Strategies For Effective Web Design By Our Agency
                      </h4>
                      <v-btn
                        variant="text"
                        color="primary"
                        class="blog-link pa-0"
                        to="/blog-details"
                      >
                        Read Details
                        <v-icon end size="small">mdi-arrow-right</v-icon>
                      </v-btn>
                    </v-card-text>
                  </v-col>
                </v-row>
              </v-card>
            </v-col>
          </v-row>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script>
export default {
  name: 'BlogSection'
}
</script>

<style lang="scss" scoped>
.blog-section {
  background: linear-gradient(135deg, #f8f9fa 0%, #ffffff 100%);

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

  .blog-card {
    border-radius: 12px;
    overflow: hidden;
    transition: transform 0.3s ease;

    &:hover {
      transform: translateY(-4px);
    }

    &.featured {
      .blog-image {
        border-radius: 12px 12px 0 0;
      }
    }

    &.secondary {
      height: 200px;

      .blog-image {
        border-radius: 0;
      }
    }

    .blog-meta {
      .v-chip {
        font-size: 0.75rem;
        height: 24px;
      }
    }

    .blog-title {
      font-size: 1.25rem;
      font-weight: 600;
      color: #333;
      line-height: 1.4;
    }

    .blog-title-small {
      font-size: 1rem;
      font-weight: 600;
      color: #333;
      line-height: 1.4;
    }

    .blog-link {
      font-weight: 600;
      text-transform: none;
      padding: 0 !important;
      min-height: auto !important;
      height: auto !important;

      .v-btn__content {
        justify-content: flex-start;
      }
    }
  }
}

@media (max-width: 768px) {
  .blog-section {
    .blog-card.featured {
      margin-bottom: 2rem;
    }

    .blog-card.secondary {
      height: auto;
      margin-bottom: 2rem;
    }
  }
}
</style>
