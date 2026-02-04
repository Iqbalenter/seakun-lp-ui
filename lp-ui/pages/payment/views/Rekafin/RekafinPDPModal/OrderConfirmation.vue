<template>
  <div class="text-xs md:text-sm lg:text-base content-wrapper hide-scrollbar">
    <p class="text-[#536471]">Paket yang dipilih:</p>
    <div class="flex justify-between items-center mt-[5px] lg:mt-1">
      <p class="font-medium">{{ variant.name }}</p>
      <div v-html="variantPrice" />
    </div>
    <hr class="border-[#08A08126] mt-4 lg:mt-[23px]" />
    <div class="mt-3 lg:mt-[23px]">
      <p class="text-[#536471]">
        Silakan lengkapi data berikut sebelum melanjutkan.
      </p>
      <section class="flex justify-between items-center mt-2 lg:mt-1">
        <p>Nama Lengkap</p>
        <p class="font-semibold text-[#536471]">{{ form.name }}</p>
      </section>
      <section class="flex justify-between items-center mt-1">
        <p>Email</p>
        <p class="font-semibold text-[#536471]">{{ form.email }}</p>
      </section>
      <section class="flex items-center justify-between mt-1">
        <p class="">Whatsapp</p>
        <div v-if="!isEditingPhoneNumber" class="flex items-center gap-2">
          <p>{{ formatIndonesianNumber(form.phoneNumber) }}</p>
          <IconEdit @click="onClickEdit" />
        </div>
        <div v-else class="flex items-center gap-2 md:text-base font-medium">
          <div class="flex items-center gap-2 border-b border-[#536471]">
            <p class="text-[#A0A3BD]">62</p>
            <input
              ref="autoInput"
              v-model="form.phoneNumber"
              @input="normalizeNumber"
              @focus="normalizeNumber"
              type="number"
              class="focus:ring-0 outline-none text-[#536471] w-[85px] md:w-[100px]"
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
      <section
        class="mt-3 md:mt-4 lg:mt-5 flex items-start gap-2 border bg-[#00B2DA1A] border-[#00B2DA24] rounded-[6px] p-2 lg:p-3 xl:p-4"
      >
        <div class="mt-0.5">
          <IconInfo class="lg:hidden" />
          <IconInfoRounded class="hidden lg:block" />
        </div>
        <p
          class="text-xs md:text-sm lg:text-base text-[#00B2DA] tracking-[0%] leading-[18px] lg:leading-[22px] font-medium"
        >
          Nomor Whatsapp yang didaftarkan, akan menjadi nomor Whatsapp yang
          digunakan untuk menggunakan tools Rekafin. Pastikan nomor Whatsapp
          kamu sudah benar agar tidak ada kendala menggunakan Rekafin.
        </p>
      </section>
      <section
        class="mt-3 md:mt-4 lg:mt-6 p-2 md:p-3 lg:p-4 bg-[#EDEEFD66] border border-[#A0A3BD33] rounded-lg"
      >
        <p class="leading-normal tracking-normal align-middle">
          {{ passwordDescription }}
        </p>

        <Toggle
          v-model="showPasswordField"
          label="Buat password baru"
          class="mt-2"
          labelClass="!text-xs md:!text-sm lg:!text-base"
        />
        <transition
          @before-enter="beforeEnter"
          @enter="enter"
          @before-leave="beforeLeave"
          @leave="leave"
        >
          <ValidationObserver v-slot="obs">
            <div v-show="false">{{ syncInvalid(obs) }}</div>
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
          </ValidationObserver>
        </transition>
      </section>
    </div>
  </div>
</template>

<script>
import { toRupiah } from '~/helpers/utils';
import { formatIndonesianNumber } from '~/helpers/word-transformation';
import IconEdit from '~/components/icons/Edit.vue';
import IconInfo from '~/components/icons/Info.vue';
import IconInfoRounded from '~/components/icons/InfoRounded.vue';
import Toggle from '~/components/atoms/Toggle.vue';
import Field from '~/components/atoms/Field.vue';

