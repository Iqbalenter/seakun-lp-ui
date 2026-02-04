<template>
  <ModalBase
    :is-show="isShow"
    @onClose="$emit('onClose')"
    :isShowCloseIcon="false"
  >
    <ValidationObserver v-slot="{ invalid, handleSubmit }">
      <form
        @submit.prevent="handleSubmit(onSubmit)"
        class="bg-white py-5 md:py-6 px-3 md:px-5 rounded-xl w-[320px] md:w-[494px] font-proxima max-h-[90vh] overflow-scroll hide-scrollbar"
      >
        <header class="tracking-[0%] leading-[100%] text-center">
          <p class="text-base md:text-[20px] font-semibold">Konfirmasi Data</p>
          <p class="text-sm md:text-base text-[#536471] mt-2">
            Silakan lengkapi data berikut sebelum melanjutkan.
          </p>
        </header>
        <div class="mt-3">
          <section
            v-for="(item, index) in profile"
            :key="index"
            class="flex items-center justify-between text-sm md:text-base"
          >
            <p class="text__info">{{ item.key }}</p>
            <p class="text__info">{{ item.value }}</p>
          </section>
          <section
            class="flex items-center justify-between text-sm md:text-base"
          >
            <p class="text__info">Whatsapp</p>
            <div v-if="!isEditingPhoneNumber" class="flex items-center gap-2">
              <p>{{ formatIndonesianNumber(phoneNumber) }}</p>
              <IconEdit @click="isEditingPhoneNumber = !isEditingPhoneNumber" />
            </div>
            <div
              v-else
              class="flex items-center gap-2 text-sm md:text-base font-medium"
            >
              <div class="flex items-center gap-2 border-b border-[#536471]">
                <p class="text-[#A0A3BD] text__info">62</p>
                <input
                  ref="autoInput"
                  v-model="phoneNumber"
                  @input="normalizeNumber"
                  type="number"
                  class="focus:ring-0 outline-none text__info text-[#536471] w-[85px] md:w-[100px]"
                />
              </div>
              <div class="flex gap-1 items-center">
                <img
                  src="/images/rekafin/icons/confirm.svg"
                  alt="confirm"
                  class="w-[13px] h-[13px] md:w-4 md:h-4 cursor-pointer"
                  @click="confirmEditPhoneNumber"
                />
                <div class="w-[2px] h-3 md:h-[15px] bg-[#A0A3BD66]" />
                <img
                  src="/images/rekafin/icons/cancel.svg"
                  alt="cancel"
                  class="w-[13px] h-[13px] md:w-4 md:h-4 cursor-pointer"
                  @click="cancelEditPhoneNumber"
                />
              </div>
            </div>
          </section>
        </div>
        <div
          class="mt-4 flex items-start gap-2 border bg-[#00B2DA1A] border-[#00B2DA24] rounded-[6px] p-3"
        >
          <div class="mt-0.5">
            <IconInfo />
          </div>
          <p
            class="text-[13px] md:text-sm text-[#00B2DA] tracking-[0%] leading-[18px] font-semibold"
          >
            Nomor Whatsapp yang didaftarkan, akan menjadi nomor Whatsapp yang
            digunakan untuk menggunakan tools Rekafin. Pastikan nomor Whatsapp
            kamu sudah benar agar tidak ada kendala menggunakan Rekafin.
          </p>
        </div>
        <div
          class="mt-3 px-3 py-4 bg-[#EDEEFD66] border border-[#A0A3BD33] rounded-lg"
        >
          <p
            class="leading-5 text-sm md:text-base tracking-normal align-middle"
          >
            {{ passwordDescription }}
          </p>

          <Toggle
            v-model="showPasswordField"
            label="Buat password baru"
            class="mt-2"
          />
          <transition
            @before-enter="beforeEnter"
            @enter="enter"
            @before-leave="beforeLeave"
            @leave="leave"
          >
            <div v-if="showPasswordField" class="mt-3 space-y-3">
              <Field
                v-model="password"
                rules="required|min:8"
                name="password"
                placeholder="Masukan password kamu di sini"
                :icon="iconPassword"
                :type="isShowPassword ? 'text' : 'password'"
                @onClickIcon="isShowPassword = !isShowPassword"
              />
              <Field
                v-model="confirmPasword"
                :rules="{
                  required: true,
                  min: 8,
                  confirmed: { target: password, targetName: 'password' },
                }"
                name="confirmPassword"
                data-vv-as="Konfirmasi password"
                placeholder="Konfirmasi password"
                :icon="iconConfirmPasword"
                :type="isShowConfirmPasword ? 'text' : 'password'"
                @onClickIcon="isShowConfirmPasword = !isShowConfirmPasword"
              />
            </div>
          </transition>
        </div>

        <Button
          :isLoading="isLoading"
          label="Lanjutkan"
          :disabled="invalid || isEditingPhoneNumber"
          add-class="w-full  mt-4  md:mt-5 text-xs md:text-sm lg:text-base text-white bg-primary py-[10px] text-center font-bold border border-primary"
          type="submit"
        />
        <Button
          label="Kembali"
          add-class="w-full  mt-4  md:mt-5 text-xs md:text-sm lg:text-base text-primary bg-white py-[10px] text-center font-bold border border-primary"
          @click="$emit('onClose')"
        />
      </form>
    </ValidationObserver>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
