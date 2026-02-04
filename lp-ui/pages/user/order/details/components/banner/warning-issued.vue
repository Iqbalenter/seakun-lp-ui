<template>
  <div
    class="p-3 bg-[#FFEFEF] border border-[#FFEFEF] rounded-lg text-xs lg:text-sm text-[#FA5757]"
  >
    <div class="flex items-center gap-3">
      <img
        src="/images/order-details/warning-red.svg"
        alt="warning"
        class="w-5 h-5"
      />
      <p>
        Silakan melakukan pembayaran. Apabila tidak melakukan pembayaran, kamu
        akan di keluarkan dari grup berlangganan {{ name }}.
      </p>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    name: {
      typeof: String,
      default: '',
    },
  },
};
</script>

<style scoped></style>
