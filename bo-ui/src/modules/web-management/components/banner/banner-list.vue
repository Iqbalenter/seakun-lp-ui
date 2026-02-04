<template>
  <div class="section__content">
    <div class="d-flex title__content">
      <p class="">
        {{ title }}
      </p>
      <img
        src="../../../../../src/shared//assets//images/icon/switch.svg"
        alt="switch"
        style="cursor: pointer; width:22px"
        @click="isMobilePreview = !isMobilePreview"
      >
    </div>
    <div>
      <section v-if="bannerList.length > 0">
        <div class="banner__wrapper">
          <div
            v-for="(item, index) in bannerList"
            :key="index"
            class="banner__card"

            :draggable="isEditingSquance"
            :class="[isMobilePreview ? 'banner__mobile':'banner__desktop',{'cursor__pointer':isEditingSquance}]"
            @dragstart="onDragStart(index)"
            @dragover.prevent
            @drop="onDrop(index)"
          >
            <img :draggable="isEditingSquance" :src="imageSrc(item)" style="width: 100%;" :style="{height: isMobilePreview ?'200px' :'120px'}">
            <BannerDetail :data="item" />

            <section class="d-flex justify-content-between" style="align-items: center;">
              <div class="d-flex">
                <p role="button" class="text-info mb-0" @click="onClickActionBtn(item,'edit')">
                  Edit
                </p>
                <p class="ml-3 mb-0 text-danger" role="button" @click="onClickActionBtn(item,'delete')">
                  Delete
                </p>
              </div>
              <Toggle
                v-model="item.isActive"
                name="active"
                :true-value="1"
                :false-value="0"
                :checked="item.isActive === 1"
                @change="val => handleBannerStatus(val,item,index)"
              />
            </section>
          </div>
        </div>
      </section>
      <section v-else>
        Data tidak ditemukan
      </section>
    </div>
    <ModalConfirmation
      title="Update Banner Status"
      :is-show="isShowModalUpdateStatus"
      :description="descriptionModal"
      :data="selectedBanner"
      :is-loading="isEditingBannerStatus"
      @onClose="closeModal"
      @onConfirmation="setBannerStatus"
    />
  </div>
</template>

<script>
import Toggle from 'components/input/togle'
import ModalConfirmation from '../modal/modal-confirmation.vue'
import MasterService from '../../services'
import BannerDetail from './banner-detail.vue'

export default {
  components: {
    BannerDetail,
    Toggle,
    ModalConfirmation
  },
  props: {
    banners: {
      type: Array,
      default: () => []
    },
    isEditingSquance: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      MasterService,
      isMobilePreview: true,
      draggedIndex: null,
      bannerList: [],
      selectedBanner: {},
      isShowModalUpdateStatus: false,
      isEditingBannerStatus: false
    }
  },
  computed: {
    title () {
      if (this.isMobilePreview) {
        return 'Mobile Preview'
      }
      return 'Desktop Preview'
    },
    descriptionModal () {
      const status = this.selectedBanner.isActive ? 'activate' : 'disable'
      return `Are you sure want to  ${status} this banner?`
    }
  },
  watch: {
    banners: {
      handler (value) {
        if (value.length > 0) {
          this.bannerList = [...value]
        }
      },
      immediate: true
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    onDragStart (index) {
      this.draggedIndex = index
    },
    onDrop (dropIndex) {
      const draggedCard = this.bannerList[this.draggedIndex]
      this.bannerList.splice(this.draggedIndex, 1)
      this.bannerList.splice(dropIndex, 0, draggedCard)
      this.draggedIndex = null
      this.$emit('onDropBanner', this.bannerList)
    },
    imageSrc (data) {
      if (data) {
        if (this.isMobilePreview) {
          return data.mobileImage
        }
        return data.desktopImage
      }
    },
    onClickActionBtn (item, type) {
      switch (type) {
        case 'delete':
          this.$emit('onClickDelete', item)
          break
        case 'edit':
          this.$emit('onClickEdit', item)
          break

        default:
          break
      }
    },
    handleBannerStatus (status, data, index) {
      this.isShowModalUpdateStatus = !this.isShowModalUpdateStatus
      this.selectedBanner = {
        ...data,
        isActive: status,
        index
      }
    },
    async setBannerStatus (bannerData) {
      try {
        this.isEditingBannerStatus = true
        const { uid, isActive } = bannerData
        const payload = {
          uid,
          status: isActive
        }
        const editRes = await this.MasterService.editBannerStatus(payload)
        if (editRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Banner status successfully updated',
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
        this.isShowModalUpdateStatus = false
        this.isEditingBannerStatus = false
      }
    },
    closeModal () {
      const idx = this.selectedBanner.index
      const status = this.selectedBanner.isActive === 1 ? 0 : 1

      this.bannerList[idx].isActive = status

      this.isShowModalUpdateStatus = !this.isShowModalUpdateStatus
    }

  }
}
</script>

<style scoped>
*{
  margin: 0;
  padding: 0;
}
.section__content{
    width: 100%;
    padding: 30px 20px;
    border: 1px solid #86D0C1;
    border-radius: 12px;
    background-color: #ffff;
    position: relative;
  }
  .title__content{
    position: absolute;
    top: -17px;
    font-weight: 600;
    font-size: 20px;
    padding: 0 8px;
    min-width: 20px;
    background-color: #ffff;
    gap:12px
  }
  .banner__mobile{
    width: 240px;

  }
  .banner__wrapper{
    display: flex;
    flex-wrap: wrap;
    gap: 10px;

  }
  .banner__desktop{
    width: 100%;
    max-width: 400px;
  }
  .banner__card{
    padding: 10px;
    background-color: #e4fffa;
    border-radius: 12px;

  }
  .cursor__pointer{
    cursor: pointer;
  }

</style>
