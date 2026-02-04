<template>
  <div
    class="p-3 lg:p-4 bg-[#F6FFFD] rounded-lg border border-[#E0F8F2] text-xs md:text-sm"
  >
    <p class="text-[#66738F]">Credential Akun</p>
    <template
      v-if="providerSlug === 'capcut' && order.profileDevice === 'desktop'"
    >
      <p class="text-xs lg:text-sm mt-2">
        Khusus untuk User Desktop, kebutuhan saat login bisa mengisi form
        berikut:
        <a
          href="https://bit.ly/JanjianLogin"
          target="_blank"
          rel="noopener noreferrer"
          class="text-blue-500 underline"
          >https://bit.ly/JanjianLogin,
        </a>
        admin kami akan membantu proses login.
      </p>
    </template>
    <template v-else-if="providerSlug === 'capcut' && !order.profileDevice">
      <p class="text-xs lg:text-sm mt-2">
        Saat ini, data perangkat Anda belum tersedia. Untuk informasi
        kredensial, silakan menghubungi admin.
      </p>
    </template>
    <template v-else>
      <div class="mt-6 text-[#474747] space-y-3">
        <div class="flex items-center gap-1">
          <img
            src="/images/order-details/information/email.svg"
            alt="email"
            class="w-[18px] h-[18px]"
          />
          <p>Email : {{ information.email }}</p>
          <CopyButton :value="information.email" />
        </div>
        <div class="flex items-center gap-1" v-if="information.password">
          <img
            src="/images/order-details/information/password.svg"
            alt="email"
            class="w-[18px] h-[18px]"
          />
          <p>
            Password :
            <span v-if="isShowPassword">{{ information.password }}</span>
            <span
              v-else
              class="tracking-[1px]"
              v-html="maskPassword(information.password)"
            >
            </span>
          </p>
          <img
            :src="[
              isShowPassword
                ? '/images/order-details/icons/eye-slash.svg'
                : '/images/order-details/icons/eye-slash-hide.svg',
            ]"
            alt="password"
            class="w-4 h-4 cursor-pointer"
            @click="isShowPassword = !isShowPassword"
          />
        </div>
      </div>
    </template>
  </div>
</template>

<script>
import CopyButton from '~/components/atoms/CopyButton.vue';
export default {
  components: {
    CopyButton,
  },
  props: {
    information: {
      typeof: Object,
      default: () => {},
    },
    order: {
      typeof: Object,
      default: () => {},
    },
    providerSlug: {
      typeof: String,
      default: '',
    },
  },
  data() {
    return {
      isShowPassword: false,
    };
  },
  methods: {
    maskPassword(word) {
      const masked = '&#8226;'.repeat(word.length);
      return `<span>${masked}</span>`;
    },
  },
};
</script>

<style scoped></style>
