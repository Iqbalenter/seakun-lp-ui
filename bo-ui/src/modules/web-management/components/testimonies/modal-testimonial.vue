<template>
  <Modal :is-show="isShow" :title="title" @onClose="$emit('onClose')">
    <ValidationObserver v-slot="{ handleSubmit }">
      <form @submit.prevent="handleSubmit(onSubmit) ">
        <Field
          v-model="form.platform"
          :value="form.platform"
          rules="required"
          label="Platform"
          type="text"
          name="platform"
          placeholder="Type here..."
        />
        <Field
          v-model="form.name"
          :value="form.name"
          label="Name"
          rules="required"
          type="text"
          name="name"
          placeholder="Name"
        />
        <Field
          v-model="form.date"
          :value="form.date"
          rules="required"
          label="Date"
          name="date"
          type="date"
        />
        <Field
          v-model="form.source"
          :value="form.source"
          rules="required"
          label="Source"
          name="source"
          placeholder="Source"
        />
        <div class="button__wrapper">
          <Button variant="secondary" @click="$emit('onClose')">
            Cancel
          </Button>
          <Button :is-loading="isLoading" @click="handleSubmit(onSubmit)">
            {{ textBtn }}
          </Button>
        </div>
      </form>
    </ValidationObserver>
  </Modal>
</template>

<script>
import { Field } from 'components/field'
import Button from 'components/button'
import { ValidationObserver, extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import moment from 'moment'
import { Modal } from '../../../../shared/components/modal'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  components: {
    ValidationObserver,
    Field,
    Button,
    Modal
  },
  props: {
    isShow: {
      type: Boolean,
      default: false
    },

    isLoading: {
      type: Boolean,
      default: false
    },
    testimonyData: {
      type: Object,
      default: () => {}
    }
  },
  data () {
    return {
      form: {
        platform: '',
        name: '',
        date: '',
        source: ''
      }
    }
  },
  computed: {
    title () {
      if (this.isEdit) {
        return 'Edit Testimonial'
      }
      return 'Create Testimonial'
    },
    isEdit () {
      return this.testimonyData && this.testimonyData.name
    },
    textBtn () {
      if (this.isEdit) {
        return 'Change'
      }
      return 'Create'
    }
  },
  watch: {
    testimonyData: {
      handler (value) {
        if (this.isShow && value) {
          const { platform, name, date, source } = this.testimonyData
          this.form = {
            platform,
            name,
            date: moment.unix(date).format('YYYY-MM-DD'),
            source
          }
        }
      }
    }
  },
  methods: {
    onSubmit () {
      const { date } = this.form
      this.form.date = this.updateUnixTimestamp(date)
      if (!this.isEdit) {
        this.$emit('createTestimonial', this.form)
      } else {
        this.$emit('editTestimonial', this.form)
      }
    },
    updateUnixTimestamp (date) {
      if (date) {
        return moment(date, 'YYYY-MM-DD').unix()
      }
    }
  }
}
</script>
<style scoped>
.button__wrapper{
  display: flex;
  justify-content: end;
  gap: 8px;
  margin-top: 20px;
}
</style>
