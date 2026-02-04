<template>
  <div class="preview__container" @click="handleContainerClick">
    <div class="preview__wrapper">
      <header ref="headerRef" class="header__preview">
        <div class="flex--center">
          <p>{{ previewData.senderName }}</p>
          <div class="line" />
          <p>{{ previewData.isEmployee === 1 ?'Admin' :'Customer' }}</p>
        </div>
        <div class="preview__option">
          <!-- download button -->

          <a :href="previewData.message" :download="`${previewData.senderName}`" style="cursor: pointer;">
            <svg
              width="22"
              height="18"
              viewBox="0 0 22 18"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path fill-rule="evenodd" clip-rule="evenodd" d="M12.198 8.15V1C12.198 0.734783 12.0716 0.48043 11.8466 0.292893C11.6215 0.105357 11.3163 0 10.998 0C10.6798 0 10.3746 0.105357 10.1495 0.292893C9.92447 0.48043 9.79804 0.734783 9.79804 1V8.15L7.13404 5.374C7.03749 5.2669 6.91611 5.17706 6.7771 5.10981C6.63809 5.04256 6.48428 4.99926 6.3248 4.9825C6.16533 4.96573 6.00343 4.97584 5.84873 5.01221C5.69404 5.04859 5.54968 5.11049 5.42424 5.19425C5.2988 5.27801 5.19484 5.38192 5.11851 5.4998C5.04219 5.61769 4.99507 5.74716 4.97994 5.88051C4.96481 6.01387 4.98198 6.1484 5.03044 6.27611C5.0789 6.40383 5.15766 6.52213 5.26204 6.624L10.062 11.624C10.1745 11.7408 10.317 11.8351 10.479 11.8998C10.641 11.9646 10.8184 11.9982 10.998 11.9982C11.1777 11.9982 11.3551 11.9646 11.5171 11.8998C11.6791 11.8351 11.8216 11.7408 11.934 11.624L16.734 6.624C16.8384 6.52213 16.9172 6.40383 16.9656 6.27611C17.0141 6.1484 17.0313 6.01387 17.0161 5.88051C17.001 5.74716 16.9539 5.61769 16.8776 5.4998C16.8012 5.38192 16.6973 5.27801 16.5718 5.19425C16.4464 5.11049 16.302 5.04859 16.1473 5.01221C15.9926 4.97584 15.8308 4.96573 15.6713 4.9825C15.5118 4.99926 15.358 5.04256 15.219 5.10981C15.08 5.17706 14.9586 5.2669 14.862 5.374L12.198 8.15Z" fill="white" />
              <path fill-rule="evenodd" clip-rule="evenodd" d="M8.18762 12.874L5.42882 10H2.59922C1.9627 10 1.35225 10.2107 0.902162 10.5858C0.452075 10.9609 0.199219 11.4696 0.199219 12V16C0.199219 16.5304 0.452075 17.0391 0.902162 17.4142C1.35225 17.7893 1.9627 18 2.59922 18H19.3992C20.0357 18 20.6462 17.7893 21.0963 17.4142C21.5464 17.0391 21.7992 16.5304 21.7992 16V12C21.7992 11.4696 21.5464 10.9609 21.0963 10.5858C20.6462 10.2107 20.0357 10 19.3992 10H16.5696L13.8096 12.874C13.4723 13.2253 13.0446 13.5089 12.558 13.7037C12.0714 13.8986 11.5385 13.9998 10.9986 13.9998C10.4588 13.9998 9.92581 13.8986 9.43923 13.7037C8.95265 13.5089 8.52489 13.2253 8.18762 12.874ZM16.9992 13C16.681 13 16.3757 13.1054 16.1507 13.2929C15.9256 13.4804 15.7992 13.7348 15.7992 14C15.7992 14.2652 15.9256 14.5196 16.1507 14.7071C16.3757 14.8946 16.681 15 16.9992 15H17.0112C17.3295 15 17.6347 14.8946 17.8597 14.7071C18.0848 14.5196 18.2112 14.2652 18.2112 14C18.2112 13.7348 18.0848 13.4804 17.8597 13.2929C17.6347 13.1054 17.3295 13 17.0112 13H16.9992Z" fill="white" />
            </svg>
          </a>
          <div class="line" />
          <!-- close button -->
          <div style="cursor: pointer;" @click="$emit('onClose')">
            <svg
              width="24"
              height="24"
              viewBox="0 0 24 24"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M13.5909 12L18.0441 7.54687C18.2554 7.3359 18.3743 7.04962 18.3745 6.75099C18.3748 6.45237 18.2564 6.16587 18.0455 5.95453C17.8345 5.74319 17.5482 5.62431 17.2496 5.62404C16.951 5.62378 16.6645 5.74215 16.4531 5.95312L12 10.4062L7.54687 5.95312C7.33553 5.74178 7.04888 5.62305 6.75 5.62305C6.45111 5.62305 6.16447 5.74178 5.95312 5.95312C5.74178 6.16447 5.62305 6.45111 5.62305 6.75C5.62305 7.04888 5.74178 7.33553 5.95312 7.54687L10.4062 12L5.95312 16.4531C5.74178 16.6645 5.62305 16.9511 5.62305 17.25C5.62305 17.5489 5.74178 17.8355 5.95312 18.0469C6.16447 18.2582 6.45111 18.3769 6.75 18.3769C7.04888 18.3769 7.33553 18.2582 7.54687 18.0469L12 13.5937L16.4531 18.0469C16.6645 18.2582 16.9511 18.3769 17.25 18.3769C17.5489 18.3769 17.8355 18.2582 18.0469 18.0469C18.2582 17.8355 18.3769 17.5489 18.3769 17.25C18.3769 16.9511 18.2582 16.6645 18.0469 16.4531L13.5909 12Z" fill="white" />
            </svg>
          </div>
        </div>
      </header>
      <div class="preview__content">
        <!-- {{ previewData }} -->
        <section v-if="isImage">
          <div class="preview__file">
            <img ref="fileRef" :src="previewData.message" alt="preview" class="preview__file--image">
          </div>
        </section>
        <section v-if="isVideo">
          <div class="preview__file">
            <video ref="fileRef" controls class="preview__file--image" alt="preview" style="object-fit: contain;">
              <source :src="previewData.message" type="video/mp4">
            </video>
          </div>
        </section>
        <section v-if="isPdf">
          <div class="preview__file">
            <iframe ref="fileRef" :src="previewData.message" class="preview__file--pdf" />
          </div>
        </section>
        <section v-if="previewData.caption" class="caption limited__width">
          {{ previewData.caption }}
        </section>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    previewData: {
      type: Object,
      default: () => {}
    },
    fileType: {
      type: String,
      default: ''
    }
  },
  computed: {
    isImage () {
      return this.previewData.type === 'file' && ['jpg', '.jpeg', '.png', '.webp'].includes(this.previewData.format)
    },
    isVideo () {
      return this.previewData.type === 'file' && ['.mp4'].includes(this.previewData.format)
    },
    isPdf () {
      return this.previewData.type === 'file' && ['.pdf'].includes(this.previewData.format)
    }
  },
  mounted () {
    window.addEventListener('keydown', this.handleEscKey)
  },
  beforeDestroy () {
    window.removeEventListener('keydown', this.handleEscKey)
  },
  methods: {
    handleEscKey (event) {
      if (event.key === 'Escape') {
        this.$emit('onClose')
      }
    },
    handleContainerClick (event) {
      const clickedElement = event.target

      // Check if click is on the container itself (background)
      if (clickedElement.classList.contains('preview__container')) {
        this.$emit('onClose')
        return
      }
      // Check if click is outside header and file elements
      const headerElement = this.$refs.headerRef
      const fileElement = this.$refs.fileRef

      // If header exists and click is within header, don't close
      if (headerElement && headerElement.contains(clickedElement)) {
        return
      }

      // If file exists and click is within file, don't close
      if (fileElement && fileElement.contains(clickedElement)) {
        return
      }

      // If click is outside both header and file, close the preview
      this.$emit('onClose')
    }
  }
}
</script>

