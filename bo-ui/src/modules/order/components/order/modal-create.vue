<template>
  <Modal :is-show="showModalCreate" title="Create Provider" @onClose="onChangeModalCreate">
    <ValidationObserver v-slot="{ handleSubmit }">
      <div>
        <Field v-model="name" label="Name" name="Name" rules="required|min:3" />
        <Field v-model="suffix" label="Sufix" type="sufix" name="Password" rules="required|min:3" />
        <Togle v-model="isActive" name="Active" label="Active" />
        <div class="custom-control custom-switch">
          <input id="customSwitch1" type="checkbox" class="custom-control-input">
          <!-- <label  v-model="isActive" class="custom-control-label" for="customSwitch1"> Active</label> -->
        </div>
      </div>
      <div class="modal-footer justify-content-between">
        <Button
          :disabled="isLoadingCreateProvider"
          @click="onChangeModalCreate"
        >
          Close
        </button>
        <Button
          type="button"
          variant="primary"
          :is-loading="isLoadingCreateProvider"
          @click="handleSubmit(onSubmitCreateProvider)"
        >
          Save changes
        </button>
      </div>
    </ValidationObserver>
  </Modal>
</template>

<script>
import { ValidationObserver, extend } from 'vee-validate'
import { required, min } from 'vee-validate/dist/rules'
import Button from 'components/button'
import { Modal } from 'components/modal'
import { Togle } from 'components/input'
import { Field } from 'components/field'

extend('min', {
  ...min,
  params: ['length'],
  message: 'The {_field_} field must have at least {length} characters'
})
extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  name: 'ModalCreat',
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal,
    Togle
  },
  props: {
    showModalCreate: {
      type: Boolean,
      default: false
    },
    isLoadingCreateProvider: {
      type: Boolean,
      default: false
    }
  },
  data: () => ({
    name: '',
    suffix: '',
    isActive: false
  }),
  methods: {
    onChangeModalCreate () {
      this.$emit('onChangeModalCreate')
    },
    onSubmitCreateProvider () {
      const { name, suffix, isActive } = this
      this.$emit('onSubmitCreateProvider', { name, suffix, isActive: isActive ? 1 : 0 })
    }
  }
}
</script>

<style>

</style>
