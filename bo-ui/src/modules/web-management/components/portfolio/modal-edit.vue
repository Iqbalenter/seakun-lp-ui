<template>
  <Modal :is-show="isShow" :title="modalTitle" @onClose="$emit('onClose')">
    <Field
      v-model="dataPortfolio.user"
      :value="dataPortfolio.user"
      label="User"
      type="text"
      name="user"
    />
    <Field
      v-model="dataPortfolio.transaction"
      :value="dataPortfolio.transaction"
      label="Transaction"
      type="text"
      name="transaction"
    />
    <Field
      v-model.number="dataPortfolio.service"
      :value="dataPortfolio.service"
      label="Service"
      type="number"
      name="service"
    />
    <Field
      v-model="dataPortfolio.rating"
      :value="dataPortfolio.rating"
      label="Rating"
      type="text"
      name="rating"
    />
    <Field
      v-model="dataPortfolio.androidRating"
      :value="dataPortfolio.androidRating"
      label="Android Rating"
      type="text"
      name="androidRating"
    />
    <Field
      v-model="dataPortfolio.iosRating"
      :value="dataPortfolio.iosRating"
      label="IOS Rating"
      type="text"
      name="iosRating"
    />
    <template #modal-footer class="button__wrapper">
      <Button variant="secondary" @click="$emit('onClose')">
        Cancel
      </Button>
      <Button @click="onConfirmation">
        Change
      </Button>
    </template>
  </Modal>
</template>

<script>
import { Field } from 'components/field'
import Button from 'components/button'
import { Modal } from '../../../../shared/components/modal'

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
    portfolio: {
      type: Object,
      default: () => {}
    }
  },
  data: () => ({
    dataPortfolio: { service: 0 }
  }),
  computed: {
    modalTitle () {
      return 'Change Portfolio'
    }
  },
  watch: {
    portfolio: {
      handler (newVal) {
        this.dataPortfolio = { ...newVal }
      },
      deep: true,
      immediate: true
    }
  },
  mounted () {
  },
  methods: {
    onConfirmation () {
      this.$emit('onConfirmation', this.dataPortfolio)
    }
  }
}
</script>
<style scoped>
.button__wrapper {
  display: flex;
  border-top: 1px solid #dee2e6;
  padding-top: 20px;
  justify-content: end;
  gap: 20px;
  margin-top: 32px;
}
.description {
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 18px;
  font-weight: 500;
  height: 50px;
}
</style>
