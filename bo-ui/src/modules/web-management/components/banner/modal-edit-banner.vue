<template>
  <Modal :is-show="isShow" title="Edit Banner" @onClose="$emit('onClose')">
    <ValidationObserver v-slot="{ handleSubmit }">
      <form @submit.prevent="handleSubmit(onSubmit) " />
      <Field
        v-model="form.type"
        :value="form.type"
        input-type="SelectOptions"
        :data-list="typeList"
        label="Choose Type"
        name="type"
        :disabled="true"
      />
      <Field
        v-model="form.name"
        :value="form.name"
        rules="required"
        label="Name"
        type="text"
        name="name"
        placeholder="Type here..."
      />

      <section v-if="!isAppBanner">
        <Field
          v-model="form.description"
          :value="form.description"
          label="Description"
          type="text"
          name="description"
          placeholder="Type here..."
        />
      </section>

      <Field
        v-model="form.internalURL"
        :value="form.internalURL"
        label="Internal URL"
        type="text"
        name="internalURL"
        placeholder="Type here..."
      />

      <section>
        <div v-if="isAppBanner && form.description === 'event'">
          <Field
            v-model="form.externalURL"
            :value="form.externalURL"
            label="External URL"
            type="text"
            name="externalURL"
            placeholder="Type here..."
            rules="required"
          />
        </div>
        <div v-else>
          <Field
            v-model="form.externalURL"
            :value="form.externalURL"
            label="External URL"
            type="text"
            name="externalURL"
            placeholder="Type here..."
          />
        </div>
      </section>

      <section v-if="isAppBanner" class="ml-1">
        <input
          id="descriptionCheckbox"
          v-model="isForEvent"
          type="checkbox"
          name="descriptionCheckbox"
          style="transform : scale(1.5);"
          @change="handleCheckedEvent()"
        >
        <label for="descriptionCheckbox" class="pointer">Event</label>
      </section>

      <section>
        <InputFile
          v-if="!mobileImage"
          label="Mobile Image"
          name="mobileImage"
          placeholder="Add File"
          add-class="img-input"
          variant="long"
          accept="image/*"
          :max="1"
          @onUploadFile="(file)=>onUnploadFile(file,'mobile')"
        />
        <div v-else>
          <p class="mb-2">
            Mobile Image
          </p>
          <div class="file__wrapper">
            <p class="file__name">
              <span v-if=" mobileImage.name">

                {{ mobileImage.name }}
              </span>
              <span v-if=" mobileImage && typeof mobileImage === 'string' ">
                {{ mobileImage }}
              </span>
            </p>
            <img src="../../../../shared/assets/images/icon/trash.svg" alt="trash" style="cursor: pointer; width: 19px;" @click="mobileImage = null">
          </div>
        </div>
      </section>
      <section class="mt-3">
        <InputFile
          v-if="!desktopImage"
          label="Desktop Image"
          name="desktopImage"
          placeholder="Add File"
          add-class="img-input"
          variant="long"
          accept="image/*"
          :max="1"
          @onUploadFile="(file)=>onUnploadFile(file,'desktop')"
        />
        <div v-else>
          <p class="mb-2">
            Desktop Image
          </p>
          <div class="file__wrapper">
            <p class="file__name">
              <span v-if=" desktopImage.name">

                {{ desktopImage.name }}
              </span>
              <span v-if=" desktopImage && typeof desktopImage === 'string' ">
                {{ desktopImage }}
              </span>
            </p>
            <img src="../../../../shared/assets/images/icon/trash.svg" alt="trash" style="cursor: pointer; width: 19px;" @click="desktopImage = null">
          </div>
        </div>
      </section>
      <div class="button__wrapper">
        <Button variant="secondary" @click="$emit('onClose')">
          Cancel
        </Button>
        <Button :is-loading="isLoading" @click="handleSubmit(onSubmit)">
          Save
        </Button>
      </div>
    </validationobserver>
  </Modal>
</template>

