<template>
  <transition v-if="isShow">
    <div class="modal-seakun modal-scrollbar-measure">
      <div v-if="isShow" class="modal-seakun modal-backdrop fade show" />
      <div class="modal fade show" :class="{'d-block' : isShow}" aria-modal="true">
        <div class="modal-dialog modal-dialog-centered  modal-dialog-scrollable" :class="[size]">
          <div class="modal-content">
            <div class="modal-header text-center">
              <h4 class="modal-title ">
                {{ title }}
              </h4>
              <button type="button" class="close" @click="onClose">
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div class="modal-body">
              <slot />
            </div>
            <div v-if="$slots['modal-footer']" class="modal-footer">
              <slot name="modal-footer" />
            </div>
          </div>
          <!-- /.modal-content -->
        </div>
        <!-- /.modal-dialog -->
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'Modal',
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    size: {
      type: String,
      default: ''
    },
    title: {
      type: String,
      default: ''
    }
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
.modal-content {
    border-radius: 20px;
}
</style>
