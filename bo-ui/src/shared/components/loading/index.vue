<template>
  <transition v-if="isShow" name="modal-seakun">
    <div class="modal-seakun">
      <div v-if="isShow" class="modal-seakun modal-backdrop fade show" />
      <div class="modal fade show" :class="{'show-loading' : isShow}" aria-modal="true">
        <div class="spinner-border text-primary" role="status">
          <span class="sr-only">Loading...</span>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'Modal',

  data: () => ({
    isShow: false
  }),
  created () {
    this.$store.subscribe((mutation, state) => {
      if (mutation.type === 'Loading/showLoading') {
        this.isShow = true
      }

      if (mutation.type === 'Loading/hideLoading') {
        this.isShow = false
      }
    })
  },
  methods: {
    onClose () {
      this.$emit('onClose')
    }
  }

}
</script>

<style lang="scss" scoped>
.modal-seakun{
    position: fixed;
    top: 0;
    left: 0;
    z-index: 1049;
    width: 100%;
    height: 100%;
    overflow: hidden;
    outline: 0;
}
.modal-seakun-enter-active, .modal-seakun-leave-active {
  transition: opacity .5s
}
.modal-seakun-enter, .modal-seakun-leave-to {
  opacity: 0
}
.show-loading {
        display: flex !important;
    justify-content: center;
    align-items: center;
}
.spinner-border {
    display: flex;
    justify-content: center;
    width:4rem;
    height: 4rem;
    border: 0.50em solid currentColor;
    border-right-color: transparent;
}
</style>
