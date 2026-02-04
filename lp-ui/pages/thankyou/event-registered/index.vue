<template>
  <div>
    <div class="event-registered">
      <div class="container pt-2">
        <div
          class="tn:rounded-3xl lg:rounded-2xl shadow-xl bg-white tn:py-8 tn:px-4 lg:py-8 lg:px-32 -mb-10"
        >
          <div class="md:px-12 lg:px-16 xl:px-20 py-4">
            <img
              class="w-full"
              src="/images/thank-you.png"
              alt="event registration success"
            />
          </div>
          <div class="md:px-12 lg:px-20 xl:px-24">
            <h3 class="text-2xl font-bold text-center mb-3">Thank You!</h3>
            <p class="text-center">
              Pendaftaran kamu telah berhasil kami simpan. Link meeting room
              bisa stay tune di email kamu, see you online!
              <br />
              <br />
              Sampai bertemu, teman!
            </p>
            <p class="text-center mt-10" style="color: #666666">
              Jika ada kendala segera hubungi ke Whatsapp

              <a
                class="text-green-seakun-dark"
                :href="whatsappLink"
                target="_blank"
                >{{ contact.phoneNumber }}</a
              >
            </p>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { contact } from '~/constants/contact';
import { formatToWhatsApp } from '~/helpers/utils';

export default {
  layout: 'new',
  data() {
    return {
      contact,
    };
  },
  computed: {
    whatsappLink() {
      const { phoneNumber } = this.contact;
      if (phoneNumber) {
        const formatNumber = this.formatToWhatsApp(phoneNumber);
        return `https://api.whatsapp.com/send?phone=${formatNumber}`;
      }
    },
  },
  methods: {
    formatToWhatsApp,
  },
};
</script>

<style scoped></style>
