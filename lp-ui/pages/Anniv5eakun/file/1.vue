<template>
  <div
    class="pt-8 md:pt-14 lg:pt-[50px] xl:pt-[73px] pb-20 md:pb-28 lg:pb-[60px] xl:pb-[83px]"
  >
    <main class="container-sekurban-new">
      <Breadcrumb page="File 1: Misi Jejak Digital" />

      <div class="pt-20 lg:pt-[90px] xl:pt-[112px]">
        <PaperBoard>
          <p class="text-center">
            Setiap detektif butuh akses informasi, ikuti akun kami untuk membuka
            petunjuk awal kasus Minsea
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
              label="Upload Screenshot IG"
              @onChange="(value) => (screenShot.instagram = value)"
              :disabled="disabledInput"
              @onDelete="screenShot.instagram = null"
              class="w-full"
            />
            <InputFile
              label="Upload Screenshot X"
              @onChange="(value) => (screenShot.twitter = value)"
              :disabled="disabledInput"
              @onDelete="screenShot.twitter = null"
              class="w-full"
            />
            <Button
              :label="labelBtn"
              :isCompleted="isCompleted"
              :isRejected="isRejected"
              :disabled="
                disabledInput ||
                isPending ||
                screenShot.instagram === null ||
                screenShot.twitter === null
              "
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
      :mission-number="11"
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
  },
  data() {
    return {
      isSubmittingMission: false,
      isShowModalCompleted: false,
      UniqueCodeData: {
        title: 'Kode Undian TWS untuk 5 orang',
        description: 'Kode Undian akan muncul setelah status misi *Completed.*',
        uniqueCode: '',
      },
      list: [
        {
          value:
            'Follow Instagram @seakun.id&link="https://www.instagram.com/seakun.id" dan X @SeakunID_&link="https://x.com/SeakunID_"',
        },
        {
          value:
            'Upload screenshot bukti follow kamu ke halaman ini sebagai tanda telah menyelesaikan misi.',
        },
      ],
      screenShot: {
        instagram: null,
        twitter: null,
      },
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
      const missionNumber = 11;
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
        formData.append('file1', screenShot.instagram);
        formData.append('file2', screenShot.twitter);
        const payload = {
          missionNumber: 'one',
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