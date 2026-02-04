<template>
  <div class="w-100 px-3">
    <Card class="w-100 shadow-sm card-reminder" :class="{'border-check' : dataReminder.status === 1, 'border-failed' : dataReminder.status === 2}">
      <template #card-header>
        <div class="d-flex justify-content-between align-items-center">
          <div class="d-flex align-items-center">
            <p
              class="m-0"
            >
              <span class="text-primary font-weight-bold" role="button" @click="clickCopyHandler(dataReminder.orderNumber)">{{ dataReminder.orderNumber }}</span>
            </p>
            <p
              class="m-0 ml-2"
            >
              Phone: <span class="text-primary" role="button" @click="clickCopyHandler(dataReminder.customerPhone)">{{ dataReminder.customerPhone }}</span>
            </p>
            <p
              class="m-0 ml-2"
            >
              Email: <span class="text-primary" role="button" @click="clickCopyHandler(dataReminder.customerEmail)">{{ dataReminder.customerEmail }}</span>
            </p>
            <p
              class="m-0 ml-2"
            >
              <span class="text-primary font-weight-bold" role="button" @click="onClickCopySubject">Copy Subject</span>
            </p>
            <div v-if="dataReminder.status === 1" class="ml-2 text-success">
              <font-awesome-icon class="fa-2x" icon="check-circle" />
            </div>
            <div v-if="dataReminder.status === 2" class="ml-2 text-danger">
              <font-awesome-icon class="fa-2x" icon="times-circle" />
            </div>
          </div>
          <div>
            <Button v-if="dataReminder.status === 2" variant="outline-primary" class="mr-2" size="sm" @click="$emit('onClickResendReminder')">
              Resend reminder
            </Button>
            <Button variant="primary" size="sm" @click="onClickCopyTemplate(dataReminder.whatsappTemplate)">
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
            :value="dataReminder.whatsappTemplate"
            disabled
          />
        </div>
      </template>
    </Card>
  </div>
</template>

<script>
import Card from 'components/card/card'
import Button from 'components/button'
export default {
  components: {
    Card,
    Button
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
    }
  },
  computed: {
    redirectToWhatsapp () {
      const text = this.dataReminder.whatsappTemplate
      const phoneNumber = this.dataReminder.customerPhone
      return `https://web.whatsapp.com/send?phone=${phoneNumber}&text=${encodeURIComponent(text)}`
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
    onClickCopyTemplate (template) {
      const newTemplate = template + '\n\nHi Sekawan!\nAktivitas pengiriman reminder pembayaran cycle berlangganan berikutnya untuk layanan yang kamu subscribe kedepannya akan kami kirimkan melalui email. Whatsapp saat ini sedang problem dan hingga kini tidak bisa digunakan.\n\nSegala proses kontak dengan pengguna, follow up pesanan, konfirmasi pembayaran dan pengaduan layanan dari pengguna. Untuk sementara akan dipindah seluruhnya ke Live Chat yang ada di web Seakun.id dan Akun Telegram kami di nomor +6282181112571'

      this.clickCopyHandler(newTemplate)
    }
  }
}
</script>

<style scoped>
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
</style>
