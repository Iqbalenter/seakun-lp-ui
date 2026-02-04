<template>
  <div>
    <div class="w-100 border rounded-lg p-0" style="min-height: calc(100vh - 50px);">
      <div id="editorjs" />
    </div>
  </div>
</template>

<script>
export default {
  name: 'Editor',
  props: {
    content: {
      type: Object,
      default: () => null
    }
  },
  data () {
    return {
      editor: null,
      blogContent: null
    }
  },
  watch: {
    content: {
      handler (value) {
        this.blogContent = value
        if (value) {
          this.updateEditor(this.blogContent)
        }
      },
      immediate: true
    }
  },
  async mounted () {
    const editorOptions = {
      id: 'editorjs',
      data: this.blogContent,
      onChange: this.onChange
    }
    this.editor = this.$editor(editorOptions)
    await this.editor.isReady
  },
  methods: {
    async updateEditor (data) {
      if (data) {
        await this.editor.render(data)
      }
    },
    setBlogContent (value) {
      this.blogContent = value
    },
    async onChange () {
      try {
        const updatedData = await this.editor.save()
        this.$emit('updateContent', updatedData)
      } catch (error) {
        console.log('Saving failed: ', error)
      }
    }
  }
}
</script>

<style>
.codex-editor {
  padding: 20px !important;
  padding-left: 70px !important;
  padding-bottom: 150px !important;
  overflow: hidden !important;
}
.codex-editor__redactor {
  padding-bottom: 30px !important;
  padding-left: 0 !important;
  padding-right: 0 !important;
}
.ce-toolbar {
  left: 70px !important;
  right: 100% !important;
}
.ce-block__content {
  max-width: 100% !important;
}
</style>
