<template>
  <div
    class="pt-8 md:pt-14 lg:pt-[50px] xl:pt-[73px] pb-20 md:pb-28 lg:pb-[60px] xl:pb-[83px]"
  >
    <main class="container-sekurban-new">
      <Breadcrumb page="File 3: Misi Anggota Rahasia" />

      <div class="pt-20 lg:pt-[90px] xl:pt-[112px]">
        <PaperBoard>
          <p class="text-center">
            Penyelidikan butuh infiltrasi. Gabung ke komunitas, cari tahu lebih
            banyak!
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
            class="flex flex-col xl:flex-row gap-4 mt-6 md:max-w-[576px] lg:max-w-[652px] mx-auto relative"
          >
            <BaseInput
              placeholder="Masukan nomor whatsapp"
              :disabled="disabledInput"
              v-model="whatsappNumber"
              addClass="lg:!min-w-[230px] xl:!min-w-[210px]"
            />
            <Dropdown @onChange="onSelectGroup" :disabled="disabledInput" />

            <Button
              :label="labelBtn"
              :isCompleted="isCompleted"
              :isRejected="isRejected"
              :disabled="
                disabledInput ||
                isPending ||
                whatsappNumber === '' ||
                selectedGroup.length < 3
              "
              :isLoading="isSubmittingMission"
              @click="onSubmitMission"
              class="w-full"
            />
            <p
              v-if="isRejected"
              class="text-[#FF5968] text-xs -mt-1 xl:absolute -bottom-6 left-0 italic"
            >
              Bukti tidak valid. Nomor WhatsApp Kamu belum terdaftar dalam grup
              mana pun.
            </p>
            <p
              v-if="selectedGroup.length < 3 && isSelectedGroup"
              class="text-[#FF5968] text-xs -mt-1 xl:absolute -bottom-6 left-0 italic"
            >
              Kamu harus mengikuti minimal 3 grup.
            </p>
          </div>

          <footer
            class="space-y-4 md:space-y-0 mt-6 md:mt-10 lg:mt-14 xl:mt-[60px] w-full"
          >
            <UniqueCodeCard
              :data="UniqueCodeData"
              titleClass="md:!max-w-[400px]"
              descClass="md:!max-w-[410px]"
              wrapperClass="md:max-w-[576px] lg:max-w-[652px]"
            />
          </footer>
        </PaperBoard>
      </div>
    </main>
    <MissionCompleted
      v-if="isShowModalCompleted"
      :is-show="isShowModalCompleted"
      @onClose="isShowModalCompleted = false"
      :mission-number="13"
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
import UniqueCodeCard from '../../../components/campaign-conan/mission/UniqueCodeCard.vue';
import BaseInput from '../../../components/campaign-conan/base/Input.vue';
import Dropdown from '../../../components/campaign-conan/base/Dropdown.vue';

export default {
  layout: 'campaign-mission',
  components: {
    PaperBoard,
    LabelNumber,
    Button,
    Breadcrumb,
    MissionCompleted,
    UniqueCodeCard,
    BaseInput,
    Dropdown,
  },
  data() {
    return {
      isSubmittingMission: false,
      isShowModalCompleted: false,
      isSelectedGroup: false,
      whatsappNumber: '',
      selectedGroup: [],
      UniqueCodeData: {
        title: 'Kode Undian Uang Tunai Rp1.000.000 untuk 1 orang',
        description:
          'Kode Undian akan muncul setelah status misi *Completed* dan *Misi 1, 2 dan 3 berhasil diselesaikan.*',
        uniqueCode: '',
      },

      list: [
        {
          value:
            'User join #komunitas SeQuad#link="https://chat.whatsapp.com/IrYH0ziyOG57V4Lrey6aPc?mode=ems_copy_h_t" dan join di 3 grup yang di minati. Adapun grup yang dapat diikuti (Zona Seakun, Chingu Space, WorkTalks Hub, Main bareng dan Yang nonton-nonton aja)',
        },
        {
          value:
            'User submit no whatsaap yang digunakan untuk join komunitas dan mengisi nama grup yang sudah diikuti',
        },
        {
          value:
            'Untuk membuka kode undian kamu harus menyelesaikan misi 1, 2 dan 3 (misi jejak digital, misi bukti awal dan misi anggota rahasia) terlebih dahulu',
        },
        {
          value:
            'Tim akan memverifikasi apakah kamu benar-benar gabung ke Komunitas Seakun.',
        },
        {
          value: 'Jika valid, misi akan berstatus Completed.',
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
      const missionNumber = 13;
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
        const groupList = this.selectedGroup.map((item) => item.name);

        const payload = {
          missionNumber: 'three',
          formData: {
            phoneNumber: this.whatsappNumber,
            groupList,
          },
        };

        await this.submitMission(payload);
      } finally {
        this.isSubmittingMission = false;
      }
    },
    onSelectGroup(data) {
      this.selectedGroup = data;
      this.isSelectedGroup = true;
    },
  },
};
</script>