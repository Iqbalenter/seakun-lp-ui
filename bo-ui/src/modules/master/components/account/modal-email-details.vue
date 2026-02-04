<template>
  <div
    v-if="isShow"
  >
    <Modal
      :is-show="isShow"
      title="Email Details"
      @onClose="$emit('onClose')"
    >
      <div v-if="emailDetails && !isLoading" class="section__space__y">
        <div class="email-detail-container">
          <div class="font-medium">
            <section>
              <div class="d-flex align-items-center">
                <p>Email</p>
              </div>
            </section>
            <section>
              <div class="d-flex align-items-center">
                <p>Password</p>
              </div>
            </section>
            <section>
              <div class="d-flex align-items-center">
                <p>Recovery Email</p>
              </div>
            </section>
            <section>
              <div class="d-flex align-items-center">
                <p>Recovery Phone</p>
              </div>
            </section>
            <section>
              <div class="d-flex align-items-center">
                <p>Phone Holder</p>
              </div>
            </section>
          </div>
          <div>
            <section>
              <div class="d-flex align-items-center">
                <p>{{ emailDetails.email }}</p>
              </div>
            </section>

            <section>
              <div class="d-flex align-items-center">
                <p>{{ emailDetails.password ? emailDetails.password : '__' }}</p>
              </div>
            </section>

            <section>
              <div class="d-flex align-items-center">
                <p>{{ emailDetails.recoveryEmail ? emailDetails.recoveryEmail : '__' }}</p>
              </div>
            </section>

            <section>
              <div class="d-flex align-items-center">
                <p>{{ emailDetails.recoveryPhone ? emailDetails.recoveryPhone : '__' }}</p>
              </div>
            </section>

            <section>
              <div class="d-flex align-items-center">
                <p>{{ emailDetails.phoneHolder ? emailDetails.phoneHolder : '__' }}</p>
              </div>
            </section>
          </div>
        </div>
        <Button class="mt-3 px-2" :disabled="isLoading" @click="copyEmailDetails">
          Copy
        </Button>
      </div>
      <div v-else>
        <section>
          <p class="shimmer mt-1" />
        </section>

        <section>
          <p class="shimmer mt-1" />
        </section>

        <section>
          <p class="shimmer mt-1" />
        </section>

        <section>
          <p class="shimmer mt-1" />
        </section>

        <section>
          <p class="shimmer mt-1" />
        </section>
      </div>
    </Modal>
  </div>
</template>

<script>
import { Modal } from 'components/modal'
import MasterService from 'master/services'
import Button from 'components/button'

export default {
  components: {
    Modal,
    Button
  },
  props: {
    emailUid: {
      type: String,
      default: ''
    },
    isShow: {
      type: Boolean,
      default: false
    }
  },
  data () {
    return {
      MasterService,
      isLoading: true,
      emailDetails: null
    }
  },
  watch: {
    isShow (val) {
      if (val && this.emailUid) {
        this.fetchEmailByUid()
      }
    }
  },
  mounted () {
    this.MasterService = new MasterService(this)
  },
  methods: {
    async fetchEmailByUid () {
      try {
        this.isLoading = true
        const { emailUid, MasterService } = this
        const getRes = await MasterService.getEmailById(emailUid)
        const { data } = getRes.data
        if (data) {
          this.emailDetails = data
        }
      } catch (error) {
        this.$notifier.showMessage({ content: 'Error occured, Please try again later', color: 'bg-danger', title: 'Error' })
        console.error({ error })
      } finally {
        this.isLoading = false
      }
    },
    copyEmailDetails () {
      const details = [
        { label: 'Email', value: this.emailDetails.email },
        { label: 'Password', value: this.emailDetails.password },
        { label: 'Recovery Email', value: this.emailDetails.recoveryEmail },
        { label: 'Recovery Phone', value: this.emailDetails.recoveryPhone },
        { label: 'Phone Holder', value: this.emailDetails.phoneHolder }
      ]

      const text = details
        .filter(item => item.value && item.value !== '__' && item.value !== '-')
        .map(item => `${item.value}`)
        .join('\n')

      navigator.clipboard.writeText(text).then(() => {
        this.$notifier.showMessage({ content: 'Email details copied', color: 'bg-success', title: 'Success' })
      })
    }

  }
}
</script>
<style scoped>
*{
    margin: 0;
    padding: 0;
}
p, ul , li{
    font-size: 16px;

    color: #2d2d2d;
}
.email-detail-container {
  display: grid;
  grid-template-columns: 1fr 2fr;
  gap: 12px;
}
.font-medium {
  font-weight: 600;
}
.title{
    color: rgb(113 113 122);
    font-weight: 500;
}
.section__space__y > * + *{
    margin-top: 12px;
  }
</style>
