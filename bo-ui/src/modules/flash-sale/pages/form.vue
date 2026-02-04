<template>
  <div class="flah-sale-container">
    <Breadcrumbs :menus="breadcrumbLinks" />
    <ValidationObserver v-slot="{ handleSubmit }">
      <div class="form-card">
        <h4 class="form-title">
          Flash Sale Info
        </h4>
        <main class="form-wrapper">
          <div>
            <div class="grid-wrapper">
              <template v-if="!isEdit">
                <div class="file-wrapper">
                  <section v-for="(item,idx) in bannerImages" :key="idx">
                    <FileUploader
                      :value="item.value"
                      accept="image/*"
                      placeholder="Add image"
                      add-class="img-input"
                      variant="long"
                      :error="item.value === null && wasSubmitted ? 'This field is required':''"
                      :name="item.slug"
                      :max="1"
                      :label="item.name"
                      @input="onFileChange($event, idx)"
                    />
                  </section>
                </div>
              </template>
              <template v-else>
                <EditBanner ref="editBanner" :data="bannersData" @refresh="getFlashSaleBanners" />
              </template>
              <div class="field_wrapper">
                <Field
                  v-model="form.flashSaleName"
                  label="Flash Sale Name"
                  rules="required"
                  name="flashSale"
                />
                <Field
                  v-model="form.description"
                  label="Description"
                  rules="required"
                  name="description"
                />
                <Field
                  v-model="form.startDate"
                  label="Start Date"
                  input-type="DatePicker"
                  name="startDate"
                  rules="required"
                  format-date="YYYY-MM-DD HH:mm"
                />
                <Field
                  v-model="form.endDate"
                  label="End Date"
                  format-date="YYYY-MM-DD HH:mm"
                  input-type="DatePicker"
                  name="endDate"
                  rules="required"
                />
              </div>
            </div>

            <footer class="footer-button">
              <Button
                :disabled="isLoading"
                variant="secondary"
                version="new"
                size="sm"
                add-class="create-btn"
                @click="$router.push('/flash-sale')"
              >
                Cancel
              </Button>
              <Button :is-loading="isLoading" version="new" size="sm" add-class="create-btn" @click="handleSubmit(onSubmit)">
                Save
              </Button>
            </footer>
          </div>
        </main>
      </div>
    </ValidationObserver>
  </div>
</template>

