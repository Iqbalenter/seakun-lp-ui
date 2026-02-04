<template>
  <div>
    <!-- navbar -->
    <div
      class="py-2 border-bottom px-4 d-flex justify-content-between align-items-center"
      style="
        position: fixed;
        top: 0 !important;
        width: 100% !important;
        background-color: white !important;
        z-index: 99;
      "
    >
      <div role="button" class="back-link" @click="onClickBack">
        <span class="text-secondary">
          <IconArrowLeft color="#52af9c" />
        </span>
        back
      </div>
      <p class="m-0 py-1 px-4 rounded-pill" style="border: 1px solid darkgray">
        {{ blogDetail.status }}
      </p>
      <Button
        variant="primary"
        size="md"
        class=""
        @click="onClickPreview(blogDetail.uid)"
      >
        See preview
      </Button>
    </div>
    <!-- navbar -->

    <div class="container-fluid px-4">
      <div class="d-flex p-0">
        <!-- left column -->
        <div
          class="col-md p-0 pr-4 m-0"
          style="width: 25% !important; overflow-y: auto; height: 90%; position: fixed; top: 70px; z-index: 8"
        >
          <LeftForm :payload="blogPayload" :category-list="categoryList" />
          <div class="mt4">
            <Button
              variant="outline-primary"
              size="md"
              class="bg w-100 mt-8 py-2"
              @click="saveBlog"
            >
              Save
            </Button>
            <Button
              v-if="blogDetail.status == 'draft'"
              variant="primary"
              size="md"
              class="w-100 mt-2 py-2"
              @click="onSubmitBlog"
            >
              Submit
            </Button>
          </div>
        </div>
        <div class="col-md" style="width: 25% !important" />
        <!-- left column -->

        <!-- editor column -->
        <div class="px-2 pt-5" style="width: 55% !important">
          <Editor :content="blogContent" @updateContent="updateBlogContent" />
        </div>
        <!-- editor column -->

        <!-- right column -->
        <div class="col-md m-0 p-0 pl-3" style="max-width: 20% !important" />
        <div
          class="col-md m-0 p-0 pl-3"
          style="
            max-width: 20% !important;
            position: fixed;
            right: 20px !important;
            top: 70px !important;
          "
        >
          <InputFile
            name="image"
            accept="image/*"
            placeholder="Add image"
            add-class="img-input"
            variant="long"
            :max="1"
            @onUploadFile="onUploadImage"
          />
          <div id="img-blog" class="mt-3 hide-scrollbar">
            <ImageCard
              v-for="(image, id) in blogImageList"
              :key="id"
              :image="image"
              @copyImageLink="clickCopyHandler"
              @onClickSetThumbnail="onClickSetThumbnail"
              @onClickDelete="onClickDeleteImage"
            />
          </div>
        </div>
        <!-- right column -->
      </div>
    </div>

    <ModalConfirmation ref="modalConfirmation" />
    <Snackbar />
    <Loading />
  </div>
</template>

<script>
import Button from 'components/button'
import { InputFile } from 'components/input'
import { ModalConfirmation } from 'components/modal'
import Snackbar from 'components/snackbar'
import Loading from 'components/loading'
import LeftForm from 'blog/components/blog-editor/left-form.vue'
import ImageCard from 'blog/components/blog-editor/image-card.vue'
import Editor from 'blog/components/blog-editor/editor.vue'
import MasterService from 'blog/services'
import IconArrowLeft from '../../../../shared/components/icon/arrow-left.vue'

