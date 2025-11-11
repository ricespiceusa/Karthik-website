<template>
  <v-fab
    v-if="showButton"
    icon="mdi-chevron-up"
    color="primary"
    size="large"
    fixed
    bottom
    right
    class="scroll-to-top"
    @click="scrollToTop"
  />
</template>

<script>
export default {
  name: 'ScrollToTop',
  data() {
    return {
      showButton: false
    }
  },
  mounted() {
    window.addEventListener('scroll', this.handleScroll)
  },
  beforeUnmount() {
    window.removeEventListener('scroll', this.handleScroll)
  },
  methods: {
    handleScroll() {
      this.showButton = window.scrollY > 300
    },
    scrollToTop() {
      window.scrollTo({
        top: 0,
        behavior: 'smooth'
      })
    }
  }
}
</script>

<style lang="scss" scoped>
.scroll-to-top {
  z-index: 1000;
  transition: all 0.3s ease;

  &:hover {
    transform: translateY(-2px);
  }
}
</style>
