<template>
  <div>
    <p :for="name">
      {{ label }}
    </p>

    <div class="custom-file">
      <input id="customFile" type="file" :accept="accept" class="custom-file-input" @change="previewFiles">
      <label class="custom-file-label"  for="customFile">Choose file</label>
    </div>
  </div>
</template>

<script>
export default {
  name: 'Input',
  props: {
    name: {
      type: String,
      default: ''
    },
    label: {
      type: String,
      default: ''
    },
    accept: {
      type: String,
      default: ''
    },
    placeholder: {
      type: String,
      default: ''
    },
    maxSize: {
      type: Number,
      default: null
    },
    error: {
      type: String,
      default: ''
    },
    disabled: {
      type: Boolean,
      default: false
    },
    value: {
      type: String,
      default: ''
    }
  },
  data: () => ({
    currentValue: ''
  }),
  methods: {
    previewFiles (e) {
      this.$emit('onUploadImage', e.target.files)
    }
  }
}
</script>
