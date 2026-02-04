<template>
  <BaseModal
    :is-show="isShow"
    title="Tertawa… tapi tidak sembarangan."
    @onClose="$emit('onClose')"
  >
    <div class="max-w-[540px] mx-auto">
      <p>Petunjuk viral berhasil kamu temukan</p>
      <img
        src="/images/campaign/modal/mission-completed/radio.webp"
        alt="radio"
        class="w-[180px] lg:w-[160px] my-5 mx-auto"
      />
      <div class="mt-3">
        <Button
          :isLoading="isLoading"
          label="Klaim Hadiah"
          @click="$emit('onClickClaim')"
        />
      </div>
    </div>
  </BaseModal>
</template>

<script>
import BaseModal from './BaseModal.vue';
import Button from '../base/Button.vue';

export default {
  components: {
    BaseModal,
    Button,
  },
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
  },
};
</script>
