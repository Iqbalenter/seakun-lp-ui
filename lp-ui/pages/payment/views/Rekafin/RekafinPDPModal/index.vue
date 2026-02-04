<template>
  <ModalBase :isShowCloseIcon="false" :isShow="rekafinModalConfig.isShow">
    <div
      class="w-[90vw] transition-all ease-in-out duration-300"
      :class="[
        currentStep === 2
          ? 'xl:max-w-[878px]'
          : 'lg:max-w-[900px] xl:max-w-[1130px]',
      ]"
    >
      <div
        class="bg-white rounded-xl p-4 lg:p-6 relative overflow-y-scroll hide-scrollbar"
        :style="{ maxHeight: '90vh' }"
      >
        <header
          ref="modalHeader"
          class="flex justify-between items-center mb-2 lg:mb-3 min-w-full"
        >
          <h3 class="text-base lg:text-[20px] font-semibold">Detail Produk</h3>

          <IconClose @click="onCLose" class="cursor-pointer" />
        </header>
        <main>
          <!-- content-wrapper -->
          <div class="flex flex-col lg:flex-row lg:gap-7 hide-scrollbar">
            <!-- h-full -->
            <section
              class="bg-[#F0FAFC] p-3 lg:p-5 rounded-[6px] lg:rounded-b-none lg:max-w-[523px] xl:max-w-[755px] overflow-hidden"
            >
              <Stepper :currentStep="currentStep" />

              <div class="overflow-hidden">
                <div
                  class="flex duration-500 ease-in-out hide-scrollbar product__container"
                  :class="[
                    currentStep == 1
                      ? 'overflow-y-scroll'
                      : 'overflow-y-scroll',
                  ]"
                  :style="{
                    transform: `translateX(-${(currentStep - 1) * 50}%)`,
                    width: `${numberOfSteps * 100}%`,
                  }"
                >
                  <section :style="{ width: `${100 / numberOfSteps}%` }">
                    <transition name="fade" mode="out-in">
                      <OrderDetail
                        v-if="currentStep === 1"
                        :data="rekafinModalConfig.data"
                        :isLoading="rekafinModalConfig.isLoading"
                        @updatePackage="updatePackage"
                        @updateVariant="updateVariant"
                      />
                    </transition>
                  </section>

                  <section :style="{ width: `${100 / numberOfSteps}%` }">
                    <OrderConfirmation
                      ref="orderConfirmation"
                      :packageDetail="selectedPackage"
                      :variant="selectedVariant"
                      :customerInfo="customerInfo"
                      @form-invalid="invalid = $event"
                      @form-values="formValues = $event"
                    />
                  </section>
                </div>
              </div>
            </section>
            <section
              v-if="screenWidth >= 1024"
              class="hidden lg:block lg:min-w-[300px] lg:max-w-[300px]"
            >
              <HowToUse />
            </section>
          </div>
          <div
            class="lg:pt-3 mt-6 lg:mt-0 lg:py-5 lg:px-5 lg:max-w-[523px] lg:bg-[#F0FAFC] rounded-b-[6px]"
            :class="currentStep == 1 ? 'xl:max-w-[755px]' : 'xl:max-w-[502px]'"
          >
            <div class="flex justify-center gap-3 lg:gap-4 h-10 items-stretch">
              <Button
                @click="prevStep"
                addClass="flex-1 bg-white text-white !font-bold !text-base !border !border-primary !text-primary"
              >
                {{ currentStep == 1 ? 'Kembali' : 'Sebelumnya' }}</Button
              >
              <Button
                @click="handleNextBtn"
                :isLoading="isLoadingCreateOrder"
                :disabled="
                  (invalid && currentStep == 2) || rekafinModalConfig.isLoading
                "
                addClass="flex-1 bg-primary text-white !font-bold !text-base !border !border-primary"
              >
                {{ currentStep == 1 ? 'Selanjutnya' : 'Konfirmasi' }}
              </Button>
            </div>
          </div>
        </main>
      </div>
    </div>
  </ModalBase>
