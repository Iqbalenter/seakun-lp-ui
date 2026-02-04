<template>
  <div
    class="pt-8 md:pt-14 lg:pt-[50px] xl:pt-[73px] pb-20 lg:pb-[60px] xl:pb-[83px]"
  >
    <main class="container-sekurban-new">
      <Breadcrumb page="File 5: Misi Flexing Hemat" />

      <div class="pt-20 lg:pt-[90px] xl:pt-[112px]">
        <PaperBoard>
          <p class="text-center">
            Setiap detektif butuh bukti, dan bukti terkuat adalah histori kalian
            bersama. Lihat seberapa banyak kamu diselamatkan Minsea dari harga
            langganan mahal.
            <br />
            <span class="font-semibold"
              >Buktikan: Kamu hemat bukan kebetulan. <br />
              Kamu orang dalam!</span
            >
          </p>
          <div class="space-y-2 mt-2">
            <section
              v-for="(item, index) in list"
              :key="index"
              class="flex gap-3"
            >
              <LabelNumber :number="index + 1" />
              <div v-html="parseRichText(item.value)" />
            </section>
          </div>
          <div
            class="flex flex-col xl:flex-row gap-4 mt-6 md:max-w-[576px] mx-auto relative"
          >
            <Button
              label="Histori Flexing Hemat"
              theme="dark"
              @click="onClickFlexingHistory"
              :is-loading="isFecthingInvoiceData"
            />
            <InputFile
              label="Upload Screenshot"
              @onChange="(value) => (file = value)"
              :disabled="disabledInput"
            />

            <Button
              :label="labelBtn"
              add-class="lg:px-4 xl:px-9"
              :disabled="disabledInput || file === null"
              :is-loading="isSubmittingMission"
              @click="onSubmitMission"
              :isPending="isPending"
              :isCompleted="isCompleted"
            >
              <img
                v-if="false"
                src="/images/campaign/mission/completed.svg"
                alt="completed"
                class="w-5 h-5"
              />
            </Button>
            <p
              v-if="isRejected"
              class="text-[#FF5968] text-xs -mt-1 xl:absolute -bottom-6 left-0 italic"
            >
              Bukti screenshot tidak valid. Silakan upload ulang bukti yang
              valid.
            </p>
          </div>
          <footer
            class="space-y-4 md:space-y-0 mt-6 md:mt-10 lg:mt-14 xl:mt-[60px] w-full"
          >
            <UniqueCodeCard
              :data="UniqueCodeData"
              titleClass="lg:max-w-[400px]"
            />
          </footer>
        </PaperBoard>
      </div>
    </main>
    <MissionCompleted
      v-if="isShowModalCompleted"
      :is-show="isShowModalCompleted"
      @onClose="isShowModalCompleted = false"
      :mission-number="15"
    />
    <Invoice
      v-if="isShowInvoice"
      @onClose="isShowInvoice = false"
      :orderList="orderList"
      :customerData="customerDetails"
    />
  </div>
</template>

<script>
import PaperBoard from '../../../components/campaign-conan/mission/PaperBoard.vue';
import { parseRichText } from './utils/wordTranformation';
import LabelNumber from '../../../components/campaign-conan/mission/LabelNumber.vue';
import Button from '../../../components/campaign-conan/base/Button.vue';
import Breadcrumb from '../../../components/campaign-conan/mission/Breadcrumb.vue';
import Input from '../../../components/campaign-conan/base/Input.vue';
import InputFile from '../../../components/campaign-conan/base/InputFile.vue';
import { mapActions, mapGetters } from 'vuex';
import MissionCompleted from '../../../components/campaign-conan/modal/MissionCompleted.vue';
import CustomerService from '../../../services/CustomerServices';
import OrderService from '../../../services/OrderServices';
import Invoice from '../../../components/campaign-conan/mission/Invoice.vue';
import UniqueCodeCard from '../../../components/campaign-conan/mission/UniqueCodeCard.vue';

