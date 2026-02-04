<template>
  <div>
    <p v-if="label" class="mb-2">
      {{ label }}
    </p>

    <label
      v-if="max && datas.length < max"
      role="button"
      class="image-button mb-0"
      :style="addStyle"
      :class="[addClass, variant, { 'is-invalid-file': error },{ 'dragging-style': isDragging }]"
      :for="name"
      @dragover.prevent="onDragOver"
      @dragleave="onDragLeave"
      @drop.prevent="onDrop"
    >
      <div>
        <IconPlusCircle color="#52af9c" />
        <span class="text-secondary">{{ placeholder }}</span>
        <p class="drag-drop-label">Drop files here or click to browse</p>
      </div>
    </label>
    <input
      :id="name"
      ref="inputFile"
      :disabled="disabled"
      :name="name"
      type="file"
      :multiple="multiple"
      class="d-none"
      :accept="accept"
      @change="onUploadFile"
    >
    <small v-if="helper" class="form-text text-muted">{{ helper }}</small>
    <small v-if="error" class="text-danger ml-2">{{ error }}</small>
  </div>
</template>

<script>
import IconPlusCircle from 'components/icon/plus-circle.vue'
export default {
  name: 'InputFile',
  components: {
    IconPlusCircle
  },
  props: {
    name: {
      type: String,
      default: ''
    },
    accept: {
      type: String,
      default: ''
    },
    label: {
      type: String,
      default: ''
    },
    helper: {
      type: String,
      default: ''
    },
    file: {
      type: String,
      default: ''
    },
    variant: {
      type: String,
      default: 'long'
    },
    placeholder: {
      type: String,
      default: ''
    },
    addClass: {
      type: String,
      default: ''
    },
    addStyle: {
      type: Object,
      default: () => {}
    },
    error: {
      type: String,
      default: ''
    },
    max: {
      type: Number,
      default: 1
    },
    disabled: {
      type: Boolean,
      default: false
    },
    multiple: {
      type: Boolean,
      default: false
    },
    datas: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      isDragging: false
    }
  },
  methods: {
    onUploadFile (e) {
      this.$emit('onUploadFile', e)
    },
    onDragOver () {
      this.isDragging = true
    },
    onDragLeave () {
      this.isDragging = false
    },
    onDrop (e) {
      const files = e.dataTransfer?.files
      if (!files || files.length === 0) { return }

      const dataTransfer = new DataTransfer()
      for (let i = 0; i < files.length; i++) {
        dataTransfer.items.add(files[i])
      }

      this.$refs.inputFile.files = dataTransfer.files

      const event = new Event('change', { bubbles: true })
      this.$refs.inputFile.dispatchEvent(event)
      this.isDragging = false
    }
  }
}
</script>
<style>
.is-invalid-file {
  border-color: red !important;
}
.image-button {
  border-style: dashed;
  border-color: #52af9c;
  color: #52af9c;
  border-width: 2px;
  border-radius: 10px;
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 10px;
  padding: 10px 0;
  text-align: center;
  min-width: 150px;
  min-height: 180px;
  padding-top: 32px;
}
.drag-drop-label{
  color: #707684;
  font-size: 14px;
  padding-top: 12px;
}
.square {
  width: 150px;
  height: 150px;
}
.long {
  width: 100%;
}
.dragging-style{
  background-color: rgb(223, 249, 249)
}

</style>
