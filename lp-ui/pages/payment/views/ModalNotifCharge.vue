<template>
  <div
    v-if="show"
    class="fixed inset-0 flex items-center justify-center z-50 font-config"
  >
    <div
      class="absolute inset-0 bg-black bg-opacity-40"
      @click="$emit('close')"
    ></div>

    <div
      class="relative z-10 container flex justify-center items-center pointer-events-none"
    >
      <div
        class="bg-white rounded-[6px] w-full max-w-[628px] relative pointer-events-auto"
      >
        <CloseIcon
          class="w-[20px] h-[20px] cursor-pointer absolute top-[12px] right-[14px]"
          @click="$emit('close')"
        />

        <img
          src="/images/payment/illustration/notif-charge.webp"
          alt="notif-charge"
          class="w-full h-auto rounded-t-[6px]"
        />

        <div
          class="px-4 md:px-6 pb-4 md:pb-6 lg:pb-[30px] max-h-[60vh] lg:max-h-[90vh] overflow-y-scroll hide-scrollbar"
        >
          <h3 class="font-bold text-sm lg:text-base mt-5 text-center">
            Apa itu Biaya Notifikasi via WhatsApp?
          </h3>

          <section class="mt-1 space-y-3 text-sm lg:text-base">
            <p>
              <span>Biaya Notifikasi via WhatsApp</span> adalah
              <span>biaya tambahan</span> yang dibebankan sebagian ke pengguna
              karena melakukan proses pembayaran dari notifikasi yang diterima
              pengguna di WhatsApp.
            </p>
            <p>
              Perlu diketahui bahwa,
              <span
                >Platform WhatsApp untuk saat ini sudah menaikkan tarif yang
                cukup signifikan</span
              >
              untuk penggunaan platformnya.
            </p>
            <p>
              Untuk menjaga agar sistem
              <span>Seakun tetap running dengan baik dan efisien,</span>
              Seakun membebankan
              <span
                >Biaya Notifikasi via WhatsApp ini, hanya untuk pengguna yang
                mendapatkan notifkasi / reminder pembayaran via WhatsApp.</span
              >
            </p>
            <p>
              Tapi jangan khawatir,
              <span>jika kamu tidak ingin dibebankan biaya ini,</span> kamu bisa
              <span>melakukan pembayaran rutin via Aplikasi Seakun.</span>
            </p>
          </section>

          <div
            class="flex items-start gap-[10px] bg-[#D2EEFF] rounded-[6px] p-3 mt-4 lg:mt-6"
          >
            <img
              src="/images/email/info-rounded.png"
              alt="info-rounded"
              class="w-[18px] h-[18px]"
            />
            <p
              class="text-sm lg:text-base lg:leading-6 leading-[22px] tracking-[0%] font-semibold"
            >
              Setelah kamu melakukan pembayaran via Aplikasi, kamu tidak akan
              mendapatkan notifikasi pembayaran dari WhatsApp lagi.
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import CloseIcon from '~/assets/images/icon/close-bold.svg?inline';

export default {
  components: { CloseIcon },
  props: {
    show: {
      type: Boolean,
      required: true,
    },
  },
};
</script>

<style scoped>
section p {
  letter-spacing: 0%;
  line-height: 23px;
}
section p span {
  font-weight: 500;
}
</style>
