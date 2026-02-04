<template>
  <Modal :is-show="isShow" title="Add Banner" @onClose="$emit('onClose')">
    <ValidationObserver v-slot="{ handleSubmit }">
      <form @submit.prevent="handleSubmit(onSubmit)" />
      <Field
        v-model="form.type"
        :value="form.type"
        input-type="SelectOptions"
        :data-list="typeList"
        label="Choose Type"
        name="type"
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
        <input id="descriptionCheckbox" v-model="isForEvent" type="checkbox" name="descriptionCheckbox" style="transform : scale(1.5);">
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
          @onUploadFile="(file) => onUnploadFile(file, 'mobile')"
        />
        <div v-else>
          <p class="mb-2">
            Mobile Image
          </p>
          <div class="file__wrapper">
            <p class="file__name">
              {{ mobileImage.name }}
            </p>

            <img
              src="../../../../shared/assets/images/icon/trash.svg"
              alt="trash"
              style="cursor: pointer; width: 19px"
              @click="mobileImage = null"
            >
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
          @onUploadFile="(file) => onUnploadFile(file, 'desktop')"
        />
        <div v-else>
          <p class="mb-2">
            Desktop Image
          </p>
          <div class="file__wrapper">
            <p class="file__name">
              {{ desktopImage.name }}
            </p>
            <img
              src="../../../../shared/assets/images/icon/trash.svg"
              alt="trash"
              style="cursor: pointer; width: 19px"
              @click="desktopImage = null"
            >
          </div>
        </div>
      </section>
      <div class="button__wrapper">
        <Button variant="secondary" @click="$emit('onClose')">
          Cancel
        </Button>
        <Button :is-loading="isLoading" @click="handleSubmit(onSubmit)">
          Add Banner
        </Button>
      </div>
    </ValidationObserver>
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
    }
  },
  data () {
    return {
      MasterService,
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
        type: 'home',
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
    'form.type' (newValue) {
      if (newValue === 'app') {
        this.form.description = ''
      }
    },
    isForEvent: {
      handler (value) {
        if (value) {
          this.form.description = 'event'
        } else {
          this.form.description = ''
        }
      }
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    async onSubmit () {
      try {
        this.isLoading = true
        const formData = new FormData()
        if (this.mobileImage) {
          formData.append('mobileImage', this.mobileImage)
        }
        if (this.desktopImage) {
          formData.append('desktopImage', this.desktopImage)
        }
        const formatDesc = this.form.description === '' ? '-' : this.form.description
        this.form = {
          ...this.form,
          description: formatDesc
        }
        const jsonForm = JSON.stringify(this.form)
        formData.append('json', jsonForm)
        const postRes = await this.MasterService.addBanner(formData)

        if (postRes.status === 201) {
          this.$notifier.showMessage({
            content: 'Banner Successfully Created',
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
    }

  }
}
</script>
<style scoped>
.button__wrapper {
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
.file__name {
  max-width: 100px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
  padding: 0;
  margin: 0;
}
</style>
