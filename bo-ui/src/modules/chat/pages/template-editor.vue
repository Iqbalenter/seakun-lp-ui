<template>
  <div class="template__container">
    <div class="editor__wrapper">
      <ValidationObserver v-slot="{ handleSubmit }">
        <header class="header__title">
          {{ title }}
        </header>
        <div class="mt-3">
          <Field
            v-model="payload.title"
            label="Title"
            name="title"
            rules="required"
            placeholder="Enter title"
          />
          <label class="mt-3" for="area-message">Message</label>
          <textarea
            id="area-message"
            v-model="payload.message"
            class="text__area"
            placeholder="Type here..."
          />
        </div>
        <!-- <div class="mt-4">
          <label>Attachments</label>
          <div v-if="payload.file">
            <img :src="previewImgUrl" alt="image" class="preview__image">
            <div class="d-flex ">
              <p class="file__name">
                {{ payload.file.name }}
              </p>
              <IconDelete class="icon__delete" @onClick="payload.file = null" />
            </div>
          </div>
          <div v-else class="attachments__area mt-3">
            <p>Drag & Drop your files or Browse</p>
            <input type="file" accept="image/*" class="input__file" @change="addImage">
          </div>
        </div> -->
        <div class="w-100 d-flex justify-content-end mt-4">
          <button class="btn__action btn__action--primary mr-3" :disabled="isLoading" @click="onClikCancel">
            Cancel
          </button>
          <button class="btn__action btn__action--secondary" :disabled="isLoading" @click="handleSubmit(onSubmit)">
            {{ isLoading ?'Loading...' :'Save' }}
          </button>
        </div>
      </ValidationObserver>
    </div>
  </div>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import { Field } from 'components/field'
import IconDelete from 'shared/components/icon/delete.vue'
import ChatServices from '../services'

extend('required', {
  ...required,
  message: 'This field is required'
})
export default {
  components: {
    ValidationObserver,
    Field,
    IconDelete
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      ChatServices,
      isEdit: false,
      isLoading: false,
      payload: {
        title: '',
        message: '',
        file: null
      },
      templateDefault: {
        title: '',
        message: '',
        file: null
      },
      previewImgUrl: '',
      templateUid: ''
    }
  },
  computed: {
    title () {
      return this.isEdit ? 'Edit Template' : 'Add New Template'
    }
  },
  mounted () {
    this.ChatServices = new ChatServices(this)
    const id = this.$route.query.id
    if (id) {
      this.isEdit = true
      this.templateUid = id
      this.getTemplateByUid()
    }
  },
  methods: {
    async onSubmit () {
      try {
        this.isLoading = true
        const { title, message, file } = this.payload
        const type = file ? 'file' : 'text'
        const formData = new FormData()
        formData.append('title', title)
        formData.append('message', message)
        formData.append('file', file || null)
        formData.append('type', type)

        if (!this.isEdit) {
          const createRes = await this.ChatServices.createTemplate(formData)

          if (createRes?.status === 200) {
            const { data } = createRes
            const { uid } = data?.meta?.message?.data

            this.$router.replace(`editor?id=${uid}`).then(() => {
              window.location.reload()
            })
            this.$notifier.showMessage({ content: 'Template is created successfully', color: 'bg-success', title: 'Success' })
          }
        } else {
          const editRes = await this.ChatServices.editTemplate({ uid: this.templateUid, formData })
          if (editRes?.status === 200) {
            this.$notifier.showMessage({ content: 'Template is updated successfully', color: 'bg-success', title: 'Success' })
          }
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error Occured, please Try Again Later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    async getTemplateByUid () {
      this.$loadingBar.showLoading()
      try {
        const getRes = await this.ChatServices.getTemplateByUid(this.templateUid)
        const data = getRes?.data?.data
        if (data) {
          this.payload.title = data.title
          this.payload.message = data.message
        }
      } catch (error) {
        console.error('error', error)
        this.$notifier.showMessage({ content: 'Error get template detail', color: 'bg-danger', title: 'Error' })
      }
      this.$loadingBar.hideLoading()
    },
    onClikCancel () {
      if (!this.isEdit) {
        this.$router.push('/chat/template')
      }
    },
    addImage (e) {
      const file = e.target.files[0]
      if (file && file.type.startsWith('image/')) {
        this.previewImgUrl = URL.createObjectURL(file)
      } else {
        this.previewImgUrl = null
      }
      this.payload.file = file
    }
  }
}
</script>
<style scoped>
*{
  margin: 0px;
  padding: 0px;
}
.template__container{
    width: 100%;
    min-height: 100vh;
    background-color: #E3F6F3;
    display: flex;
    justify-content: center;
    padding-top: 73px;
}
.editor__wrapper{
  background-color: #ffff;
  height: fit-content;
  padding: 30px 24px;
  border-radius: 10px;
  box-shadow: 2px 0px 10px #08A08126;
  min-width: 70%;
}
.header__title{
  color: #2D2D2D;
  font-weight: 500;
  font-size: 24px;
  letter-spacing: -0.25px;
  line-height: 140%;
}
.text__area{
  border:  1px solid #C5E4DF;
  width: 100%;
  margin-top: 10px;
  border-radius: 8px;
  outline: 2px solid transparent;
  resize: none;
  padding: 8px 12px;
  min-height: 30vh;
}
.attachments__area{
  position: relative;
  background-color: #EAF4F3;
  border: 1px solid #08A0811A;
  border-radius: 8px;
  height: 60px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
}
.input__file{
  position: absolute;
  top: 0%;
  left: 0%;
  right: 0%;
  bottom: 0%;
  opacity: 0;
}
.btn__action{
    min-width: 110px;
    border: 1px solid;
    border-radius: 10px;
    font-size: 16px;
    font-weight: 500;
    padding:8px;
}
.btn__action--primary{
    background-color: white;
    border-color: #08A081;
    color: #08A081;

}
.btn__action--secondary{
    background-color: #08A081;
    border-color: #08A081;
    color: #ffff;

}
.preview__image{
  width: 212px;
  height: 148px;
  object-fit: contain;
}
.truncate{
  max-width: 180px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
.icon__delete{
  margin-right: 8px;
  margin-top: 3px;
  cursor: pointer;
}
</style>
