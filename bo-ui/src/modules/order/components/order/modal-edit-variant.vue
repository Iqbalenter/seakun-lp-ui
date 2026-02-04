<template>
  <Modal
    v-if="showModal"
    :is-show="showModal"
    title="Edit Variant"
    @onClose="onClose"
  >
    <div v-if="isAllowedChangePackage" class="mb-2">
      <SelectOptions
        :init-value="packageUid"
        :data-list="packageList"
        label="Choose Package"
        name="packageList"
        @chooseOption="onClickPackageList"
      />
    </div>
    <div class="p-2">
      <div v-if="isFetchingVariant" class="space__y--4">
        <div>
          <Shimmer />
        </div>
        <div>
          <Shimmer />
        </div>
        <div>
          <Shimmer />
        </div>
        <div>
          <Shimmer />
        </div>
      </div>
      <div v-else class="space__y--4">
        <section
          v-for="(item, index) in variants"
          :key="index"
          @click="selectedVariant = item.duration"
        >
          <label class="list__variant" style="cursor: pointer">
            <input
              v-model="selectedVariant"
              type="radio"
              name="variant"
              :value="item"
            >
            {{ item.duration }} Bulan ({{ toRupiah(item.grandTotal) }})
          </label>
        </section>
      </div>
    </div>
    <template #modal-footer>
      <div class="w-100 d-flex justify-content-between">
        <Button @click="onClose">
          Close
        </Button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isEditingVariant"
          @click="editVariant"
        >
          Save
        </Button>
      </div>
    </template>
  </Modal>
</template>

<script>
import Button from 'components/button'
import { Modal } from 'components/modal'
import { mapActions, mapGetters } from 'vuex'
import { toRupiah } from 'helper/utils/currency'
import Shimmer from 'components/shimmer'
import SelectOptions from 'components/input/select-options'
import { allowedUser } from 'shared/constant/allowed-user'
import MasterService from '../../services/master'
import OrderService from '../../services'

export default {
  components: {
    Button,
    Modal,
    Shimmer,
    SelectOptions
  },
  data: () => ({
    MasterService,
    OrderService,
    allowedUser,
    variants: [],
    packages: [],
    selectedVariant: null,
    isFetchingVariant: true,
    isEditingVariant: false,
    providerUid: '',
    packageUid: '',
    isFetchingPackage: true
  }),
  computed: {
    ...mapGetters({
      getOrderDetails: 'order/getOrderDetails'
    }),
    showModal () {
      return this.getOrderDetails.showModal
    },
    packageList () {
      if (this.packages.length > 0) {
        return this.packages.map(item => ({
          text: item.notes || item.name,
          value: item.uid
        }))
      }
      return []
    },
    isAllowedChangePackage () {
      return !this.isFetchingPackage && (this.allowedUser.includes(this.$cookies.get('username')) || this.getOrderDetails.data?.packageVariant?.providerSlug === 'spotify')
    }
  },
  watch: {
    showModal (value) {
      if (value && this.getOrderDetails?.data?.package?.uid) {
        this.packageUid = this.getOrderDetails.data.package.uid
        this.providerUid = this.getOrderDetails.data.package.providerUid
        this.fetchPackage()
        this.fetchVariant(this.packageUid)
      }
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
    this.OrderService = new OrderService(this)
  },
  methods: {
    toRupiah,
    ...mapActions({
      setShowModalEditVariant: 'order/setShowModalEditVariant',
      updateOrderVariants: 'order/updateOrderVariants'
    }),
    onClose () {
      this.setShowModalEditVariant(false)
    },
    onClickPackageList (value) {
      this.packageUid = value
      this.fetchVariant(value)
    },
    async fetchPackage () {
      try {
        this.isFetchingPackage = true
        const getRes = await this.MasterService.getPackage({ providerUid: this.providerUid, page: 1, limit: 100 })
        if (getRes.data.meta.code === 200) {
          const { data } = getRes.data
          this.packages = data
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isFetchingPackage = false
      }
    },
    async fetchVariant (packageUid) {
      try {
        this.isFetchingVariant = true
        const getRes = await this.MasterService.getPackageVariant(packageUid)
        if (getRes.data.meta.code === 200) {
          const { data } = getRes.data
          this.variants = data
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isFetchingVariant = false
      }
    },
    async editVariant () {
      try {
        this.isEditingVariant = true
        const { customer, uid } = this.getOrderDetails.data

        const payload = {
          customerUid: customer.uid,
          orderUid: uid,
          packageVariantUid: this.selectedVariant.uid
        }
        const editRes = await this.OrderService.editPackageVariant(payload)

        if (editRes.status === 200) {
          const { data } = editRes.data

          this.updateOrderVariants(data)
          this.$notifier.showMessage({
            content: 'Variant updated successfully',
            color: 'bg-success',
            title: 'Success'
          })
          this.$activityTracker.add(`Update variant order ${data.orderNumber} to ${data.packageVariant.name}`)
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isEditingVariant = false
        this.setShowModalEditVariant(false)
      }
    }
  }
}
</script>
<style scoped>
.list__variant:hover {
  color: #8dcabe;
}
.space__y--4 > * + * {
  margin-top: 12px;
}
</style>
