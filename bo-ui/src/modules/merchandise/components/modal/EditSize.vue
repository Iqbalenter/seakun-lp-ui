<template>
  <Modal :is-show="showModalEdit" :title="`Edit Size (${sizeData.size})`" @onClose="closeModal">
    <div>
      <Field
        v-model="sizeData.additionalPrice"
        :value="sizeData.additionalPrice"
        label="Additional Price"
        type="text"
        name="additional-price"
      />
      <section>
        <p class="mb-1">
          Status:
        </p>
        <Toggle
          v-model="sizeData.isActive"
          class="mb-4"
          name="active"
          label="Active"
          :true-value="1"
          :false-value="0"
          :checked="sizeData.isActive === 1"
        />
      </section>
    </div>
    <template #modal-footer>
      <div class="w-100 d-flex justify-content-between">
        <Button @click="closeModal">
          Cancel
        </Button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoading"
          @click="editSize"
        >
          Save
        </Button>
      </div>
    </template>
  </Modal>
</template>

<script>
import Modal from 'components/modal'
import { Field } from 'components/field'
import Button from 'components/button'
import Toggle from 'components/input/togle'
import MasterService from '../../services/master'

export default {
  components: {
    Modal,
    Field,
    Button,
    Toggle

  },
  props: {
    data: {
      type: Object,
      default: () => {}
    },
    showModalEdit: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      sizeData: {},
      isLoading: false,
      MasterService
    }
  },
  watch: {
    data: {
      handler (newVal) {
        this.sizeData = { ...newVal }
      },
      deep: true,
      immediate: true
    }
  },
  mounted () {
    this.MasterService = new MasterService()
  },
  methods: {
    closeModal () {
      this.$emit('onClose')
    },
    async editSize () {
      try {
        this.isLoading = true
        const { uid, additionalPrice, isActive } = this.sizeData
        const payload = {
          isActive,
          additionalPrice: parseInt(additionalPrice)
        }
        const editRes = await this.MasterService.editVariantSize(uid, payload)
        if (editRes.status === 200) {
          this.$notifier.showMessage({
            content: 'Size updated successfully',
            color: 'bg-success',
            title: 'Success'
          })
          this.$emit('handleUpdated', { ...payload, uid })
          this.closeModal()
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>
