<template>
  <div class="content-header">
    <p class="text__title">
      Maintenance Settings
    </p>
    <div class="form__wrapper">
      <div>
        <div class="detail__item">
          <p>Status: </p>
          <p>{{ activeStatus ? 'ON':'OFF' }}</p>
        </div>
        <div v-if="activeStatus" class="detail__item">
          <p>Active Until: </p>
          <p>{{ activeUntil }}</p>
        </div>
        <div class="detail__item">
          <p>Modified At: </p>
          <p>{{ modifiedAt }}</p>
        </div>
        <div class="detail__item">
          <p>Modified By: </p>
          <p>{{ maintenanceDetails.modifiedBy }}</p>
        </div>
      </div>
      <div v-if="!activeStatus">
        <hr>
        <Field
          v-model="maintenanceDetails.activeUntil"
          :value="maintenanceDetails.activeUntil"
          label="Set maintenance finish time"
          type="datetime-local"
          name="activeUntil"
          rules="required"
        />
      </div>
      <div class="button__style">
        <Button variant="primary" size="lg" :is-loading="isLoading" @click="showModal = !showModal">
          {{ !activeStatus? 'Turn On' :'Turn Off' }}
        </Button>
      </div>
    </div>
    <ModalConfirmation
      :is-show="showModal"
      :is-active="maintenanceDetails.isActive"
      @onClose="showModal = !showModal"
      @onConfirmation="editMaintenance"
    />
  </div>
</template>

<script>
import { Field } from 'components/field'
import moment from 'moment'
import { extend } from 'vee-validate'
import { required } from 'vee-validate/dist/rules'
import Button from 'components/button'
import MasterService from '../services'
import ModalConfirmation from '../components/modal-confirmation.vue'

extend('required', {
  ...required,
  message: 'This field is required'
})

export default {
  components: {
    Field,
    Button,
    ModalConfirmation
  },
  layout: 'navigation',
  middleware: ['authorize'],
  data () {
    return {
      MasterService,
      isLoading: true,
      showModal: false,
      maintenanceDetails: {
        isActive: 0,
        activeUntil: 0
      },
      activeUntil: 0
    }
  },
  computed: {
    activeStatus () {
      return this.maintenanceDetails.isActive === 1
    },
    modifiedAt () {
      const { modifiedAt } = this.maintenanceDetails
      if (modifiedAt) {
        return moment.unix(modifiedAt).format('D MMMM YYYY, HH:mm')
      }
      return '_'
    }
  },

  mounted () {
    this.MasterService = new MasterService(this)
    this.fetchMaintenanceDetails()
  },
  methods: {
    async fetchMaintenanceDetails () {
      try {
        this.isLoading = true
        const fetchRes = await this.MasterService.getMaintenanceStatus({
          platform: 'main'
        })
        if (fetchRes.status === 200) {
          const { data } = fetchRes.data
          const activeUntil = moment.unix(data.activeUntil).format('YYYY-MM-DDTHH:mm')

          this.maintenanceDetails = {
            ...data,
            activeUntil
          }

          this.activeUntil = moment.unix(data.activeUntil).format('D MMMM YYYY, HH:mm')
        }
      } catch (error) {
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    async editMaintenance () {
      try {
        this.showModal = false
        this.isLoading = true
        const { isActive, activeUntil, uid } = this.maintenanceDetails
        const payload = {
          isActive: isActive ? 0 : 1,
          activeUntil: this.updateUnixTimestamp(activeUntil)
        }
        const editRes = await this.MasterService.editMaintenance({ uid, payload })
        if (editRes.status === 200) {
          this.$notifier.showMessage({ content: 'Maintenance is updated successfully', color: 'bg-success', title: 'Success' })
          this.fetchMaintenanceDetails()
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    updateUnixTimestamp (date) {
      if (date) {
        return moment(date, 'YYYY-MM-DDTHH:mm').unix()
      }
    }
  }
}
</script>
<style scoped>
.text__title{
  font-size: 24px;
  font-weight: 600;
}
.form__wrapper{
  width: 500px;
  background-color: white;
  padding: 24px;
  border-radius: 12px;

}
.form__wrapper> * + * {
  margin-top: 16px;
}
.button__style{
  display: flex;
  justify-content: end;
}

.detail__item{
  display: flex;
  align-items: center;
  justify-content: space-between;
}

</style>
