<template>
  <BaseModal
    :is-show="isShow"
    title="Oops! Kamu belum beruntung"
    @onClose="$emit('onClose')"
  >
    <p>
      Cek kode undian yang berhasil dikumpulkan
      <Nuxt-link to="/Anniv5eakun#unique-code" class="underline text-blue-700"
        >di sini</Nuxt-link
      >.
    </p>
    <img
      src="/images/campaign/modal/mission-completed/not-lucky.webp"
      alt="mission-completed"
      class="mx-auto mt-5 w-[150px] md:w-[180px] lg:w-[250px]"
    />
  </BaseModal>
</template>

<script>
import BaseModal from './BaseModal.vue';
export default {
  components: {
    BaseModal,
  },
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