import Button from '~/components/atoms/Button';
import Field from '~/components/atoms/Field.vue';
import IconInfo from '~/components/icons/InfoRounded.vue';
import Toggle from '~/components/atoms/Toggle.vue';
import IconEdit from '~/components/icons/Edit.vue';
import { formatIndonesianNumber } from '~/helpers/word-transformation';
export default {
  components: {
    ModalBase,
    Button,
    Field,
    IconInfo,
    Toggle,
    IconEdit,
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
  data() {
    return {
      password: '',
      confirmPasword: '',
      phoneNumber: '',
      defaultPhoneNumber: '',
      isShowPassword: false,
      isShowConfirmPasword: false,
      showPasswordField: false,
      isEditingPhoneNumber: false,
      inputTimeout: null,
    };
  },
  computed: {
    iconPassword() {
      return this.isShowPassword
        ? '/images/icons/atoms/eye-close-up.svg'
        : '/images/icons/atoms/eye-slash.svg';
    },
    iconConfirmPasword() {
      return this.isShowConfirmPasword
        ? '/images/icons/atoms/eye-close-up.svg'
        : '/images/icons/atoms/eye-slash.svg';
    },
    userData() {
      try {
        const data = localStorage.getItem('user_data');
        return data ? JSON.parse(data) : null;
      } catch (e) {
        return null;
      }
    },
    passwordDescription() {
      if (!this.showPasswordField) {
        return 'Password yang kamu gunakan di Seakun, akan didaftarkan untuk kebutuhan login Dashboard Rekafin.';
      }
      return 'Password baru yang kamu input akan digunakan untuk login di Dashboard Rekafin.';
    },
    profile() {
      const { userData } = this;
      if (userData) {
        return [
          {
            key: 'Nama Lengkap',
            value: userData.name,
          },
          {
            key: 'Email',
            value: userData.email,
          },
        ];
      }
      return [];
    },
  },
  watch: {
    showPasswordField() {
      this.password = '';
    },
    isEditingPhoneNumber(val) {
      if (val) {
        this.phoneNumber = this.removePhonePrefix(this.phoneNumber);
      }
    },
  },
  mounted() {
    if (this.userData) {
      this.phoneNumber = this.userData.phoneNumber;
      this.defaultPhoneNumber = this.userData.phoneNumber;
    }
  },
  methods: {
    formatIndonesianNumber,
    onSubmit() {
      const formatNumber = this.formatIndonesianNumber(this.phoneNumber);
      if (!formatNumber || formatNumber === '62') {
        this.$alert.show({
          status: 'error',
          message: 'Nomor WhatsApp wajib diisi.',
        });
        return;
      }
      if (formatNumber?.length < 9) {
        this.$alert.show({
          status: 'error',
          message: 'Nomor WhatsApp minimal 10 digit (termasuk awalan 62).',
        });
        return;
      }
      let payload = {
        rekafinPhoneNumber: formatNumber,
      };

      if (this.password) {
        payload.rekafinPassword = this.password;
        payload.confirmPasword = this.confirmPasword;
      }

      this.$emit('onSubmit', { rekafin: payload });
    },
    confirmEditPhoneNumber() {
      this.isEditingPhoneNumber = false;
      this.defaultPhoneNumber = this.phoneNumber;
    },
    cancelEditPhoneNumber() {
      this.isEditingPhoneNumber = false;
      this.phoneNumber = this.defaultPhoneNumber;
    },
    normalizeNumber() {
      let cleaned = this.phoneNumber
        ? this.phoneNumber.toString().replace(/\D/g, '')
        : '';

      if (cleaned.startsWith('62')) {
        cleaned = cleaned.slice(2);
      } else if (cleaned.startsWith('0')) {
        cleaned = cleaned.slice(1);
      }

      if (cleaned.length > 13) {
        cleaned = cleaned.slice(0, 13);
      }

      if (cleaned !== this.phoneNumber.toString()) {
        this.phoneNumber = Number(cleaned);
      }
    },
    removePhonePrefix() {
      let cleaned = this.phoneNumber.toString().replace(/\D/g, '');

      if (cleaned.startsWith('62')) {
        cleaned = cleaned.slice(2);
      } else if (cleaned.startsWith('0')) {
        cleaned = cleaned.slice(1);
      }

      return cleaned;
    },

    // animation func
    beforeEnter(el) {
      el.style.maxHeight = '0';
      el.style.opacity = '0';
    },
    enter(el, done) {
      el.style.transition = 'all 0.3s ease';
      requestAnimationFrame(() => {
        el.style.maxHeight = el.scrollHeight + 'px';
        el.style.opacity = '1';
      });
      setTimeout(done, 300);
    },
    beforeLeave(el) {
      el.style.maxHeight = el.scrollHeight + 'px';
      el.style.opacity = '1';
    },
    leave(el, done) {
      el.style.transition = 'all 0.2s ease';
      requestAnimationFrame(() => {
        el.style.maxHeight = '0';
        el.style.opacity = '0';
      });
      setTimeout(done, 200);
    },
    // animation func
  },
};
</script>
<style scoped>
.text__info {
  line-height: 165%;
  letter-spacing: 0%;
}
input[type='number']::-webkit-inner-spin-button,
input[type='number']::-webkit-outer-spin-button {
  -webkit-appearance: none;
  margin: 0;
}

/* Firefox */
input[type='number'] {
  -moz-appearance: textfield;
}
</style>
