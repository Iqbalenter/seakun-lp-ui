<template>
  <Modal :is-show="isShow" :title="modalTitle" @onClose="$emit('onClose')">
    <p v-if="isAllowedUser" class="description text-center">
      {{ description }}
    </p>
    <div v-else>
      <Field
        v-model="authenticationPin"
        :value="authenticationPin"
        label="Authentication Pin"
        type="text"
        name="authenticationPin"
      />
    </div>

    <template #modal-footer class="button__wrapper">
      <Button variant="secondary" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button @click="onConfirmation">
        {{ isActive === 1 ? 'Turn off' : 'Turn on' }}
      </Button>
    </template>
  </Modal>
</template>

<script>
import { Field } from 'components/field'
import Button from 'components/button'
import { Modal } from '../../../shared/components/modal'
import { superAdmin } from '../../../shared/constant/allowed-user'
import { authPin } from '../../../shared/constant/constant'

export default {
  components: {
    Modal,
    Field,
    Button
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    },
    isActive: {
      type: Number,
      default: 0
    }
  },
  data () {
    return {
      authPin,
      authenticationPin: ''
    }
  },
  computed: {
    isAllowedUser () {
      const email = this.$cookies.get('username')
      return superAdmin.includes(email)
    },
    description () {
      const active = this.isActive === 1
      if (!active) {
        return 'Are you sure you want to turn on maintenance page?'
      }
      return 'Are you sure you want to turn off maintenance page?'
    },
    modalTitle () {
      return this.isActive === 1 ? 'Turn Off Maintenance' : 'Turn On Maintenance'
    }
  },
  methods: {
    onConfirmation () {
      if (this.isAllowedUser) {
        this.$emit('onConfirmation')
        return
      }
      if (this.authenticationPin === authPin.L2) {
        this.$emit('onConfirmation')
      } else {
        this.$notifier.showMessage({ content: 'Wrong pin', color: 'bg-danger', title: 'Error' })
      }
    }
  }

}
</script>
<style scoped>
.button__wrapper{
  display: flex;
  border-top: 1px solid #dee2e6;
  padding-top: 20px;
  justify-content: end;
  gap: 20px;
  margin-top: 32px;
}
.description{
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  height: 50px;
}
</style>
