<template>
  <div
    class="pt-8 md:pt-14 lg:pt-[50px] xl:pt-[73px] pb-20 md:pb-28 lg:pb-[60px] xl:pb-[83px]"
  >
    <main class="container-sekurban-new">
      <Breadcrumb page="File 4: Misi Siaran Terbuka" />

      <div class="pt-20 lg:pt-[90px] xl:pt-[112px]">
        <PaperBoard>
          <p class="text-center">
            Kadang… clue muncul hanya di detik-detik tak terduga. Siaran live
            bisa jadi kunci!
          </p>
          <div class="space-y-2 mt-3 md:mt-4 lg:mt-5">
            <section
              v-for="(item, index) in list"
              :key="index"
              class="flex gap-3"
            >
              <LabelNumber :number="index + 1" />
              <div
                v-html="parseRichText(item.value)"
                class="text-sm xl:text-base"
              />
            </section>
          </div>
          <div
            class="flex flex-col xl:flex-row gap-4 mt-6 md:max-w-[576px] mx-auto relative"
          >
            <BaseInput
              placeholder="Masukan nama akun kamu"
              :disabled="disabledInput"
              v-model="accountName"
              addClass="lg:!min-w-[230px]"
            />
            <InputFile
              label="Upload Screenshot"
              @onChange="(value) => (screenShot = value)"
              :disabled="disabledInput"
              @onDelete="screenShot = null"
              class="w-full"
            />

            <Button
              :label="labelBtn"
              :isCompleted="isCompleted"
              :isRejected="isRejected"
              :disabled="
                disabledInput ||
                isPending ||
                screenShot === null ||
                accountName === ''
              "
              :isLoading="isSubmittingMission"
              @click="onSubmitMission"
            />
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
      :mission-number="14"
    />
  </div>
</template>

<script>
import PaperBoard from '../../../components/campaign-conan/mission/PaperBoard.vue';
import { parseRichText } from './utils/wordTranformation';
import LabelNumber from '../../../components/campaign-conan/mission/LabelNumber.vue';
import Button from '../../../components/campaign-conan/base/Button.vue';
import Breadcrumb from '../../../components/campaign-conan/mission/Breadcrumb.vue';
import MissionCompleted from '../../../components/campaign-conan/modal/MissionCompleted.vue';
import { mapGetters, mapActions } from 'vuex';
import InputFile from '../../../components/campaign-conan/base/InputFile.vue';
import UniqueCodeCard from '../../../components/campaign-conan/mission/UniqueCodeCard.vue';
import BaseInput from '../../../components/campaign-conan/base/Input.vue';

export default {
  layout: 'campaign-mission',
  components: {
    PaperBoard,
    LabelNumber,
    Button,
    Breadcrumb,
    MissionCompleted,
    InputFile,
    UniqueCodeCard,
    BaseInput,
  },
  data() {
    return {
      isSubmittingMission: false,
      isShowModalCompleted: false,
      accountName: '',
      screenShot: null,
      UniqueCodeData: {
        title: 'Kode Undian Uang Tunai Rp1.500.000 untuk 1 orang',
        description: 'Kode Undian akan muncul setelah status misi *Completed.*',
        uniqueCode: '',
      },
      list: [
        {
          value:
            'Pastikan sudah memfollow @seakun.id&link="https://www.tiktok.com/@seakun.id" di Tiktok',
        },
        {
          value: `Tonton Live TikTok Seakun di waktu berikut:
          <span class="md:w-[244px] xl:w-[280px] inline-block mt-1">^Kamis, 28 Agustus & 04 September^</span> &bullet& <br class="md:hidden"/> ^Pukul 19.00 - 20.00 WIB^
          <span class="md:w-[244px] xl:w-[280px] inline-block mt-1">^Sabtu, 30 Agustus & 06 September^</span> &bullet& <br class="md:hidden"/>^Pukul 19.00 - 20.00 WIB^
         <span class="md:w-[244px] xl:w-[280px] inline-block mt-1"> ^Minggu, 31 Agustus & 07 September^ </span> &bullet& <br class="md:hidden"/>^Pukul 12.00 - 13.00 WIB^
          `,
        },
        {
          value:
            'Interaksi selama siaran dan amati siaran dengan saksama. Akan muncul bayangan beberapa kali selama live berlangsung.',
        },
        {
          value: 'Screenshot layar saat bayangan itu muncul.',
        },
        {
          value:
            'Isi nama akun kamu di form dan upload screenshot di halaman ini.',
        },
        {
          value:
            'Tim akan memverifikasi apakah kamu benar-benar menangkap momen tersebut.',
        },
        {
          value: 'Jika valid, misi akan berstatus “Completed”.',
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
      const missionNumber = 14;
      const missions = this.getGameLog?.missions;
      if (missions) {
        const findMissionById = missions.find(
          (item) => item.id === missionNumber
        );
        this.UniqueCodeData.uniqueCode = findMissionById.uniqueCode;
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
    async onSubmitMission() {
      try {
        this.isSubmittingMission = true;
        const { accountName, screenShot } = this;
        const formData = new FormData();
        formData.append('accountName', accountName);
        formData.append('file', screenShot);
        const payload = {
          missionNumber: 'four',
          formData,
        };

        await this.submitMission(payload);
      } finally {
        this.isSubmittingMission = false;
      }
    },
    copy(val) {
      navigator.clipboard.writeText(val);
      this.$alert.show({
        status: 'success',
        title: '',
        message: 'Copied to clipboard',
      });
    },
  },
};
</script>