<style lang="scss" scoped>
*{
  padding: 0;
  margin: 0;
}

.preview__container{
  position: fixed;
  top: 0;
  right: 0;
  bottom: 0;
  left: 0;
  background-color: rgba(0, 0, 0, 0.8);
  z-index: 9999;
  display: flex;
  justify-content: center;
  padding-top: 5vh;
  color: white;
}
.preview__wrapper{
  width: 940px;
  height: 500px;
}
.header__preview{
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.preview__content{
  margin-top: 16px;
  width: 940px;
  height: 500px;
}
.preview__file{
  width: 940px;
  display: flex;
  justify-content: center;
  align-items: center;
}
.preview__file--image{
  max-width: 940px;
  max-height: 85vh;
}
.preview__file--pdf{
  width: 940px;
  height: 85vh;
}
.caption{
  font-size: 14px;
  font-weight: 500;
  text-align: center;
  margin-top: 14px;
}

.line{
  width: 1px;
  height: 16px;
  background-color: rgba($color: #ffff, $alpha: 0.5)
}
.preview__option{
  display: flex;
  align-items: center;
  gap: 16px;
}
.flex--center{
  display: flex;
  align-items: center;
  gap: 12px;
}
.limited__width {
  margin: 16px auto;
  max-width: 80%;
  word-wrap: break-word;
}
</style>
