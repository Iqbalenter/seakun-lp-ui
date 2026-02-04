<template>
  <Modal :is-show="modalConfig.show" :title="modalTitle" @onClose="onClose">
    <Field
      v-model="internalUrl"
      label="Internal URL"
      name="internalURL"
    />
    <div class="d-flex justify-content-end block mt-4">
      <Button variant="secondary" version="new" size="sm" add-class="create-btn" @click="onClose">
        Cancel
      </Button>
      <Button version="new" size="sm" add-class="create-btn ml-4" :is-loading="isLoading" @click="onSave">
        Save
      </Button>
    </div>
  </Modal>
</template>

<script>
import { Modal } from 'components/modal'
import Field from 'components/field/field.vue'
import Button from 'components/button'
import MasterService from '../../services'

export default {
  components: {
    Modal,
    Field,
    Button
  },
  props: {
    modalConfig: {
      type: Object,
      default: () => ({
        show: false,
        data: {}
      })
    }
  },
  data () {
    return {
      MasterService,
      internalUrl: '',
      isLoading: false
    }
  },
  computed: {
    modalTitle () {
      if (this.modalConfig?.data?.type === 'modal') {
        return 'Edit Popup'
      }
      return 'Edit Floating Button'
    }
  },
  watch: {
    modalConfig: {
      handler (val) {
        if (val) {
          this.internalUrl = val?.data?.internalUrl
        }
      },
      immediate: true
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    onClose () {
      this.$emit('close')
    },
    async onSave () {
      try {
        this.isLoading = true
        const { uid } = this.$route.query
        const formData = new FormData()
        formData.append('internalUrl', this.internalUrl)
        formData.append('type', this.modalConfig.data.type)
        const params = {
          uid,
          payload: formData
        }
        const editRes = await this.MasterService.editBanner(params)
        if (editRes.status === 200) {
          this.$notifier.showMessage({ content: 'Banner has been updated successfully.', color: 'bg-success', title: 'Success' })
          this.onClose()
          this.$emit('refresh')
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error Occured, please Try Again Later', color: 'bg-danger', title: 'Error' })
        console.error(error)
      } finally {
        this.isLoading = false
      }
    }
  }
}
</script>
