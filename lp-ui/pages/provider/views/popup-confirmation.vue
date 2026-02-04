<template>
  <ModalBase :is-show="isShow" @onClose="$emit('onClose')">
    <div class="bg-white rounded-xl p-6 md:p-8 w-full max-w-[408px] text-main">
      <img
        :src="IllustrationSrc"
        :alt="provider.name"
        :class="IllustrationClass"
      />
      <div v-if="!isFetchingCustomerData">
        <div>
          <p
            class="text-sm md:text-base font-semibold mt-5 text-center mx-auto"
            :class="
              isDisney
                ? 'max-w-[280px] md:max-w-[320px]'
                : 'max-w-[240px] md:max-w-[270px]'
            "
          >
            {{ description }}
          </p>
          <Input
            v-model="inputProfile"
            classInput="!text-main mt-4 !text-xs md:!text-sm lg:!text-base"
            :placeHolder="placeHolder"
            :disabled="isDisabled"
          />
        </div>
        <div class="flex items-center gap-1 mt-3 cursor-pointer">
          <Checkbox
            variant="small"
            add-class="w-3 h-3"
            ref="checkboxRef"
            @getval="handleCheckbox"
          />
          <p @click="onChecked" class="text-sm md:text-base font-medium">
            {{ checkboxLabel }}
          </p>
        </div>
        <div class="mt-6 space-y-6">
          <div
            class="bg-[#C5FFD3] border border-[#AFF2BF] rounded flex gap-2 p-2 items-start md:items-center"
          >
            <img
              src="/images/order-details/popup/outline-info.svg"
              alt="info"
              class="mt-1 md:mt-0"
            />
            <p class="text-xs lg:text-sm font-medium">{{ infoLabel }}</p>
          </div>

          <Button
            label="Pesan Sekarang"
            add-class="w-full text-xs md:text-sm lg:text-base text-white bg-primary py-[10px] text-center font-bold"
            :is-loading="isLoading"
            @click="onClickOrder"
          />
        </div>
      </div>
      <div v-else>
        <p>Loading</p>
      </div>
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
import { providersRequireProfileInformation } from '~/constants/order';
import Input from '~/components/atoms/Input';
import Checkbox from '~/components/atoms/Checkbox';
import Button from '~/components/atoms/Button';
import { getCustomerInfo } from '~/helpers/localStorage';
import CustomerService from '~/services/CustomerServices';

export default {
  components: {
    ModalBase,
    Input,
    Checkbox,
    Button,
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false,
    },
    isShow: {
      type: Boolean,
      default: false,
    },
    provider: {
      type: Object,
      default: () => {},
    },
    package: {
      type: Object,
      default: () => {},
    },
  },
  computed: {
    planName() {
      const { slug } = this.provider;
      switch (slug) {
        case 'youtube':
          return 'Youtube Family';
        case 'microsoft-365':
          return 'Microsoft 365 Family';
        case 'apple-music':
          return 'Apple Music Family';
        case 'apple-tv':
          return 'Apple TV Family';
        case 'apple-one':
          return 'Apple One Family';
        case 'apple-one-premier':
          return 'Apple One Premier';
        case 'disney-hotstar':
          return 'Disney+ Hotstar Premium';
        case 'canva':
          return 'Canva Teams';
        case 'google-one':
          return 'Google One Premium';
        case 'lastpass':
          return 'Lastpass Families';
        case 'nintendo-switch':
          return 'Nintendo Switch Online Family';
        case 'duolingo':
          return 'Duolingo Family';
        case 'dropbox':
          return 'Dropbox Family';
        case 'google-gemini':
          return 'Gemini AI Pro';
        case 'strava':
          return 'Strava Family';
        case 'envato':
          return 'Envato Team';
        case 'kahoot-one':
          return 'Kahoot!+ One';
        default:
          return 'Paket Premium';
      }
    },
    isDisney() {
      return this.provider.slug == 'disney-hotstar';
    },
    isRequireEmail() {
      return !this.isDisney;
    },
    description() {
      if (this.isDisney) {
        return 'Isi nomor handphone yang akan digunakan sebagai akun Disney+ Hotstar';
      } else if (this.package && this.package.host === 1) {
        return `Isi email kamu yang akan digunakan pada ${this.planName}`;
      }
      return `Isi email kamu yang akan diundang ke ${this.planName}`;
    },
    placeHolder() {
      if (this.isDisney) {
        return 'Masukan nomor';
      }
      return 'Masukan email';
    },
    checkboxLabel() {
      if (this.isDisney) {
        return 'Gunakan nomor yang terdaftar di Seakun';
      }
      return 'Gunakan email yang terdaftar di Seakun';
    },
    infoLabel() {
      if (this.isDisney) {
        return 'Pastikan nomor yang dimasukkan sudah benar!';
      }
      return 'Pastikan email yang dimasukkan sudah benar!';
    },
    IllustrationSrc() {
      if (this.isDisney) {
        return '/images/order-details/popup/phone-number.webp';
      }
      return '/images/order-details/popup/email.webp';
    },
    IllustrationClass() {
      if (this.isDisney) {
        return 'w-[100px] md:w-[120px]  mx-auto';
      }
      return 'w-[122px] md:w-[142px] lg:w-[163px] mx-auto';
    },
  },
  data() {
    return {
      CustomerService,
      providersRequireProfileInformation,
      email: null,
      inputProfile: '',
      phoneNumber: '',
      isDisabled: false,
      isFetchingCustomerData: false,
    };
  },
  watch: {
    isShow: {
      handler(value) {
        if (value) {
          this.handleCustomerData();
        }
      },
      immediate: true,
    },
  },
  mounted() {
    this.CustomerService = new CustomerService(this);
  },
  methods: {
    getCustomerInfo,
    onChecked() {
      if (this.$refs.checkboxRef) {
        this.$refs.checkboxRef.triggerClick();
      }
    },
    handleCheckbox(isChecked) {
      if (isChecked) {
        this.isDisabled = true;
        if (this.isDisney) {
          this.inputProfile = this.phoneNumber;
        } else {
          this.inputProfile = this.email;
        }
      } else {
        this.isDisabled = false;
        this.inputProfile = '';
      }
    },
    onClickOrder() {
      let payload;
      if (!this.inputProfile) {
        this.$alert.show({
          status: 'error',
          message: 'Form tidak boleh kosong',
        });
        return;
      }
      if (this.isDisney) {
        payload = {
          profilePhone: this.inputProfile,
        };
      } else {
        payload = {
          profileEmail: this.inputProfile,
        };
      }
      this.$emit('onOrder', payload);
    },
    async handleCustomerData() {
      try {
        this.isFetchingCustomerData = true;
        const customer = getCustomerInfo();
        if (customer) {
          this.email = customer.email;
        }
        if (this.isDisney) {
          const phoneNumber = customer?.phoneNumber || null;
          if (phoneNumber) {
            this.phoneNumber = phoneNumber;
          } else {
            const fetchCustomer = await this.CustomerService.getCustomerByUid();

            if (fetchCustomer.status == 200) {
              const { data } = fetchCustomer.data;
              this.phoneNumber = data.phoneNumber;
              localStorage.setItem('user_data', JSON.stringify(data));
            }
          }
        }
      } catch (error) {
        console.error({ error });
      } finally {
        this.isFetchingCustomerData = false;
      }
    },
  },
};
</script>
