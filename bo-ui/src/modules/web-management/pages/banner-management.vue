<template>
  <div class="content-header">
    <p class="text__title">
      Banner Management
    </p>

    <div class="form__wrapper">
      <header class="header__banner d-flex w-full justify-content-between" style="align-items: center;">
        <SelecOption
          place-holder="Select Type"
          :options="typeOptions"
          :init-value="typeOptions[0]"
          @onSelect="handleBannerType"
        />
        <div class="d-flex" style="gap:20px; ">
          <div>
            <Button
              variant="primary"
              size="lg"
              @click="isShowModalAddBanner =!isShowModalAddBanner"
            >
              Add Banner
            </Button>
          </div>
          <div>
            <Button variant="primary" size="lg" @click="onClickEdit">
              {{ isEditSquence ? 'Cancel' : 'Edit Sequence' }}
            </Button>

            <Button
              v-if="isEditSquence"
              variant="primary"
              size="lg"
              :is-loading="isEditingSquance"
              @click="saveSquance"
            >
              Save
            </Button>
          </div>
        </div>
      </header>
      <div class="mt-5 p-4" style="background-color: #ffff; border-radius: 8px;">
        <BannerList
          :banners="banners"
          :is-editing-squance="isEditSquence"
          @onClickDelete="openDeleteModal"
          @onClickEdit="openEditModal"
          @onDropBanner="handleSquance"
        />
      </div>
    </div>
    <ModalAddBanner
      :is-show="isShowModalAddBanner"
      @onClose="isShowModalAddBanner = !isShowModalAddBanner"
      @refresh="getBanner"
    />
    <ModalConfirmation
      title="Delete Banner"
      :is-show="isShowModalDeleteBanner"
      :description="deleteDescription"
      :is-loading="isDeletingBanner"
      :data="selectedBanner"
      @onClose="isShowModalDeleteBanner = !isShowModalDeleteBanner"
      @delete="deleteBanner"
    />
    <ModalEditBanner
      :is-show="isShowModalEditBanner"
      :banner="selectedBanner"
      @onClose="isShowModalEditBanner = !isShowModalEditBanner"
      @refresh="getBanner"
    />
  </div>
</template>

<script>
import Button from 'components/button'
import SelecOption from 'components/dropdown/select-option'
import ModalAddBanner from '../components/banner/modal-add-banner.vue'
import BannerList from '../components/banner/banner-list.vue'
import MasterService from '../services'
import ModalConfirmation from '../components/modal/modal-delete-confirmation.vue'
import ModalEditBanner from '../components/banner/modal-edit-banner.vue'
export default {
  components: {
    Button,
    ModalAddBanner,
    BannerList,
    ModalConfirmation,
    ModalEditBanner,
    SelecOption

  },
  layout: 'navigation',
  data () {
    return {
      MasterService,
      isShowModalAddBanner: false,
      isShowModalEditBanner: false,
      isShowModalDeleteBanner: false,
      isEditSquence: false,
      isEditingSquance: false,
      bannerType: 'home',
      banners: [],
      defaultBanners: [],
      selectedBanner: null,
      isDeletingBanner: false,
      typeOptions: [
        {
          key: 'Home',
          value: 'home'
        },
        {
          key: 'App',
          value: 'app'
        },
        {
          key: 'Thankyou',
          value: 'thankyou'
        }
      ]
    }
  },
  computed: {
    deleteDescription () {
      if (this.selectedBanner) {
        return `Are you sure want to delete this banner? (${this.selectedBanner.name})`
      }
      return ''
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    this.getBanner()
  },
  methods: {
    handleBannerType (type) {
      this.bannerType = type.value
      this.getBanner()
    },
    async getBanner () {
      try {
        this.isShowModalAddBanner = false
        this.isShowModalEditBanner = false

        const getRes = await this.MasterService.getBanner({ type: this.bannerType })
        const { data } = getRes.data
        if (data) {
          this.banners = data
          this.defaultBanners = data
        }
      } catch (error) {
        console.error({ error })
      }
    },
    async deleteBanner (data) {
      try {
        this.isDeletingBanner = true
        if (!data) {
          return
        }
        const { uid } = data
        const deleteRes = await this.MasterService.deleteBanner(uid)

        if (deleteRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Banner successfully Deleted',
            color: 'bg-success',
            title: 'Success'
          })
          this.isShowModalDeleteBanner = false
          this.getBanner()
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error Occured, please Try Again Later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.error({ error })
      } finally {
        this.isDeletingBanner = false
      }
    },
    openDeleteModal (banner) {
      this.selectedBanner = banner
      this.isShowModalDeleteBanner = !this.isShowModalDeleteBanner
    },
    openEditModal (banner) {
      this.selectedBanner = banner
      this.isShowModalEditBanner = !this.isShowModalEditBanner
    },
    handleSquance (value) {
      this.banners = value
    },
    async saveSquance () {
      try {
        this.isEditingSquance = true
        const bannerUidList = this.banners.map(({ uid }) => uid)
        const editPayload = {
          type: this.bannerType,
          payload: {
            bannerUID: bannerUidList
          }
        }
        const editRes = await this.MasterService.editBannerSquance(editPayload)
        if (editRes.status === 200) {
          this.defaultBanners = this.banners
          this.$notifier.showMessage({
            content: `Banner Sequence for type: ${this.bannerType} Successfully Updated`,
            color: 'bg-success',
            title: 'Success'
          })
        }
      } catch (error) {
        this.$notifier.showMessage({
          content: 'Error Occured, please Try Again Later',
          color: 'bg-danger',
          title: 'Error'
        })
        console.error({ error })
      } finally {
        this.isEditSquence = false
        this.isEditingSquance = false
      }
    },
    onClickEdit () {
      if (this.isEditSquence) {
        this.banners = this.defaultBanners
        this.isEditSquence = !this.isEditSquence
      } else {
        this.isEditSquence = !this.isEditSquence
      }
    }
  }
}
</script>
<style scoped>
.header__banner{
  align-items: center;

}

.text__title{
    font-size: 24px;
    font-weight: 600;
}
.form__wrapper{
  min-width: 500px;
  background-color: rgb(183, 229, 220);
  padding: 24px;
  border-radius: 12px;

}

</style>
