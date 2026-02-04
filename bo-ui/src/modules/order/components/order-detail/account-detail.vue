<template>
  <div>
    <div v-if="dataAccount.email" class="mb-2">
      <div v-if="dataAccount.netflix">
        <p class="text-bold">
          Netfilx
        </p>
        <p>Email : {{ dataAccount.email.email }}</p>
        <p>Password : <span v-html=" dataAccount.email.password" /></p>
      </div>
      <div v-else-if="dataAccount.spotify">
        <p class="text-bold">
          Spotify
        </p>
        <p>Email : {{ dataAccount.email.email }}</p>
      </div>
      <div v-else>
        <h3>data</h3>
        <p>Email : {{ dataAccount.email.email }}</p>
        <p>Password : <span v-html=" dataAccount.password" /></p>
      </div>
    </div>
    <div v-else>
      <div v-if="dataAccount.netflix">
        <p class="text-bold">
          Netfilx
        </p>
        <p>Email : -</p>
        <p>Password : -</p>
      </div>
      <div v-if="dataAccount.spotify">
        <p class="text-bold">
          Spotify
        </p>
        <p>Email : -</p>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'OrderAccountDetail',
  props: {
    dataAccount: {
      type: Object,
      default: () => ({})
    }
  },
  watch: {
    dataAccount (val) {
      console.log(val)
    }
  },
  created () {
    console.log(this.dataAccount)
  }
}
</script>

<style>

</style>
