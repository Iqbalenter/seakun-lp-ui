<template>
  <Modal :is-show="isShow" title="Edit Account Credentials" @onClose="onClose">
    <div v-for="(member, id) in members" :key="id">
      <Field
        v-model="member.profileName"
        :value="member.profileName"
        :label="member.name"
        :disabled="isLoading"
        name="profileName"
        @enterKey="saveProfile(member)"
      />
    </div>

    <template #modal-footer>
      <div class="justify-content-end">
        <Button
          @click="onClose"
        >
          Close
        </Button>
      </div>
    </template>
  </Modal>
</template>

<script>
import Button from 'components/button'
import { Modal } from 'components/modal'
import { Field } from 'components/field'
import OrderService from 'order/services'

export default {
  components: {
    Field,
    Button,
    Modal
  },
  props: {
    dataMembers: {
      type: Array,
      default: () => ([])
    },
    isShow: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    OrderService,
    members: [],
    isLoading: false
  }),
  watch: {
    dataMembers: {
      handler (val) {
        this.members = val.filter((member) => {
          return member.isOccupied === 1
        })
      },
      immediate: true
    }
  },
  mounted () {
    this.OrderService = new OrderService(this)
  },
  methods: {
    onClose () {
      this.$emit('onClose')
    },
    async saveProfile (data) {
      this.isLoading = true
      const { OrderService } = this
      const { profileEmail, profileName, profilePhone } = data

      const param = {
        uid: data.orderUid,
        payload: {
          profileEmail, profilePhone, profileName
        }
      }

      try {
        const saveProfile = await OrderService.editProfile(param.uid, param.payload)
        if (saveProfile.status === 200) {
          this.$notifier.showMessage({ content: 'Success edit profile', color: 'bg-success', title: 'Success' })
        }
      } catch (error) {
        console.error(error)
        this.$notifier.showMessage({ content: 'Failed to save profile', color: 'bg-danger', title: 'Error' })
      }
      this.isLoading = false
    }
  }
}
</script>