export default {
  components: {
    IconEdit,
    IconInfo,
    Toggle,
    Field,
    IconInfoRounded,
  },
  props: {
    packageDetail: {
      type: Object,
      default: () => {},
    },
    variant: {
      type: Object,
      default: () => {},
    },
    customerInfo: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      form: {
        name: '',
        phoneNumber: '',
        email: '',
      },
      defaultPhoneNumber: '',
      isEditingPhoneNumber: false,
      showPasswordField: false,
      confirmPasword: '',
      password: '',
      isShowPassword: false,
      isShowConfirmPasword: false,
    };
  },
  watch: {
    customerInfo: {
      handler(val) {
        if (val) {
          const { name, phone, email } = val;
          this.form.name = name;
          this.form.phoneNumber = this.formatIndonesianNumber(phone);
          this.defaultPhoneNumber = this.formatIndonesianNumber(phone);
          this.form.email = email;
        }
      },
      immediate: true,
    },
  },
  computed: {
    variantPrice() {
      const price = this.variant?.price;
      const duration = this.variant?.duration;
      if (price) {
        const durationText = duration === 1 ? '/bulan' : `/${duration}bulan`;
        return `<p class="font-bold text-primary">${this.toRupiah(
          price
        )}<span class="text-[#66738F] font-normal">${durationText}</span></p>`;
      }
      return 0;
    },
    passwordDescription() {
      if (!this.showPasswordField) {
        return 'Password yang kamu gunakan di Seakun, akan didaftarkan untuk kebutuhan login Dashboard Rekafin.';
      }
      return 'Password baru yang kamu input akan digunakan untuk login di Dashboard Rekafin.';
    },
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
  },
  methods: {
    toRupiah,
    formatIndonesianNumber,
    normalizeNumber() {
      let cleaned = this.form.phoneNumber
        ? this.form.phoneNumber.toString().replace(/\D/g, '')
        : '';

      if (cleaned.startsWith('62')) {
        cleaned = cleaned.slice(2);
      } else if (cleaned.startsWith('0')) {
        cleaned = cleaned.slice(1);
      }

      if (cleaned.length > 13) {
        cleaned = cleaned.slice(0, 13);
      }

      if (cleaned !== this.form.phoneNumber.toString()) {
        this.form.phoneNumber = Number(cleaned);
      }
    },
    confirmEditPhoneNumber() {
      this.isEditingPhoneNumber = false;
      this.defaultPhoneNumber = this.phoneNumber;
    },
    cancelEditPhoneNumber() {
      this.isEditingPhoneNumber = false;
      this.phoneNumber = this.defaultPhoneNumber;
    },
    onClickEdit() {
      this.isEditingPhoneNumber = !this.isEditingPhoneNumber;
      if (this.isEditingPhoneNumber) {
        setTimeout(() => {
          this.$refs.autoInput?.focus();
        }, 100);
      }
    },
    getFormValue() {
      return {
        ...this.form,
        password: this.password,
        newPassword: this.showPasswordField,
      };
    },
    // animation func
    beforeEnter(el) {
      el.style.maxHeight = '0';
      el.style.opacity = '0';
    },
    enter(el, done) {
      el.style.transition = 'all 0.3s ease';
      requestAnimationFrame(() => {
        el.style.maxHeight = el.scrollHeight + 200 + 'px';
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
    syncInvalid(obs) {
      this.$nextTick(() => {
        this.$emit('form-invalid', obs.invalid);
      });
    },
  },
};
</script>
<style scoped>
@media (min-width: 1023px) {
  .content-wrapper {
    height: calc(56vh - 100px);
    overflow: hidden;
    overflow-y: scroll;
  }
}
@media (min-width: 1280px) {
  .content-wrapper {
    height: calc(60vh - 100px);
    overflow: hidden;
    overflow-y: scroll;
  }
}
@media (min-width: 1280px) {
  .content-wrapper {
    height: calc(60vh - 85px);
    overflow: hidden;
    overflow-y: scroll;
  }
}
@media (min-width: 1536px) {
  .content-wrapper {
    height: calc(60vh - 50px);
    overflow: hidden;
    overflow-y: scroll;
  }
}
</style>
