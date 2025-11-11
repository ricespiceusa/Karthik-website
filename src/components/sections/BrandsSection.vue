<template>
  <section class="brands-section py-8">
    <v-container>
      <v-row class="justify-center text-center">
        <v-col cols="12" class="mb-4">
          <h3 class="brands-title">Our Trusted Clients</h3>
        </v-col>
      </v-row>

      <v-row class="justify-center">
        <v-col cols="12">
          <v-slide-group
            show-arrows="hover"
            class="brands-slider"
          >
            <v-slide-group-item
              v-for="brand in brands"
              :key="brand.id"
            >
              <div class="brand-item">
                <v-img
                  :src="brand.logo"
                  height="60"
                  contain
                  class="brand-logo"
                />
              </div>
            </v-slide-group-item>
          </v-slide-group>
        </v-col>
      </v-row>
    </v-container>
  </section>
</template>

<script>
export default {
  name: 'BrandsSection',
  data() {
    return {
      brands: [
        { id: 1, logo: '/images/brand/br-tbl-7-1.png', name: 'Brand 1' },
        { id: 2, logo: '/images/brand/br-tbl-7-2.png', name: 'Brand 2' },
        { id: 3, logo: '/images/brand/br-tbl-7-3.png', name: 'Brand 3' },
        { id: 4, logo: '/images/brand/br-tbl-7-4.png', name: 'Brand 4' },
        { id: 5, logo: '/images/brand/br-tbl-7-5.png', name: 'Brand 5' },
        { id: 6, logo: '/images/brand/br-tbl-7-1.png', name: 'Brand 6' }
      ]
    }
  }
}
</script>

<style lang="scss" scoped>
.brands-section {
  background: #f8f9fa;
  border-top: 1px solid rgba(0, 0, 0, 0.1);

  .brands-title {
    font-size: 1.25rem;
    font-weight: 600;
    color: #333;
    margin-bottom: 2rem;
  }

  .brands-slider {
    .brand-item {
      padding: 1rem 2rem;
      display: flex;
      align-items: center;
      justify-content: center;
      min-width: 150px;

      .brand-logo {
        filter: grayscale(100%);
        opacity: 0.7;
        transition: all 0.3s ease;

        &:hover {
          filter: grayscale(0%);
          opacity: 1;
          transform: scale(1.1);
        }
      }
    }
  }
}

@media (max-width: 768px) {
  .brands-section {
    .brands-slider .brand-item {
      padding: 1rem;
      min-width: 120px;
    }
  }
}
</style>
