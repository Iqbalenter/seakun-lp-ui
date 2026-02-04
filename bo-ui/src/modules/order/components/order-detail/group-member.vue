<template>
  <div>
    <ul />
  </div>
</template>

<script>

export default {
  name: 'ModalCreat',
  components: {
  },
  props: {
    showModal: {
      type: Boolean,
      default: false
    },
    availableAccountProvider: {
      type: Object,
      default: () => ({})
    }
  },
  data: () => ({
    name: '',
    suffix: '',
    isActive: false
  }),
  methods: {
    onCloseModal () {
      this.$emit('onCloseModal')
    },
    onSelectAccount (item, uid) {
      this.$emit('onSelectAccount', item, uid)
    }
  }
}
</script>

<style>

</style>