export default {
  layout: 'campaign-mission',
  components: {
    PaperBoard,
    LabelNumber,
    Button,
    Breadcrumb,
    Input,
    InputFile,
    MissionCompleted,
    Invoice,
    UniqueCodeCard,
  },
  data() {
    return {
      CustomerService,
      OrderService,
      isSubmittingMission: false,
      isShowInvoice: false,
      isShowModalCompleted: false,
      customerDetails: null,
      orderList: [],
      isFecthingInvoiceData: false,
      file: null,
      UniqueCodeData: {
        title: 'Kode Undian GRAND PRIZE (TABLET) untuk 3 orang',
        description: 'Kode Undian akan muncul setelah status misi *Completed.*',
        uniqueCode: '',
      },
      list: [
        {
          value: 'Masuk ke website seakun.id',
        },
        {
          value: 'Klik button “Histori Flexing Hemat” di bawah ini',
        },
        {
          value:
            'Sistem akan menghitung total penghematanmu selama berlangganan di Seakun —inilah bukti hubunganmu dengan Minsea',
        },
        {
          value: `Kamu akan mendapatkan laporan investigasi berisi:
    - Total hemat (perbandingan harga asli vs Seakun)
    - Total bulan langganan
    - Produk berlangganan`,
        },
        {
          value:
            'Download dan share hasil laporan ini di media sosial kamu (Instagram, X, atau Tiktok), untuk menunjukkan kedekatanmu dengan Minsea.',
        },
        {
          value:
            'Upload screenshot bukti share ke halaman ini sebagai tanda bahwa kamu telah menyelesaikan misi.',
        },
        {
          value:
            'Grand Prize hanya bisa dibuka jika semua Misi 1–5 sudah Completed.',
        },
      ],
    };
  },
  computed: {
    ...mapGetters({
      getGameLog: 'campaign/getGameLog',
      getIsFecthingGameLog: 'campaign/getIsFecthingGameLog',
    }),
    labelBtn() {
      if (this.isPending) {
        return 'In Review';
      }
      if (this.isCompleted) {
        return 'Completed';
      }
      return this.isRejected ? 'Submit Ulang' : 'Submit ';
    },
    missionDetail() {
      const missionNumber = 15;
      const missions = this.getGameLog?.missions;
      if (missions) {
        const findMissionById = missions.find(
          (item) => item.id === missionNumber
        );
        this.UniqueCodeData.uniqueCode = this.getGameLog.uniqueCode;
        return findMissionById;
      }
    },
    isCompleted() {
      return this.missionDetail?.isComplete === 1 || false;
    },
    isPending() {
      if (this.missionDetail) {
        return this.missionDetail.status === 'pending';
      }
      return false;
    },
    isRejected() {
      if (this.missionDetail) {
        return this.missionDetail.status === 'rejected';
      }
      return false;
    },
    disabledInput() {
      return (
        this.isSubmittingMission ||
        this.getIsFecthingGameLog ||
        this.isPending ||
        this.isCompleted
      );
    },
  },
  mounted() {
    this.CustomerService = new CustomerService(this);
    this.OrderService = new OrderService(this);
  },
  watch: {
    isCompleted: {
      handler(val) {
        if (val) {
          this.isShowModalCompleted = true;
        }
      },
      immediate: true,
    },
  },
  methods: {
    parseRichText,
    ...mapActions({
      submitMission: 'campaign/submitMission',
    }),
    async onClickFlexingHistory() {
      try {
        this.isFecthingInvoiceData = true;
        await this.migrateSavingsOrder();
        await this.getCustomer();
        await this.getOrderList();
      } catch (error) {
        console.error(error);
      } finally {
        this.isFecthingInvoiceData = false;
        this.isShowInvoice = true;
      }
    },
    async onSubmitMission() {
      try {
        this.isSubmittingMission = true;
        const { file } = this;

        const formData = new FormData();

        formData.append('file', file);
        const payload = {
          missionNumber: 'five',
          formData,
        };

        await this.submitMission(payload);
      } finally {
        this.isSubmittingMission = false;
      }
    },
    async migrateSavingsOrder() {
      try {
        await this.CustomerService.migrateSavingsOrder();
      } catch (error) {
        console.log(error);
      }
    },
    async getCustomer() {
      try {
        const getRes = await this.CustomerService.getCustomerByUid();
        const data = getRes?.data?.data;
        if (data) {
          this.customerDetails = data;
        }
      } catch (error) {
        console.log('error', error);
      }
    },
    async getOrderList() {
      try {
        const params = {
          page: 1,
          limit: 50,
          isSaving: 1,
        };
        const getRes = await this.OrderService.getCustomerOrders(params);
        const data = getRes?.data?.data;
        if (data) {
          this.orderList = data;
        }
      } catch (error) {
        console.error(error);
      }
    },
  },
};
</script>
