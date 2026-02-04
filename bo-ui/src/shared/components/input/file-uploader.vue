<template>
  <div>
    <p v-if="label" class="mb-2">
      {{ label }}
    </p>

    <!-- FILE PREVIEW + DELETE -->
    <div v-if="hasFile" class="file-preview-wrapper">
      <!-- Single file mode -->
      <div v-if="!multiple" class="file__wrapper">
        <p class="file__name">
          {{ value.name }}
        </p>
        <img
          src="../../../shared/assets/images/icon/trash.svg"
          alt="trash"
          class="file__delete"
          @click="clearSingle"
        >
      </div>

      <!-- Multiple file mode -->
      <div v-else>
        <div
          v-for="(f, i) in value"
          :key="i"
          class="file__wrapper"
        >
          <p class="file__name">
            {{ f.name }}
          </p>
          <img
            src="../../../shared/assets/images/icon/trash.svg"
            alt="trash"
            class="file__delete"
            @click="clearMultiple(i)"
          >
        </div>
      </div>
    </div>

    <!-- ADD FILE (BUTTON AREA) -->
    <label
      v-if="canAddMore"
      role="button"
      class="image-button mb-0"
      :style="addStyle"
      :class="[addClass, variant, { 'is-invalid-file': error }, { 'dragging-style': isDragging }]"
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
  name: 'BaseFileUploader',

  components: { IconPlusCircle },

  props: {
    value: {
      type: [File, Array],
      default: null
    },
    name: { type: String, default: '' },
    accept: { type: String, default: '' },
    label: { type: String, default: '' },
    helper: { type: String, default: '' },
    variant: {
      type: String,
      default: 'long'
    },
    placeholder: { type: String, default: '' },
    addClass: { type: String, default: '' },
    addStyle: { type: Object, default: () => {} },
    error: { type: String, default: '' },
    max: {
      type: Number,
      default: 1
    },
    disabled: Boolean,
    multiple: Boolean
  },

  data () {
    return {
      isDragging: false
    }
  },

  computed: {
    hasFile () {
      if (this.multiple) {
        return Array.isArray(this.value) && this.value.length > 0
      }
      return this.value instanceof File
    },
    canAddMore () {
      if (!this.multiple && this.value) { return false }
      if (this.multiple && Array.isArray(this.value)) {
        return this.value.length < this.max
      }
      return true
    }
  },

  methods: {
    emitFiles (files) {
      if (this.multiple) {
        this.$emit('input', files)
      } else {
        this.$emit('input', files[0] || null)
      }
    },

    onUploadFile (e) {
      const files = this.multiple
        ? Array.from(e.target.files)
        : [e.target.files[0]]

      let newFiles = []

      if (this.multiple) {
        // append to existing
        newFiles = [...(this.value || []), ...files]
      } else {
        newFiles = files
      }

      this.emitFiles(newFiles)
    },

    onDragOver () {
      this.isDragging = true
    },
    onDragLeave () {
      this.isDragging = false
    },

    onDrop (e) {
      const files = Array.from(e.dataTransfer.files)
      if (!files.length) { return }

      const newFiles = this.multiple
        ? [...(this.value || []), ...files]
        : [files[0]]

      this.emitFiles(newFiles)
      this.isDragging = false
    },

    // --- DELETE FEATURE ---
    clearSingle () {
      this.$emit('input', null)
      this.$refs.inputFile.value = null
    },

    clearMultiple (index) {
      const updated = this.value.filter((_, i) => i !== index)
      this.$emit('input', updated)
      this.$refs.inputFile.value = null
    }
  }
}
</script>

<style>
.file__wrapper {
  display: flex;
  justify-content: space-between;
  background: #f7f8fa;
  border-radius: 8px;
  padding: 10px 12px;
  margin-bottom: 8px;
  align-items: center;
}

.file__name {
  font-size: 14px;
  color: #333;
}

.file__delete {
  cursor: pointer;
  width: 19px;
}
.file__wrapper {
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
}
.file__name {
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0;
  margin: 0;
}
</style>
