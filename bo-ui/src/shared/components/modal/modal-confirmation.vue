<template>
  <transition v-if="isShow" name="modal-seakun">
    <div ref="popup" class="modal-seakun modal-scrollbar-measure">
      <div v-if="isShow" class="modal-seakun modal-backdrop fade show" />
      <div class="modal fade show" :class="{'d-block' : isShow}" aria-modal="true">
        <div class="modal-dialog modal-dialog-centered modal-dialog-scrollable" :class="[size]">
          <div class="modal-content">
            <div class="modal-header">
              <h4 class="modal-title">
                {{ title }}
              </h4>
              <button type="button" class="close" @click="_cancel">
                <span aria-hidden="true">×</span>
              </button>
            </div>
            <div class="modal-body">
              {{ message }}
            </div>
            <div class="modal-footer justify-content-between">
              <button type="button" class="btn btn-default" data-dismiss="modal" @click="_cancel">
                {{ cancelButton ? cancelButton : "Cancel" }}
              </button>
              <SwipeButton v-if="isDanger" :confirm-label="okButton" @click="_confirm" />
              <button v-else type="button" class="btn btn-primary" @click="_confirm">
                {{ okButton ? okButton : "Oke" }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
import SwipeButton from 'components/button/swipe-button'
export default {
  name: 'Modal',
  components: {
    SwipeButton
  },
  props: {
    size: {
      type: String,
      default: ''
    }
    // title: {
    //   type: String,
    //   default: ''
    // }
  },

  data: () => ({
    title: undefined,
    message: undefined, // Main text content
    okButton: undefined, // Text for confirm button; leave it empty because we don't know what we're using it for
    cancelButton: undefined, // text for cancel button
    resolvePromise: undefined,
    rejectPromise: undefined,
    isShow: false,
    isDanger: false
  }),
  methods: {
    show (opts = {}) {
      this.title = opts.title
      this.message = opts.message
      this.okButton = opts.okButton
      this.cancelButton = opts.cancelButton
      this.isShow = true
      this.isDanger = opts.isDanger
      if (opts.cancelButton) {
        this.cancelButton = opts.cancelButton
      }

      return new Promise((resolve, reject) => {
        this.resolvePromise = resolve
        this.rejectPromise = reject
      })
    },

    _confirm () {
      this.isShow = false
      this.resolvePromise(true)
    },

    _cancel () {
      this.isShow = false
      this.resolvePromise(false)
    }
    // onClose () {
    //   this.$emit('onClose')
    // }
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
