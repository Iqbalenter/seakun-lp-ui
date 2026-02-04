<template>
  <div v-if="show" id="toastsContainerTopRight" class="toasts-top-right fixed notifier">
    <div class="toast fade" :class="[{'show' : show},`${color}`]" role="alert" aria-live="assertive" aria-atomic="true">
      <div class="toast-header">
        <strong class="mr-auto">{{ title }}</strong><button data-dismiss="toast" type="button" class="ml-2 mb-1 close" aria-label="Close" />
      </div><div class="toast-body">
        {{ message }}
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Snackbar',
  data () {
    return {
      show: false,
      message: '',
      color: '',
      title: ''
    }
  },
  created () {
    this.$store.subscribe((mutation, state) => {
      if (mutation.type === 'Snackbar/showMessage') {
        this.title = state.Snackbar.title
        this.message = state.Snackbar.content
        this.color = state.Snackbar.color
        this.show = true
        this.hideToast()
      }
    })
  },
  methods: {
    hideToast () {
      if (this.show) {
        setTimeout(function () { this.show = false }.bind(this), 5000)
      }
    }
  }
}
</script>

<style>
.notifier {
  z-index: 1050;
}
</style>
