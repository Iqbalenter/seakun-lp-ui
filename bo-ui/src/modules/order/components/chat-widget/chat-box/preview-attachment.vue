<template>
  <div class="preview__wrapper">
    <div class="btn--close" @click="handleClose">
      <svg width="28" height="28" viewBox="0 0 28 28" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect width="28" height="28" rx="14" fill="black" fill-opacity="0.3" />
        <path d="M9.83398 9.83398L18.1673 18.1673M9.83398 18.1673L18.1673 9.83398" stroke="white" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" />
      </svg>
    </div>
    <div v-if="previewType == 'image'" class="flex--center">
      <img :src="previewUrl" alt="preview" class="preview__image">
    </div>
    <div v-else-if=" previewType =='video' " class="flex--center">
      <video :src="previewUrl" controls class="preview__video" />
    </div>
    <div v-else-if="previewType === 'pdf'" class="flex--center">
      <object :data="previewUrl" type="application/pdf" width="80%" height="300">
        <embed :src="previewUrl" type="application/pdf">
      </object>
    </div>
    <div v-else class="flex--center">
      No preview available
    </div>
  </div>
</template>

<script>
import { mapGetters, mapMutations } from 'vuex'
export default {
  data () {
    return {
      previewUrl: '',
      previewType: ''
    }
  },
  computed: {
    ...mapGetters({
      getFileAttachment: 'chatWidget/getFileAttachment'
    })
  },
  watch: {
    getFileAttachment: {
      immediate: true,
      handler (newFile) {
        this.previewFile(newFile)
      }
    }
  },
  methods: {
    ...mapMutations({
      SET_ATTACHMENT_FILE: 'chatWidget/SET_ATTACHMENT_FILE'
    }),
    previewFile (newFile) {
      const file = newFile || this.getFileAttachment()

      if (file) {
        if (file.type.startsWith('image/')) {
          this.previewType = 'image'
        } else if (file.type.startsWith('video/')) {
          this.previewType = 'video'
        } else if (file.type === 'application/pdf') {
          this.previewType = 'pdf'
        } else {
          this.previewType = null
        }

        this.readFile(file)
          .then((result) => {
            this.previewUrl = result
          })
          .catch((error) => {
            console.error('Error reading file:', error)
            this.previewUrl = null
          })
      } else {
        this.previewUrl = null
        this.SET_ATTACHMENT_FILE(null)
      }
    },
    readFile (file) {
      return new Promise((resolve, reject) => {
        const reader = new FileReader()
        reader.onload = (e) => {
          resolve(e.target.result)
        }
        reader.onerror = (e) => {
          reject(e)
        }
        reader.readAsDataURL(file)
      })
    },
    handleClose () {
      this.SET_ATTACHMENT_FILE(null)
      this.previewUrl = ''
      this.previewType = ''
      this.$emit('resetFile')
    }
  }
}
</script>

<style lang="scss" scoped>
*{
  margin: 0;
  padding: 0;
}
.preview__wrapper{
  background-color: #EDFFFA;
  border: 1px solid #00BA88;
  border-radius: 5px;
  position: relative;
}
.preview__image{
  width: auto;
  height: auto;
  max-width: 350px;
  max-height: 350px;
  object-fit: contain;
}
.flex--center{
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 12px 0;
}
.btn--close{
  position: absolute;
  top: 12px;
  left: 12px;
  cursor: pointer;
  z-index: 10;
}
.preview__video{
  margin: 0 auto;
  width: auto;
  max-height: 40vh;
}
</style>
