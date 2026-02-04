<template>
  <div class="w-100 px-3">
    <Card class="w-100 shadow-sm card-reminder" :class="{'border-check' : dataReminder.isDone === 1, 'border-failed' : dataReminder.isDone === 2}">
      <template #card-header>
        <div class="d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center">
            <p class="m-0 mr-2 font-weight-bold text-gray">
              {{ dataReminder.orderNumber }}
            </p>
            <p
              class="m-0"
            >
              Phone: <span class="text-primary" role="button" @click="clickCopyHandler(dataReminder.phoneNumber)">{{ dataReminder.phoneNumber }}</span>
            </p>
            <p
              class="m-0 ml-2"
            >
              Email: <span class="text-primary" role="button" @click="clickCopyHandler(dataReminder.email)">{{ dataReminder.email }}</span>
            </p>
            <div v-if="dataReminder.isHost == 1" class="d-flex align-items-center ml-2">
              <Labels
                variant="warning"
                class="ml-2"
                text="User Host"
              />
            </div>
            <div v-if="dataReminder.isDone === 1" class="ml-2 text-success">
              <font-awesome-icon class="fa-2x" icon="check-circle" />
            </div>
            <div v-if="dataReminder.isDone === 2" class="ml-2 text-danger">
              <font-awesome-icon class="fa-2x" icon="times-circle" />
            </div>
            <div v-if="showWhatsappReminderIcon" class="ml-2 d-flex align-items-center ">
              <img :src="whatsappReminderIcon" alt="whatsapp-icon" class="whatsapp-reminder-icon">
              <p class="label__reminder__wa" :class="labelReminderWaStyle(dataReminder.status)">
                {{ dataReminder.status }}
              </p>
            </div>
          </div>
          <div>
            <Button v-if="isWaReminderFailed" variant="outline-primary" class="mr-2" size="sm" @click="$emit('onClickResendWhatsApp')">
              Resend WhatsApp
            </Button>
            <Button v-if="dataReminder.type === 'r1' && dataReminder.isDone === 2" variant="outline-primary" class="mr-2" size="sm" @click="$emit('onClickResendReminder')">
              Resend reminder
            </Button>
            <Button variant="outline-primary" size="sm" @click="onClickCopySubject">
              Copy Subject
            </Button>
            <Button variant="primary" size="sm" @click="clickCopyHandler(dataReminder.template)">
              Copy Template
            </Button>
          </div>
        </div>
      </template>
      <template #card-body>
        <div>
          <textarea
            id=""
            style="width: 100%"
            name=""
            rows="8"
            :value="dataReminder.template"
            disabled
          />
        </div>
      </template>
      <template #card-footer class="d-flex align-items-center">
        <div class="float-right d-inline ml-3">
          <Button variant="primary" size="sm" @click="$emit('onClickEditReminder')">
            Edit Reminder
          </Button>
        </div>
        <template v-if="dataReminder.type == 'r1'">
          <div class="reminder-footer d-flex justify-content-between align-items-center">
            <div>
              Reminder date: {{ moment.unix(dataReminder.createdAt).format('DD-MM-YYYY') }}
            </div>
            <div class="mt-2">
              <Togle
                name="Done"
                :value="dataReminder.isDone"
                :checked="dataReminder.isDone === 1"
                label="Done"
                :disabled="dataReminder.isDone === 1"
                @change="$emit('onEditReminderStatus', dataReminder)"
              />
            </div>
          </div>
        </template>

        <template v-else-if="dataReminder.type == 'r2'">
          <div class="reminder-footer d-flex justify-content-between align-items-center">
            <div>
              Expired date: {{ moment.unix(dataReminder.createdAt).format('DD-MM-YYYY') }}
            </div>
            <div class="mt-2">
              <Togle
                name="Done"
                :value="dataReminder.isDone"
                :checked="dataReminder.isDone === 1"
                label="Done"
                :disabled="dataReminder.isDone === 1"
                @change="$emit('onEditReminderStatus', dataReminder)"
              />
            </div>
          </div>
        </template>
      </template>
    </Card>
  </div>