export default {
  components: {
    LeftForm,
    ImageCard,
    Editor,
    Button,
    InputFile,
    ModalConfirmation,
    Snackbar,
    Loading,
    IconArrowLeft
  },
  data () {
    return {
      MasterService,
      blogPayload: {
        category: '',
        title: '',
        metaTitle: '',
        metaDesc: '',
        metaKeyword: '',
        permalink: '',
        notes: '',
        content: null,
        publisherName: '',
        isTop: 0
      },
      blogPayloadBefore: {},
      blogDetail: {},
      blogContent: null,
      blogUid: '',
      categoryList: [],
      blogImageList: []
    }
  },
  mounted () {
    this.MasterServices = new MasterService(this)
    const { id } = this.$route.params
    this.blogUid = id
    this.fetchData()
  },
  methods: {
    async fetchData () {
      this.$loadingBar.showLoading()
      this.getCategoryList()
      await this.getBlogByUid()
      await this.getBlogImages()
      this.$loadingBar.hideLoading()
    },
    onClickPreview (uid) {
      window.open(
        `${process.env.BLOG_BASE_URL}/preview?id=${uid}`,
        '_blank'
      )
    },
    async getCategoryList () {
      try {
        const fetchCategory = await this.MasterServices.getCategoryBlog()
        if (fetchCategory.data) {
          const { data } = fetchCategory.data
          this.categoryList = data.map(item => ({
            text: item.name,
            value: item.uid
          }))
        } else {
          throw new Error('Failed fetching category')
        }
      } catch (error) {
        console.log(error)
      }
    },
    async getBlogByUid () {
      try {
        const fetchBlog = await this.MasterServices.getBlogByUid(this.blogUid)
        if (fetchBlog.data) {
          const { data } = fetchBlog.data
          const content = data.content ? data.content.replace(/\r?\n/g, '<br>') : null
          this.blogDetail = data
          this.blogPayload = {
            ...this.blogPayload,
            category: data.blogCategory[0].uid,
            title: data.title,
            metaTitle: data.metaTitle,
            metaDesc: data.metaDesc,
            metaKeyword: data.metaKeyword,
            permalink: data.permalink,
            notes: data.notes,
            content: content ? JSON.parse(content) : {},
            publisherName: data.publisherName,
            isTop: data.isTop
          }
          this.blogPayloadBefore = {
            ...this.blogPayload
          }
          this.blogContent = content ? JSON.parse(content) : {}
        } else {
          throw new Error('Failed fetching blog')
        }
      } catch (error) {
        console.log(error)
      }
    },
    async getBlogImages () {
      try {
        const fetchBlogImages = await this.MasterServices.getBlogImage(
          this.blogUid
        )
        if (fetchBlogImages.data) {
          const { data } = fetchBlogImages.data
          this.blogImageList = data
        } else {
          throw new Error('Failed fetching blog images')
        }
      } catch (error) {
        console.log(error)
      }
    },
    updateBlogContent (value) {
      this.blogPayload.content = value
    },
    async saveBlog () {
      this.$loadingBar.showLoading()
      const content = JSON.stringify(this.blogPayload.content).replace(
        /\\"/g,
        '\\\\"'
      ).replace(/\r?\n/g, '<br>')
      const paylaod = {
        ...this.blogPayload,
        content
      }

      try {
        await this.MasterServices.updateBlog(this.blogUid, paylaod)
        this.$notifier.showMessage({
          content: 'Blog saved',
          color: 'bg-success',
          title: 'Success'
        })
        await this.getBlogByUid()
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error Occured, please Try Again Later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.log(error)
        throw new Error(error)
      }
      this.$loadingBar.hideLoading()
    },
    async onUploadImage (e) {
      this.$loadingBar.showLoading()
      const file = e.target.files[0]
      const formData = new FormData()
      formData.append('blogUid', this.blogUid)
      formData.append('file', file)

      try {
        await this.MasterServices.createBlogImage(formData)
        this.$notifier.showMessage({
          content: 'Image uploaded',
          color: 'bg-success',
          title: 'Success'
        })
        await this.getBlogImages()
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error Occured, please Try Again Later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.log(error)
      }
      this.$loadingBar.hideLoading()
    },
    async onClickSetThumbnail (imageUid) {
      this.$loadingBar.showLoading()
      try {
        await this.MasterServices.setBlogImageThumbnail(this.blogUid, imageUid)
        this.$notifier.showMessage({
          content: 'Setting thumbnail success',
          color: 'bg-success',
          title: 'Success'
        })
        await this.getBlogImages()
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error Occured, please Try Again Later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.log(error)
      }
      this.$loadingBar.hideLoading()
    },
    async onClickDeleteImage (image) {
      const confirmation = await this.$refs.modalConfirmation.show({
        title: 'Confirmation',
        message: `Delete image ${image.fileName}?`
      })
      if (confirmation) {
        this.deleteImage(image.uid)
      }
    },
    async deleteImage (imageUid) {
      this.$loadingBar.showLoading()
      try {
        await this.MasterServices.deleteBlogImage(imageUid)
        this.$notifier.showMessage({
          content: 'Image deleted',
          color: 'bg-success',
          title: 'Success'
        })
        await this.getBlogImages()
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error Occured, please Try Again Later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.log(error)
      }
      this.$loadingBar.hideLoading()
    },
    onSubmitBlog () {
      const thumbnail = this.blogImageList.find(
        image => image.isThumbnail === 1
      )
      if (!thumbnail) {
        this.$notifier.showMessage({
          content: 'Please set thumbnail',
          color: 'bg-danger',
          title: 'Error'
        })
        return
      }
      if (
        this.blogPayload.title &&
        this.blogPayload.metaTitle &&
        this.blogPayload.metaDesc &&
        this.blogPayload.metaKeyword &&
        this.blogPayload.permalink &&
        this.blogPayload.title &&
        this.blogPayload.category &&
        this.blogPayload.content &&
        this.blogPayload.publisherName
      ) {
        this.submitBlog()
      } else {
        this.$notifier.showMessage({
          content: 'Please fill all required field',
          color: 'bg-danger',
          title: 'Error'
        })
      }
    },
    async submitBlog () {
      this.$loadingBar.showLoading()
      const content = JSON.stringify(this.blogPayload.content).replace(
        /\\"/g,
        '\\\\"'
      ).replace(/\r?\n/g, '<br>')
      const paylaod = {
        ...this.blogPayload,
        content
      }
      try {
        await this.MasterServices.submitBlog(this.blogUid, paylaod)
        this.$notifier.showMessage({
          content: 'Blog submitted',
          color: 'bg-success',
          title: 'Success'
        })
        this.$router.back()
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error Occured, please Try Again Later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.log(error)
      }
      this.$loadingBar.hideLoading()
    },
    async onClickBack () {
      if (
        JSON.stringify(this.blogPayload) !==
        JSON.stringify(this.blogPayloadBefore)
      ) {
        const confirmation = await this.$refs.modalConfirmation.show({
          title: 'Unsaved Changes',
          message: 'Save post before leave?'
        })
        if (confirmation) {
          try {
            await this.saveBlog()
          } catch (error) {
            return
          }
        }
      }
      this.$router.back()
    },
    clickCopyHandler (text) {
      if (navigator.clipboard) {
        navigator.clipboard.writeText(text).then(
          () => {
            this.$notifier.showMessage({
              content: 'Copied to clipboard',
              color: 'bg-success',
              title: 'Success'
            })
          },
          err => console.log(err)
        )
      } else {
        this.fallbackCopyText(text)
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
          this.$notifier.showMessage({
            content: 'Copied to clipboard',
            color: 'bg-success',
            title: 'Success'
          })
        }
      } catch (err) {
        console.error('Fallback: Oops, unable to copy', err)
      }
      document.body.removeChild(textArea)
    }
  }
}
</script>

<style scoped>
.back-link {
  all: unset !important;
  cursor: pointer !important;
  color: black !important;
  background-color: white;
}
#img-blog {
  height: calc(100vh - 165px) !important;
  overflow-y: auto !important;
}
</style>
