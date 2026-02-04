<template>
  <transition v-if="showModal" name="modal-activity">
    <div class="popup-activity shadow">
      <div class="d-flex justify-content-between w-100 py-1 pl-1">
        <h5 class="text-black">
          My Activity
        </h5>
        <button type="button" class="close mb-2" @click="onClose">
          <span aria-hidden="true">×</span>
        </button>
      </div>
      <div class="text-black p-1 activity-list">
        <div v-for="(activity,idx) in activityList" :key="activity + idx" class="activity-item">
          {{ activity }}
        </div>
      </div>
    </div>
  </transition>
</template>

<script>
export default {
  name: 'ModalActivityTracker',
  props: {
    showModal: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      activityList: []
    }
  },
  watch: {
    showModal: {
      handler (newVal) {
        if (newVal) {
          this.activityList = this.$activityTracker.get()
        }
      },
      immediate: true
    }
  },
  methods: {
    onClose () {
      this.$emit('onClose')
    },
    clickCopyHandler (value) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          },
          err => console.error(err)
        )
      } else {
        this.fallbackCopyText(value)
      }
    },
    fallbackCopyText (value) {
      const textArea = document.createElement('textarea')
      textArea.value = value

      // Avoid scrolling to bottom
      textArea.style.top = '0'
      textArea.style.left = '0'
      textArea.style.position = 'fixed'

      document.body.appendChild(textArea)
      textArea.focus()
      textArea.select()

      try {
        const successful = document.execCommand('copy')
        if (successful) {
          this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    }
  }
}
</script>

<style lang="scss" scoped>
.activity-item {
    border-radius: 10px;
    background-color: #f4f9f8;
    padding: 8px;
    margin-bottom: 8px;
}
.popup-activity {
  background-color: white;
  position: fixed;
  padding: 10px;
  border-radius: 10px;
  width: 400px;
  top: 120px;
  right: 20px;
  z-index: 1050;
//   max-height: 70%;
//   overflow-y: hidden;
}
.activity-list {
  max-height: 70vh;
  overflow-y: auto;
}

.modal-activity-enter-active, .modal-activity-leave-active {
  transition: all .3s
}
.modal-activity-enter, .modal-activity-leave-to {
  opacity: 0;
  right: -500px;
}
</style>