</template>

<script>
import Labels from 'components/label'
import Card from 'components/card/card'
import Button from 'components/button'
import { Togle } from 'components/input'
import moment from 'moment'

export default {
  components: {
    Card,
    Button,
    Togle,
    Labels
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false
    },
    dataReminder: {
      type: Object,
      default: () => {}
    },
    reminderType: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      moment
    }
  },
  computed: {
    showWhatsappReminderIcon () {
      const reminderStatus = this.dataReminder?.status || ''
      const isR2 = this.dataReminder?.type === 'r2'
      const validStatuses = ['FAILED', 'PENDING', 'DELIVERED', 'READ', 'SENT', 'UNDELIVERED', 'DELIVERY_UNKNOWN']
      return validStatuses.includes(reminderStatus) && isR2
    },
    whatsappReminderIcon () {
      const status = this.dataReminder?.status ?? ''
      switch (status) {
        case 'DELIVERED':
        case 'READ':
        case 'SENT':
          return require('images/icon/reminder-success.svg')
        case 'PENDING':
          return require('images/icon/reminder-pending.svg')
        default:
          return require('images/icon/reminder-failed.svg')
      }
    },
    isWaReminderFailed () {
      const reminderStatus = this.dataReminder?.status ?? ''
      const isR2 = this.dataReminder?.type === 'r2'
      const validStatuses = ['FAILED', 'UNDELIVERED', 'DELIVERY_UNKNOWN']
      return isR2 && validStatuses.includes(reminderStatus)
    }

  },
  methods: {
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    onClickCopySubject () {
      const subject = this.reminderType === 'r2' ? 'Masa Berlangganan Kamu Berakhir Hari Ini - Seakun.id' : 'Reminder Tagihan Bulanan Seakun'
      this.clickCopyHandler(subject)
    },
    labelReminderWaStyle (status) {
      switch (status) {
        case 'SENT':
        case 'READ':
        case 'DELIVERED':
          return 'label__green'
        case 'FAILED':
        case 'UNDELIVERED':
        case 'DELIVERY_UNKNOWN':
          return 'label__red'
        default:
          return 'label__yellow'
      }
    }
  }
}
</script>

<style scoped>
.text-gray {
  color: rgb(176, 176, 176);
}
.reminder-footer {
  background-color: white !important;
}
.card-reminder {
  border-radius: 20px;
}
.border-check {
  border: 5px solid green;
  animation: pulse 2s infinite;
}
.border-failed {
  border: 5px solid red;
  animation: pulse-fail 2s infinite;
}
.whatsapp-reminder-icon{
  width: 35px;
  display: block;
  margin-bottom: 10px;
  margin-left: 4px;

}

@keyframes pulse {
0%   { border-color: rgba(0, 128, 0, 0.8); }
50%  { border-color: rgba(0, 128, 0, 0.2); }
100% { border-color: rgba(0, 128, 0, 0.8); }
}
@keyframes pulse-fail {
0%   { border-color: rgba(255, 0, 0, 0.8); }
50%  { border-color: rgba(255, 0, 0, 0.2); }
100% { border-color: rgba(255, 0, 0, 0.8); }
}
.label__reminder__wa{
  font-weight: 500;
  font-size: 14px;
  margin-top: 12px;
  margin-left: 8px;

}
.label__green {
  background-color: #e6f7e9;
  color: #0f8f32;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  display: inline-block;
}

.label__red {
  background-color: #fdeaea;
  color: #d93025;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  display: inline-block;
}

.label__yellow {
  background-color: #fff7d6;
  color: #a67c00;
  padding: 4px 10px;
  border-radius: 6px;
  font-size: 12px;
  font-weight: 600;
  display: inline-block;
}

</style>