</template>

<script>
import ModalBase from '~/components/atoms/ModalBase.vue';
import OrderDetail from './OrderDetail.vue';
import IconClose from '~/components/icons/Close.vue';
import MasterService from '~/services/MasterServices';
import Button from '~/components/atoms/Button.vue';
import Stepper from './Stepper.vue';
import OrderConfirmation from './OrderConfirmation.vue';
import HowToUse from './HowToUse.vue';
import OrderService from '~/services/OrderServices';

export default {
  components: {
    ModalBase,
    OrderDetail,
    IconClose,
    Button,
    Stepper,
    OrderConfirmation,
    HowToUse,
  },
  props: {
    customerInfo: {
      type: Object,
      default: () => {},
    },
    rekafinModalConfig: {
      type: Object,
      default: () => {},
    },
  },
  data() {
    return {
      MasterService,
      OrderService,
      currentStep: 1,
      numberOfSteps: 2,
      selectedPackage: {},
      selectedVariant: {},
      invalid: false,
      formValues: {},
      screenWidth: 0,
      isLoadingCreateOrder: false,
    };
  },
  created() {
    this.MasterService = new MasterService(this);
    this.OrderService = new OrderService(this);
  },
  mounted() {
    this.screenWidth = this.$screenSize.getScreenWidth();

    this.removeResizeListener = this.$screenSize.onScreenWidthChange(
      (width) => {
        this.screenWidth = width;
      }
    );
  },
  beforeDestroy() {
    if (this.removeResizeListener) {
      this.removeResizeListener();
    }
  },

  methods: {
    nextStep() {
      if (this.currentStep < this.numberOfSteps) {
        this.currentStep++;
      }
    },
    prevStep() {
      if (this.currentStep == 2) {
        this.currentStep--;
      } else {
        this.onCLose();
      }
    },

    onCLose() {
      this.currentStep = 1;
      this.$emit('onClose');
    },
    updatePackage(pkg) {
      this.selectedPackage = pkg;
    },
    updateVariant(variant) {
      this.selectedVariant = variant;
    },
    handleNextBtn() {
      if (this.currentStep === 1) {
        this.nextStep();
      } else {
        this.createOrder();
      }
    },
    async createOrder() {
      try {
        this.isLoadingCreateOrder = true;
        const orderConfirmation = this.$refs?.orderConfirmation;
        if (orderConfirmation) {
          const formData = orderConfirmation.getFormValue();
          const packageVariantUid = this.selectedVariant.uid;
          const payload = {
            packageVariantUid,
            rekafin: {
              rekafinPhoneNumber: formData.phoneNumber,
            },
          };
          if (formData.newPassword) {
            payload.rekafin.rekafinPassword = formData.password;
            payload.rekafin.rekafinConfirmPassword = formData.password;
          }
          const createRes = await this.OrderService.createOrder(payload);
          const data = createRes?.data?.data;

          if (createRes.status === 200) {
            this.$alert.show({
              status: 'success',
              message: 'Berhasil menambahkan pesanan.',
            });

            this.$router.replace({
              path: this.$route.path,
              query: {
                ...this.$route.query,
                rekafin_uid: data.orderUid,
              },
            });
            localStorage.setItem('rekafin_uid', data.orderUid);
            this.$emit('refresh', data.orderUid);
          }
        }
      } catch (error) {
        this.$alert.show({
          status: 'error',
          message: 'Gagal membuat pesanan',
        });
      } finally {
        this.isLoadingCreateOrder = false;
        this.currentStep = 1;
      }
    },
  },
};
</script>
<style scoped>
@media (max-width: 1023px) {
  .product__container {
    max-height: calc(90vh - 300px);
  }
}
@media (min-width: 1023px) {
  .content-wrapper {
    max-height: calc(90vh - 200px) !important;

    overflow-y: scroll;
  }
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.5s ease-in-out;
}

.fade-enter,
.fade-leave-to {
  opacity: 0;
}
</style>
