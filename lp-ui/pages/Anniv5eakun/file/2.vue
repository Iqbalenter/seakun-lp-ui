<template>
  <div
    class="pt-8 md:pt-14 lg:pt-[50px] xl:pt-[73px] pb-20 md:pb-28 lg:pb-[60px] xl:pb-[83px]"
  >
    <main class="container-sekurban-new">
      <Breadcrumb page="File 2: Misi Bukti Awal" />

      <div class="pt-20 lg:pt-[90px] xl:pt-[112px]">
        <PaperBoard>
          <p class="text-center">
            Waktu bukan sekadar angka, ini medan pertempuran.
            <span class="font-semibold"
              >Minsea terdeteksi muncul dalam pola waktu tertentu!</span
            >
            Hanya detektif tercepat yang bisa menangkap peluang ini.
          </p>
          <div class="space-y-2 mt-3 md:mt-4 lg:mt-5">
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
            class="flex flex-col md:flex-row gap-4 mt-6 md:max-w-[576px] mx-auto relative"
          >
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
              :disabled="disabledInput || isPending || screenShot === null"
              :isLoading="isSubmittingMission"
              @click="onSubmitMission"
            />

            <p
              v-if="isRejected"
              class="text-[#FF5968] text-xs -mt-1 md:absolute -bottom-6 left-0 italic"
            >
              Bukti screenshot tidak valid. Silakan upload ulang bukti yang
              valid.
            </p>
          </div>

          <footer
            class="space-y-4 md:space-y-0 mt-6 md:mt-10 lg:mt-14 xl:mt-[60px] w-full"
          >
            <UniqueCodeCard :data="UniqueCodeData" />
          </footer>
        </PaperBoard>
      </div>
    </main>
    <MissionCompleted
      v-if="isShowModalCompleted"
      :is-show="isShowModalCompleted"
      @onClose="isShowModalCompleted = false"
      :mission-number="12"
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
import MissionCompleted from '../../../components/campaign-conan/modal/MissionCompleted.vue';
import { mapGetters, mapActions } from 'vuex';
import InputFile from '../../../components/campaign-conan/base/InputFile.vue';
import UniqueCodeCard from '../../../components/campaign-conan/mission/UniqueCodeCard.vue';

export default {
  layout: 'campaign-mission',
  components: {
    PaperBoard,
    LabelNumber,
    Button,
    Breadcrumb,
    Input,
    MissionCompleted,
    InputFile,
    UniqueCodeCard,
  },
  data() {
    return {
      screenShot: null,
      isSubmittingMission: false,
      isShowModalCompleted: false,
      UniqueCodeData: {
        title: 'Kode Undian Smartband untuk 5 orang',
        description: `Kode Undian akan muncul setelah status misi *Completed* dan <br class="hidden lg:block"/>*Misi 1 berhasil diselesaikan.*`,
        uniqueCode: '',
      },
      list: [
        {
          value:
            'Instal aplikasi Seakun dan berikan review positif di Android / iOS (review harus yang terbaru, maksimal 3 bulan terakhir).',
        },
        {
          value:
            'Submit bukti screenshoot review kamu ke halaman ini sebagai tanda sudah menyelesaikan misi',
        },
        {
          value:
            'Untuk membuka kode undian kamu harus menyelesaikan misi 1 (Misi Jejak Digital) terlebih dahulu',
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
      const missionNumber = 12;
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

        const formData = new FormData();
        formData.append('file', this.screenShot);
        const payload = {
          missionNumber: 'two',
          formData,
        };

        await this.submitMission(payload);
      } finally {
        this.isSubmittingMission = false;
      }
    },
  },
};
</script>