<template>
  <div v-if="accountCredentials ||hasProviderCredentials || profileName || profileEmail || profilePhone" class="mb-3">
    <!-- Profile -->
    <div v-if="profileName || profileEmail || profilePhone || profilePassword">
      <span class="subtitle">ACCOUNT CREDENTIALS</span> <span @click="copyCredentials"> <IconCopy /></span>
      <p v-if="profileName" role="button" @click="clickCopyHandler(profileName)">
        Name : {{ profileName }}
      </p>
      <p v-if="profileEmail" role="button" @click="clickCopyHandler(profileEmail)">
        Email : {{ profileEmail }}
      </p>
      <p v-if="profilePhone" role="button" @click="clickCopyHandler(profilePhone)">
        Phone : {{ profilePhone }}
      </p>
      <p v-if="profilePassword" role="button" @click="clickCopyHandler(profilePassword)">
        Pass : {{ profilePassword }}
      </p>
    </div>
    <div v-if="providerSlug === 'capcut'">
      <span class="subtitle">DEVICE TYPE</span> <span @click="copyCredentials">
        <p class="capitalize">  {{ profileDevice ? profileDevice : 'None' }} </p>
      </span>
    </div>
  </div>
</template>

<script>
import IconCopy from 'components/icon/copy.vue'
export default {
  components: {
    IconCopy
  },
  props: {
    providerSlug: {
      type: String,
      default: ''
    },
    account: {
      type: Object,
      default: () => {}
    },
    orderData: {
      type: Object,
      default: () => {}
    },
    profileEmail: {
      type: String,
      default: ''
    },
    profilePhone: {
      type: String,
      default: ''
    },
    profileDevice: {
      type: String,
      default: ''
    }
  },
  computed: {
    accountCredentials () {
      const slug = this.replaceSlug(this.providerSlug)
      return this.account[slug]
    },
    hasProviderCredentials () {
      const providersWithCredentials = ['capcut']
      return providersWithCredentials.includes(this.providerSlug)
    },
    profileName () {
      return this.orderData.profileName
    },
    profilePassword () {
      return this.orderData.profilePassword
    }
  },
  methods: {
    clickCopyHandler (value) {
      this.$emit('clickCopyHandler', value)
    },
    replaceSlug (slug) {
      if (slug === 'amazon-prime') {
        return 'primeVideo'
      }
      if (slug === 'hbo-go') {
        return 'hbo'
      }
      if (slug === 'tiktok-music') {
        return 'tiktokMusic'
      }
      return slug
    },
    copyCredentials () {
      const items = [
        this.profileName ? `Profile Name: ${this.profileName}` : null,
        this.profilePassword ? `Pin Profile: ${this.profilePassword}` : null,
        this.profileEmail ? `Email: ${this.profileEmail}` : null,
        this.profilePhone ? `Phone: ${this.profilePhone}` : null
      ].filter(Boolean)

      const textToCopy = items.join('\n')

      if (textToCopy) {
        navigator.clipboard.writeText(textToCopy).then(() => {
          this.$notifier.showMessage({ content: 'Account credentials copied to clipboard', color: 'bg-success', title: 'Success' })
        })
      }
    }

  }
}
</script>
<style scoped>
*{
    padding: 0;
    margin: 0;
    font-size: 14px;
}

.subtitle {
    font-weight: bold;
    font-size: 12px;
    letter-spacing: 0.15em;
    color: #A0A3BD;
    margin-bottom: 18px;
}

.truncate__text{
    width: 200px;
    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .cursor--pointer{
    cursor: pointer;
  }
  .capitalize{
    text-transform: capitalize;
  }
</style>
