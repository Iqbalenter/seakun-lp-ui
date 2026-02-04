<template>
  <div>
    <main
      class="bg-[#E9F7F4] lg:border lg:border-[#D0EBE5] lg:px-6 lg:py-8 rounded-lg px-3 py-6"
    >
      <form class="mt-5 md:mt-6 lg:mt-7">
        <Input
          v-model="payload.name"
          :error="errorName"
          label="Nama"
          classLabel="!text-main !text-opacity-80"
          placeholder="Nama Lengkap"
        />
        <!-- <RupiahInput
          v-model="payload.nominal"
          :error="errorNominal"
          label="Nominal donasi"
          classLabel="!text-main !text-opacity-80"
          placeholder="Cth. Rp50.000"
          type="number"
          class="mt-5 md:mt-6 lg:mt-7"
        /> -->
        <div class="mb-2 mt-5 md:mt-6 lg:mt-7">
          <p class="!text-main !text-opacity-80 text-sm">Nominal Donasi</p>
          <p
            v-if="errorNominal.isError"
            class="text-red-500 text-xs pt-1 italic"
          >
            {{ errorNominal.message }}
          </p>
        </div>

        <NominalCard
          class="mt-3"
          @onClick="handleNominalCard"
          :nominalInput="payload.nominal"
        />

        <PaymentMethod
          :method-list="paymentMethods"
          :selected-method="selectedMethod"
          @selectMethod="onSelectPaymentMethod"
        />
        <TextArea
          v-model="payload.message"
          label="Pesan"
          placeholder="Beri pesan untuk tim Seakun"
          class="mt-5 md:mt-6 lg:mt-7"
          classLabel="!text-xs sm:!text-sm lg:!text-base !text-gray-secondary/80"
          classArea="!border !border-[#333333]/10 !min-h-[111px] md:!min-h-[130px] lg:!min-h-[168px]"
        />
        <Button
          label="Kirim"
          addClass="text-white bg-primary w-full h-12 mt-7 sm:h-14 md:h-[57px] !text-base md:!text-lg lg:!text-[20px] !font-bold"
          :isLoading="isLoadingAddDonation"
          @click="onSubmitTIP"
        />
      </form>
    </main>
  </div>
</template>

<script>
import Input from '~/components/atoms/Input.vue';
import PaymentMethod from './PaymentMethod';
import NominalCard from './NominalCard';
import TextArea from '~/components/atoms/TextArea.vue';
import Button from '~/components/atoms/Button.vue';
import RupiahInput from '~/components/atoms/RupiahInput.vue';
import MasterService from '~/services/MasterServices.js';

export default {
  layout: 'TipSubmission',
  components: {
    Input,
    NominalCard,
    PaymentMethod,
    TextArea,
    Button,
    RupiahInput,
  },
  data() {
    return {
      MasterService,
      amount: null,
      isLoadingAddDonation: false,
      isHide: false,
      payload: {
        name: '',
        nominal: 0,
        message: '',
        donationType: 'nov2024',
        paymentMethods: [],
        userUid: '',
        isHideNominal: 0,
      },
      selectedMethod: {
        code: 'QRIS',
        slug: 'qris',
      },
      paymentMethods: [
        {
          code: 'QRIS',
          slug: 'qris',
          isVa: false,
        },
        {
          code: 'OVO',
          slug: 'ovo',
          isVa: false,
        },
        {
          code: 'DANA',
          slug: 'dana',
          isVa: false,
        },
        {
          code: 'SHOPEEPAY',
          slug: 'shopeepay',
          isVa: false,
        },
        {
          code: 'LINKAJA',
          slug: 'linkaja',
          isVa: false,
        },
        {
          code: 'ALFAMART',
          slug: 'alfamart',
          isVa: true,
        },
        {
          code: 'BNI',
          slug: 'bni',
          isVa: true,
        },
        {
          code: 'BRI',
          slug: 'bri',
          isVa: true,
        },
        {
          code: 'MANDIRI',
          slug: 'mandiri',
          isVa: true,
        },
        {
          code: 'PERMATA',
          slug: 'permata',
          isVa: true,
        },
      ],
      defaultPaymentMethods: null,
      errorName: {
        isError: false,
        message: '',
      },
      errorNominal: {
        isError: false,
        message: '',
      },
    };
  },
  watch: {
    payload: {
      handler(newVal, oldVal) {
        if (newVal.nominal >= 200000) {
          this.paymentMethods = this.paymentMethods.map((item) => ({
            ...item,
            isVa: false,
          }));
        } else this.paymentMethods = this.defaultPaymentMethods;
      },
      deep: true,
    },
  },
  mounted() {
    this.MasterService = new MasterService(this);
    this.defaultPaymentMethods = this.paymentMethods;
    const { name, id } = this.$route.query;
    if (name) {
      this.payload.name = name;
    }
    if (id) {
      this.payload.userUid = id;
    }
  },
  methods: {
    onSelectPaymentMethod(method) {
      this.selectedMethod = method;
      this.paymentMethod = [];
      this.paymentMethod.push(method.code);
    },

    async onSubmitTIP() {
      this.isLoadingAddDonation = true;
      const { selectedMethod } = this;
      if (!this.payload.name) {
        this.scrollToTop();
        this.errorName = {
          isError: true,
          message: 'Nama kamu belum terisi',
        };
        this.isLoadingAddDonation = false;
        return;
      } else if (!this.payload.nominal) {
        this.resetErrorInput('errorName');
        this.scrollToTop();
        this.errorNominal = {
          isError: true,
          message: 'Nominal donasi belum dipilih',
        };
        this.isLoadingAddDonation = false;
        return;
      } else {
        this.resetErrorInput('errorName');
        this.resetErrorInput('errorNominal');
        const parseNominal = parseInt(this.payload.nominal);

        if (parseNominal < 10000) {
          this.scrollToTop();
          this.errorNominal = {
            isError: true,
            message: 'Nominal TIP Minimal Rp. 10.000',
          };
          this.isLoadingAddDonation = false;

          return;
        }

        this.payload = {
          ...this.payload,
          paymentMethods: [selectedMethod.code],
          nominal: parseNominal,
        };

        try {
          let i = 0;
          while (i < 3) {
            const { MasterService } = this;

            const response = await MasterService.sendNetflixDonation(
              this.payload
            );
            if (response.status == 200) {
              const { data } = response.data;
              window.location.href = data.redirectURL;
              i = 3;
              break;
            } else i++;
          }
        } catch (error) {
          this.$alert.show({
            status: 'error',
            message: 'Terjadi kesalahan. Silakan coba beberapa saat lagi',
          });
          console.log(error);
        }
      }
      this.isLoadingAddDonation = false;
    },
    scrollToTop() {
      document.getElementById('netflix-donation-form').scrollIntoView({
        behavior: 'smooth',
        block: 'start',
      });
    },
    resetErrorInput(errorName) {
      this[errorName] = {
        isError: false,
        message: '',
      };
    },
    handleNominalCard(val) {
      this.payload.nominal = val;
    },
  },
};
</script>