<script>
import { Field } from 'components/field'
import Button from 'components/button'
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import { Modal } from '../../../../shared/components/modal'
import InputFile from '../../../../shared/components/input/input-file.vue'
import MasterService from '../../services'
import MediaService from '../../services/media'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  components: {
    ValidationObserver,
    Modal,
    Field,
    Button,
    InputFile
  },

  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    banner: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      MasterService,
      MediaService,
      isLoading: false,
      mobileImage: null,
      desktopImage: null,
      isForEvent: false,
      typeList: [
        {
          text: 'Home',
          value: 'home'
        },
        {
          text: 'Thankyou',
          value: 'thankyou'
        },
        {
          text: 'App',
          value: 'app'
        }
      ],
      form: {
        type: '',
        name: '',
        description: '',
        internalURL: '',
        externalURL: ''
      }
    }
  },
  computed: {
    isAppBanner () {
      return this.form.type === 'app'
    }
  },
  watch: {
    isShow: {
      handler (value) {
        if (value) {
          const { type, name, description, internalURL, externalURL, desktopImage, mobileImage } = this.banner || {}

          this.form = {
            type: type || '',
            name: name || '',
            description: description || '',
            internalURL: internalURL || '',
            externalURL: externalURL || ''
          }
          this.mobileImage = mobileImage || null
          this.desktopImage = desktopImage || null

          if (description === 'event') {
            this.isForEvent = true
          } else {
            this.isForEvent = false
          }

          if (this.desktopImage && typeof this.desktopImage === 'string') {
            this.uploadFromUrl(this.desktopImage, 'desktop')
          }
          if (this.mobileImage && typeof this.mobileImage === 'string') {
            this.uploadFromUrl(this.mobileImage, 'mobile')
          }
        }
      },
      immediate: true
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    this.MediaService = new MediaService(this)
  },
  methods: {
    async uploadFromUrl (image, type) {
      try {
        const parts = image.split('/')
        const urlImage = parts.slice(4).join('/')

        const response = await this.MediaService.downloadImage(urlImage)

        const blob = response.data

        const filename = image.split('/').pop()

        const fileType = blob.type || 'image/webp'

        const file = new File([blob], filename, { type: fileType })

        const dataTransfer = new DataTransfer()
        dataTransfer.items.add(file)
        if (type === 'desktop') {
          this.desktopImage = dataTransfer.files[0]
        } else if (type === 'mobile') {
          this.mobileImage = dataTransfer.files[0]
        }
      } catch (error) {
        console.error(error)
      }
    },
    async onSubmit () {
      try {
        this.isLoading = true
        const formData = new FormData()
        if (this.mobileImage && typeof this.mobileImage !== 'string') {
          formData.append('mobileImage', this.mobileImage)
        }
        if (this.desktopImage && typeof this.desktopImage !== 'string') {
          formData.append('desktopImage', this.desktopImage)
        }
        const formatDesc = this.form.description === '' ? '-' : this.form.description
        this.form = {
          ...this.form,
          description: formatDesc
        }
        const jsonForm = JSON.stringify(this.form)
        formData.append('json', jsonForm)
        const editPaylod = {
          uid: this.banner.uid,
          payload: formData
        }

        const postRes = await this.MasterService.editBanner(editPaylod)

        if (postRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Banner Successfully Updated',
            color: 'bg-success',
            title: 'Success'
          })
          this.desktopImage = null
          this.mobileImage = null
          this.$emit('refresh')
        }
      } catch (error) {
        const { message } = error?.response?.data
        if (message) {
          this.$notifier.showMessage({
            content: message,
            color: 'bg-danger',
            title: 'Error'
          })
        } else {
          this.$notifier.showMessage({
            content: 'Error Occured, please Try Again Later',
            color: 'bg-danger',
            title: 'Error'
          })
        }
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    onUnploadFile (e, type) {
      const file = e.target.files[0]
      if (type === 'mobile') {
        this.mobileImage = file
      } else {
        this.desktopImage = file
      }
    },
    handleCheckedEvent () {
      const value = this.isForEvent

      if (value) {
        this.form.description = 'event'
      } else {
        this.form.description = ''
      }
    }
  }
}
</script>
  <style scoped>
  .button__wrapper{
      display: flex;
      justify-content: end;
      gap: 8px;
      margin-top: 20px;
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
  .file__name{
    max-width: 100px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
    padding: 0;
    margin: 0;
  }
  </style>
