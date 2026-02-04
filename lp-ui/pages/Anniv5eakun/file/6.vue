<template>
  <div
    class="pt-8 md:pt-14 lg:pt-[50px] xl:pt-[73px] pb-20 md:pb-28 lg:pb-[60px] xl:pb-[83px]"
  >
    <main class="container-sekurban-new">
      <Breadcrumb page="File 6: Misi Spesial" />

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
          <!-- Label for Mobile -->
          <div
            v-if="uniqueCode"
            role="button"
            @click="isShowUniqeCodeModal = !isShowUniqeCodeModal"
            class="flex items-center gap-1 justify-end mb-4 md:mb-0 cursor-pointer mt-6 xl:hidden"
          >
            <p class="text-[#07E7F7] text-sm lg:text-base font-semibold">
              Lihat Hadiah
            </p>
            <img
              src="/images/campaign/icons/chevron-blue.svg"
              alt="chevron"
              class="w-[15px]"
            />
          </div>

          <div
            class="flex flex-col md:flex-row gap-4 mt-6 md:max-w-[576px] xl:max-w-[744px] mx-auto relative"
          >
            <BaseInput
              placeholder="Masukan username IG kamu"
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
              :disabled="disabledInput || isPending || screenShot === null"
              :isLoading="isSubmittingMission"
              @click="onSubmitMission"
            />

            <div
              v-if="uniqueCode && !isShowUniqeCodeModal"
              role="button"
              @click="isShowUniqeCodeModal = !isShowUniqeCodeModal"
              class="hidden items-center gap-1 justify-end cursor-pointer xl:flex w-fit min-w-[115px]"
            >
              <p class="text-[#07E7F7] text-sm lg:text-base font-semibold">
                Lihat Hadiah
              </p>
              <img
                src="/images/campaign/icons/chevron-blue.svg"
                alt="chevron"
                class="w-[15px]"
              />
            </div>
            <p
              v-if="isRejected"
              class="text-[#FF5968] text-xs -mt-1 md:absolute -bottom-6 left-0 italic"
            >
              Bukti screenshot tidak valid. Silakan upload ulang bukti yang
              valid.
            </p>
          </div>
        </PaperBoard>
      </div>
    </main>
    <ClaimPrizeModal
      :is-show="isShowClaimPrizeModal"
      :is-loading="isClaimingPrize"
      @onClose="isShowClaimPrizeModal = false"
      @onClickClaim="handleOnClickClaim"
    />
    <UniqueGiftCode
      :is-show="isShowUniqeCodeModal"
      :uniqueCode="uniqueCode"
      @onClose="isShowUniqeCodeModal = false"
      variant="e-wallet"
    />
    <ModalNotLuckyYet
      :is-show="isShowNotLuckyModal"
      @onClose="isShowNotLuckyModal = false"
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
import BaseInput from '../../../components/campaign-conan/base/Input.vue';
import ClaimPrizeModal from '../../../components/campaign-conan/modal/ClaimPrizeModal.vue';
import UniqueGiftCode from '../../../components/campaign-conan/modal/UniqueGiftCode.vue';
import ModalNotLuckyYet from '../../../components/campaign-conan/modal/NotLuckyYet.vue';

export default {
  layout: 'campaign-mission',
  components: {
    PaperBoard,
    LabelNumber,
    Button,
    Breadcrumb,
    MissionCompleted,
    InputFile,
    BaseInput,
    ClaimPrizeModal,
    UniqueGiftCode,
    ModalNotLuckyYet,
  },
  data() {
    return {
      isSubmittingMission: false,
      accountName: '',
      screenShot: null,
      isShowClaimPrizeModal: false,
      isShowNotLuckyModal: false,
      isShowUniqeCodeModal: false,
      isClaimingPrize: false,
      list: [
        {
          value: `User melakukan repost postingan berikut link&link="https://www.instagram.com/p/DNxJtQ_wFAH/?img_index=3&igsh=d2VoYndvOThwMzM4" di Instagram Pribadi`,
        },
        {
          value:
            'Pastikan akun sudah follow IG @seakun.id&link="https://www.instagram.com/seakun.id" dan akun tidak di private agar mempermudah admin memverfikasi',
        },
        {
          value:
            'Screenshoot bukti repost ulang kamu dan masukkan username instgaram sebagai tanda kamu telah menyelesaikan misi',
        },
        {
          value: 'Tim akan memverifikasi hasil submit kamu ',
        },
        {
          value:
            'Jika valid, misi akan berstatus Completed. Segera klaim hadiah harian selama kuota masih tersedia.',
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
      const missionNumber = 16;
      const missions = this.getGameLog?.missions;
      if (missions) {
        const findMissionById = missions.find(
          (item) => item.id === missionNumber
        );
        const isCompleted = findMissionById?.isComplete === 1 || false;
        const uniqueCode = findMissionById?.uniqueCode || '';
        this.handleClaimPrizeModal(isCompleted, uniqueCode);
        return findMissionById;
      }
    },
    isCompleted() {
      this.isShowMissionCompletedModal = this.missionDetail?.isComplete === 1;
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
    uniqueCode() {
      return this.missionDetail?.uniqueCode || '';
    },
  },
  mounted() {
    const hasClaimedPrize = localStorage.getItem('hasClaimedPrize');
    if (hasClaimedPrize === null) {
      localStorage.setItem('hasClaimedPrize', false);
    }
  },
  methods: {
    parseRichText,
    ...mapActions({
      submitMission: 'campaign/submitMission',
      claimMissionPrize: 'campaign/getMissionReward4',
    }),
    handleClaimPrizeModal(isCompleted, uniqueCode) {
      const getStatus = localStorage.getItem('hasClaimedPrize');
      const hasClaimedPrize = getStatus === 'true';
      if (!hasClaimedPrize && isCompleted) {
        this.isShowClaimPrizeModal = true;
      } else {
        if (isCompleted) {
          if (uniqueCode) {
            this.isShowUniqeCodeModal = true;
          } else {
            this.isShowNotLuckyModal = true;
          }
        }
      }
    },
    async onSubmitMission() {
      try {
        this.isSubmittingMission = true;
        const { accountName, screenShot } = this;
        const formData = new FormData();
        formData.append('accountName', accountName);
        formData.append('file', screenShot);
        const payload = {
          missionNumber: 'special',
          formData,
        };

        await this.submitMission(payload);
      } finally {
        this.isSubmittingMission = false;
      }
    },
    async handleOnClickClaim() {
      try {
        this.isClaimingPrize = true;
        await this.claimMissionPrize();
      } finally {
        this.isShowClaimPrizeModal = false;
        this.isClaimingPrize = false;
        localStorage.setItem('hasClaimedPrize', true);
        this.handleFlaggingModal();
      }
    },
    handleFlaggingModal() {
      if (this?.missionDetail?.uniqueCode) {
        this.isShowUniqeCodeModal = true;
      } else {
        this.isShowNotLuckyModal = true;
      }
    },
  },
};
</script>
