<template>
  <div>
    <div class="banner-wrapper">
      <section v-for="(item, index) in bannersData" :key="index" class="banner-item">
        <p class="title">
          {{ item.name }}
        </p>
        <div class="item-style">
          <div>
            <p class="label-style">
              Mobile
            </p>
            <div class="file-wrapper">
              <div v-if="item.mobileImage" class="image-wrapper">
                <img v-if="item.mobileImage" :src="item.mobileImage" alt="banner" class="image-style">
                <div v-if="['modal','float_btn'].includes(item.type)" class="edit-btn" @click="onClickEdit(item)">
                  <IconEdit color="#86D0C1" class="icon-edit" />
                </div>
                <div class="icon-delete" @click="item.mobileImage = null">
                  <IconDelete color="#FF6E79" />
                </div>
              </div>
              <div v-else>
                <FileUploader
                  :value="item.mobileImage"
                  accept="image/*"
                  placeholder="Add image"
                  add-class="img-input"
                  variant="long"
                  :name="`${item.type + index}-mobile`"
                  :max="1"
                  :error="item.mobileImage === null ? 'This field is required':''"

                  @input="onFileChange($event,{device:'mobile',...item})"
                />
              </div>
            </div>
          </div>
          <template v-if="!['modal','float_btn'].includes( item.type)">
            <div>
              <p class="label-style">
                Desktop
              </p>

              <div class="file-wrapper">
                <div v-if="item.desktopImage" class="image-wrapper">
                  <img v-if="item.desktopImage" :src="item.desktopImage" alt="banner" class="image-style">
                  <div class="icon-delete" @click="item.desktopImage = null">
                    <IconDelete color="#FF6E79" />
                  </div>
                </div>
                <div v-else>
                  <FileUploader
                    :value="item.desktopImage"
                    accept="image/*"
                    placeholder="Add image"
                    add-class="img-input"
                    variant="long"
                    :name="`${item.type + index}-desktop`"
                    :max="1"
                    :error="item.desktopImage === null ? 'This field is required':''"

                    @input="onFileChange($event,item)"
                  />
                </div>
              </div>
            </div>
          </template>
        </div>
      </section>
    </div>

    <ModalEditBanner :modal-config="modalConfig" @refresh="$emit('refresh')" @close="modalConfig = {show:false,data:{}}" />
  </div>
</template>

<script>
import IconDelete from 'shared/components/icon/delete.vue'
import FileUploader from 'components/input/file-uploader.vue'
import IconEdit from 'shared/components/icon/edit.vue'
import MasterService from '../../services'
import ModalEditBanner from './modal-edit-banner.vue'

export default {
  components: {
    IconDelete,
    FileUploader,
    IconEdit,
    ModalEditBanner
  },
  props: {
    data: {
      type: Array,
      default: () => []
    }
  },
  data () {
    return {
      MasterService,
      bannersData: [],
      modalConfig: {
        show: false,
        data: {}
      }
    }
  },
  watch: {
    data: {
      handler (val) {
        if (val) {
          this.bannersData = this.updateBannersData(val)
        }
      },
      immediate: true
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    updateBannersData (banners) {
      const order = ['home', 'pdp', 'modal', 'float_btn']

      const newBanners = banners
        .map((item) => {
          const newItem = { ...item }

          if (item.type === 'home') {
            newItem.name = 'Landing Page - Banner'
            newItem.slug = 'bannerLanding'
          }

          if (item.type === 'pdp') {
            newItem.name = 'PDP - Banner'
            newItem.slug = 'bannerDetail'
          }
          if (item.type === 'modal') {
            newItem.name = 'Landing Page - Popup'
            newItem.slug = 'popupImage'

            delete newItem.desktopImage
          }
          if (item.type === 'float_btn') {
            newItem.name = 'Floating Button'
            newItem.slug = 'floatBtn'
            delete newItem.desktopImage
          }

          return newItem
        })
        .sort((a, b) => order.indexOf(a.type) - order.indexOf(b.type))

      return newBanners
    },
    async  onFileChange (file, detail) {
      try {
        this.$loadingBar.showLoading()

        const { device, type } = detail
        const { uid } = this.$route.query
        let bannerKey = device === 'mobile' ? 'bannerMobile' : 'bannerDesktop'
        if (type === 'modal') {
          bannerKey = 'popupImage'
        }
        if (type === 'float_btn') {
          bannerKey = 'float_btn'
        }
        const formData = new FormData()
        formData.append(bannerKey, file)
        formData.append('type', type)
        const params = {
          uid,
          payload: formData
        }
        const editRes = await this.MasterService.editBanner(params)
        if (editRes.status === 200) {
          this.$notifier.showMessage({ content: 'Banner has been updated successfully.', color: 'bg-success', title: 'Success' })
          this.$emit('refresh')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error Occured, please Try Again Later', color: 'bg-danger', title: 'Error' })
        console.error(error)
      } finally {
        this.$loadingBar.hideLoading()
      }
    },
    onClickEdit (data) {
      this.modalConfig = {
        show: true,
        data
      }
    },
    validateBanner () {
      const validate = this.bannersData.every(item => item.mobileImage !== null && item.desktopImage !== null)
      return validate
    }
  }
}
</script>
<style scoped>
p{
    margin: 0px;
    padding: 0px;
}

.title{
    font-size: 18px;
    font-weight: 500;
    color: #2d2d2d;
    margin-bottom: 12px;
}

.item-style{
  grid-column: span 2 / span 2;
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: 16px;
}
.image-style{
    width: 100%;
    height: 100%;
    object-fit: contain;
}
.file-wrapper{
    width: 100%;
    height: 220px;
    background-color: #A0A3BD33;
    padding: 12px;
    border-radius: 12px;
}

.image-wrapper{
    width: 100%;
    height: 100%;
    position: relative;
}

.label-style{
    font-weight: 500;
    color: #66738F;
    margin-bottom: 10px;
}
.icon-delete{
    position: absolute;
    z-index: 20;
    top: -4px;
    right: 0px;
    cursor: pointer;
}
.edit-icon{
  width: 20px;
  height: 20px;
}
.edit-btn{
  position: absolute;
  top: -4px;
  right: 30px;
  z-index: 20;
  cursor: pointer;
}
.banner-wrapper{
  display: flex;
  flex-wrap: wrap;
}
.banner-wrapper > * + *{
margin-top: 20px;
}
.banner-item{
  width: 100%;
}
</style>