<script>
import Breadcrumbs from 'components/navigation/Breadcrumbs.vue'
import Button from 'components/button'
import { ValidationObserver, extend } from 'vee-validate'
import FileUploader from 'components/input/file-uploader.vue'
import Field from 'components/field/field.vue'
import { required } from 'vee-validate/dist/rules'
import { toUnixWIB } from 'shared/helper/utils/date'
import moment from 'moment'
import MasterService from '../services'
import EditBanner from '../components/flash-sale-list/edit-banner.vue'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  components: {
    Breadcrumbs,
    Button,
    ValidationObserver,
    FileUploader,
    Field,
    EditBanner
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      isLoading: false,
      wasSubmitted: false,
      form: {
        flashSaleName: '',
        description: '',
        startDate: '',
        endDate: ''
      },
      bannersData: [],
      bannerImages: [
        {
          name: 'Landing Page - Mobile',
          slug: 'bannerMobile',
          value: null
        },
        {
          name: 'Landing Page - Desktop',
          slug: 'bannerDesktop',
          value: null
        },
        {
          name: 'Banner PDP - Mobile',
          slug: 'bannerDetailMobile',
          value: null
        },
        {
          name: 'Banner PDP - Desktop',
          slug: 'bannerDetailDesktop',
          value: null
        },
        {
          name: 'Landing Page - Popup',
          slug: 'popupImage',
          value: null
        },
        {
          name: 'Floating Button',
          slug: 'floatBtn',
          value: null
        }
      ]
    }
  },
  computed: {
    isEdit () {
      return this.$route.query.uid || false
    },
    flashSaleId () {
      return this.$route.query.uid || ''
    },
    breadcrumbLinks () {
      if (this.isEdit) {
        return [{ label: 'Flash Sale', to: '/flash-sale' }, { label: 'Edit Flash Sale' }]
      }
      return [{ label: 'Flash Sale', to: '/flash-sale' }, { label: 'Create Flash Sale' }]
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    if (this.isEdit) {
      this.initData()
    }
  },
  methods: {
    toUnixWIB,
    moment,
    async onSubmit () {
      try {
        this.isLoading = true
        this.wasSubmitted = true
        // Create Flash Sale
        if (!this.isEdit) {
          const validateBanner = this.bannerImages.every(item => item.value)
          if (!validateBanner) {
            this.$notifier.showMessage({ content: 'Banner field cannot be empty.', color: 'bg-danger', title: 'Error' })
            return
          }

          const formData = new FormData()
          this.bannerImages.forEach((item) => {
            if (item.value) {
              formData.append(item.slug, item.value)
            } else {
              formData.append(item.slug, '')
            }
          })

          const { flashSaleName, description, startDate, endDate } = this.form

          formData.append('name', flashSaleName)
          formData.append('description', description)
          formData.append('startDate', this.toUnixWIB(startDate))
          formData.append('endDate', this.toUnixWIB(endDate))
          formData.append('isActive', 0)
          const createRes = await this.MasterService.createFlashSale(formData)
          if (createRes.status === 201) {
            const flashSaleUid = createRes?.data?.data?.uid
            this.$notifier.showMessage({ content: 'Flash sale has been successfully created.', color: 'bg-success', title: 'Success' })
            this.$router.replace({
              path: '/flash-sale/form',
              query: {
                uid: flashSaleUid
              }
            })
            await this.getFlashSaleDetail(flashSaleUid)
            await this.getFlashSaleBanners()
          }
        } else {
          const validateBanners = this.$refs.editBanner?.validateBanner()
          if (!validateBanners) {
            this.$notifier.showMessage({ content: 'Banner field cannot be empty.', color: 'bg-danger', title: 'Error' })
            return
          }

          const { flashSaleName, description, startDate, endDate } = this.form
          const start = this.toUnixWIB(startDate)
          const end = this.toUnixWIB(endDate)
          if (start >= end) {
            this.$notifier.showMessage({ content: 'Start date must not be later than end date', color: 'bg-danger', title: 'Error' })

            return
          }
          const params = {
            uid: this.flashSaleId,
            payload: {
              name: flashSaleName,
              description,
              startDate: start,
              endDate: end
            }
          }
          const editRes = await this.MasterService.editFlashSale(params)
          if (editRes.status === 200) {
            this.getFlashSaleDetail()
            this.$notifier.showMessage({ content: 'Flash sale has been updated successfully.', color: 'bg-success', title: 'Success' })
          }
        }
      } catch (error) {
        const errorMessage = error?.response?.data?.message || 'Error Occured, please Try Again Later'
        this.$notifier.showMessage({ content: errorMessage, color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    initData () {
      this.getFlashSaleDetail()
      this.getFlashSaleBanners()
    },
    async getFlashSaleDetail (flashSaleUid) {
      try {
        const uid = flashSaleUid || this.flashSaleId
        this.$loadingBar.showLoading()
        const getRes = await this.MasterService.getFlashSaleList({ page: 1, limit: 10, uid })
        const data = getRes?.data?.data[0]
        if (data) {
          const { name, description, endDate, startDate } = data
          this.form = {
            flashSaleName: name,
            description,
            endDate: moment.unix(endDate).format('YYYY-MM-DD HH:mm'),
            startDate: moment.unix(startDate).format('YYYY-MM-DD HH:mm')

          }
        }
      } catch (error) {
        console.error(error)
      } finally {
        this.$loadingBar.hideLoading()
      }
    },
    async getFlashSaleBanners () {
      try {
        this.$loadingBar.showLoading()
        const dataRes = await this.MasterService.getFlashSaleBanners({
          page: 1,
          limit: 10,
          flashSaleUid: this.flashSaleId
        })
        const data = dataRes?.data?.data
        if (data.length > 0) {
          this.bannersData = data
        }
      } catch (error) {
        console.error(error)
      } finally {
        this.$loadingBar.hideLoading()
      }
    },
    onFileChange (file, idx) {
      if (file === null) {
        this.bannerImages[idx].value = null
        return
      }
      const maxSize = 300 * 1024
      if (file.size > maxSize) {
        this.$notifier.showMessage({ content: 'File size must be 300 KB or less.', color: 'bg-danger', title: 'Error' })
        return
      }
      this.bannerImages[idx].value = file
    }
  }
}
</script>

<style scoped>
*{
  padding: 0px;
  margin: 0px;
}
.flah-sale-container{
  background-color: #E3F6F3;
  min-width: 100%;
  min-height: 100vh;
  padding: 57px 28px;
}
.form-card{
  background-color: #ffff;
  border-radius: 10px;
  margin-top: 20px;
}
.form-title{
  font-size: 24px;
  font-weight: 500;
  padding: 15px 28px;
  color: #2D2D2D;
  line-height: 140%;
  background-color: #F7FCFB;
  border-top-left-radius: 10px;
  border-top-right-radius: 10px;
}
.form-wrapper{
  padding: 24px;
}
.footer-button{
  display: flex;
  justify-content: end;
  gap: 20px;
}
.grid-wrapper{
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 32px;
}
.file-wrapper{
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.field_wrapper{
  border-left:  1px solid #A0A3BD33;
  padding-left: 32px;
}
.field_wrapper > * + * {
  margin-top: 16px;
}

</style>
