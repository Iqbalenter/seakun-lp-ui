<template>
  <div v-if="credentials && credentials.length > 0" class="mb-3">
    <p class="subtitle">
      Account Credentials
    </p>
    <!-- Credentials -->
    <section>
      <div v-for="(cred, id) in credentials" :key="id">
        <div v-if="cred.data" class="d-flex align-items-center">
          <p class="truncate__text">
            {{ cred.label }}
          </p>
          <font-awesome-icon :icon="['fa', 'clone']" class="nav-icon mx-2  text-primary cursor--pointer" @click="copy(cred.data)" />
        </div>
      </div>
    </section>
  </div>
</template>

<script>
export default {
  props: {
    providerSlug: {
      type: String,
      default: ''
    },
    password: {
      type: String,
      default: ''
    },
    groupData: {
      type: Object,
      default: () => {}
    }
  },
  computed: {
    accountCredentials () {
      const slug = this.replaceSlug(this.providerSlug)
      return this.groupData[slug]
    },
    credentials () {
      const slug = this.replaceSlug(this.providerSlug)
      if (slug === 'spotify') {
        return [
          {
            label: 'Invitation Link',
            data: this.accountCredentials.invitationLink || null
          },
          {
            label: 'Search Address',
            data: this.accountCredentials.searchAddress || null
          },
          {
            label: 'Full Address',
            data: this.accountCredentials.fullAddress || null
          }
        ]
      }
      if (slug === 'tiktokMusic') {
        return [
          {
            label: 'Invitation Link',
            data: this.accountCredentials.invitationLink || null
          },
          {
            label: 'Address',
            data: this.accountCredentials.address || null
          }
        ]
      }
      if (slug === 'zoom') {
        return [
          {
            label: 'Link Zoom',
            data: this.accountCredentials.linkZoom
          }
        ]
      }
      if (slug === 'duolingo') {
        return [
          {
            label: 'Link Duolingo',
            data: this.accountCredentials.linkDuolingo
          }
        ]
      }
      return null
    }
  },
  methods: {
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
    copy (value) {
      if (navigator.clipboard && value) {
        navigator.clipboard.writeText(value).then(
          () => {
            this.$notifier.showMessage({ content: 'Copied to clipboard', color: 'bg-success', title: 'Success' })
          }
        )
      }
    }
  }
}
</script>
<style scoped>
*{
  padding: 0;
  margin: 0;
  font-size: 13px;
}
.subtitle{
  font-weight: bold;
  color: #C1C1C1;
  font-size: 13px;
  margin-bottom: 2px;
}
.cursor--pointer{
  cursor: pointer;
}
.truncate__text{
  max-width: 200px;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}
</style>
