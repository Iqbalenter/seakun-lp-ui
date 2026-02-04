<template>
  <Modal
    :is-show="showModal"
    @onClose="closeModal"
    wrapperClass="!px-[14px] !py-5 lg:!px-[31px] lg:!py-[68px]  bg-cover bg-[url('/images/background/seakun-help/shape-mobile.webp')] lg:bg-[url('/images/background/seakun-help/shape.webp')] lg:w-[586px] relative"
  >
    <img
      src="/images/background/seakun-help/air-ballon.webp"
      alt="air-ballon "
      class="absolute bottom-[50px] lg:bottom-[225px] right-0 w-[139px] lg:w-[182px]"
    />
    <div class="relative">
      <h1 class="font-semibold text-base">Pengaduan Layanan</h1>
      <div
        class="grid grid-cols-2 lg:grid-cols-3 xl:flex xl:flex-wrap items-center gap-3 lg:gap-3 mt-5 lg:mt-6 pb-[4px] max-w-max mx-auto lg:h-max"
      >
        <div class="relative">
          <div
            class="rounded-[10px] bg-white w-[140px] lg:!w-[164px] h-[132px] mx-auto flex justify-center items-center cursor-pointer border border-[#F3F8FB]"
            style="box-shadow: 3px 0px 6px rgba(0, 0, 0, 0.1)"
            @click="toSeakunHelp"
          >
            <div class="">
              <!-- <div class="relative"> -->
              <img
                class="mx-auto h-[64px]"
                src="/images/background/seakun-help/appointment.webp"
                alt="report"
              />
              <!-- </div> -->
              <div class="flex justify-center items-center gap-1 mt-4">
                <p class="text-[12px] font-medium">Laporan Kendala</p>
                <div class="relative">
                  <DarkTooltip
                    :is-show="isShowTooltipHelp"
                    position="center"
                    message="Laporan kendala apapun pada layanan Seakun"
                  />
                  <img
                    @mouseenter="isShowTooltipHelp = true"
                    @mouseleave="isShowTooltipHelp = false"
                    @click="onClickTooltip('help')"
                    class="w-[14px] h-[14px] cursor-pointer"
                    src="/images/icons/atoms/question-gray.svg"
                    alt="info"
                  />
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          class="rounded-[10px] bg-white w-[140px] lg:!w-[164px] h-[132px] mx-auto flex justify-center items-center cursor-pointer border border-[#F3F8FB]"
          style="box-shadow: 3px 0px 6px rgba(0, 0, 0, 0.1)"
          @click="toAppointment"
        >
          <div class="">
            <img
              class="mx-auto h-[64px]"
              src="/images/background/seakun-help/help.webp"
              alt="appointment"
            />
            <div class="flex justify-center items-center gap-1 mt-4">
              <p class="text-[12px] font-medium">Janjian Login</p>
              <div class="relative">
                <DarkTooltip
                  :is-show="isShowTooltipAppointment"
                  position="right"
                  message="Janjian Login Disney, Prime Video, Medium, dll"
                />
                <img
                  @mouseenter="isShowTooltipAppointment = true"
                  @mouseleave="isShowTooltipAppointment = false"
                  @click="onClickTooltip('appointment')"
                  class="w-[14px] h-[14px] cursor-pointer"
                  src="/images/icons/atoms/question-gray.svg"
                  alt="info"
                />
              </div>
            </div>
          </div>
        </div>

        <div
          class="rounded-[10px] bg-white w-[140px] lg:!w-[164px] h-[132px] shadow-md mx-auto flex justify-center items-center cursor-pointer border border-[#F3F8FB]"
          style="box-shadow: 3px 0px 6px rgba(0, 0, 0, 0.1)"
        >
          <div class="relative">
            <img
              class="mx-auto h-[64px]"
              src="/images/background/seakun-help/meeting.webp"
              alt="appointment meeting"
              @click="toAppointmentMeeting"
            />
            <div
              class="flex justify-center items-center gap-1 mt-4"
              @click="toAppointmentMeeting"
            >
              <p class="text-[12px] font-medium">Janjian Meeting</p>
              <div class="relative">
                <DarkTooltip
                  :is-show="isShowTooltipMeeting"
                  position="left"
                  message="Janjian Meeting ZOOM"
                  width="!min-w-[155px]"
                />
                <img
                  @mouseenter="isShowTooltipMeeting = true"
                  @mouseleave="isShowTooltipMeeting = false"
                  @click="onClickTooltip('meeting')"
                  class="w-[14px] h-[14px] cursor-pointer"
                  src="/images/icons/atoms/question-gray.svg"
                  alt="info"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </Modal>
</template>

<script>
import Modal from '~/components/atoms/ModalSecondary.vue';
import IconQuestionMark from '~/components/icons/QuestionMark.vue';
import IconAppointment from '~/components/icons/Appointment.vue';
import IconInfo from '~/components/icons/Info.vue';
import DarkTooltip from '~/components/atoms/DarkTooltip.vue';

export default {
  data() {
    return {
      isShowTooltipHelp: false,
      isShowTooltipAppointment: false,
      isShowTooltipMeeting: false,
    };
  },
  props: {
    showModal: {
      type: Boolean,
      default: false,
    },
    customer: {
      type: Object,
      default: () => {},
    },
  },
  components: {
    Modal,
    IconQuestionMark,
    IconAppointment,
    IconInfo,
    DarkTooltip,
  },
  methods: {
    closeModal() {
      this.$emit('closeModal');
    },
    toSeakunHelp() {
      window.location.href = 'https://forms.gle/t1AbaxnjEtJr8NAPA';
    },
    toAppointment() {
      window.location.href = 'https://bit.ly/JanjianLogin';
    },
    toAppointmentMeeting() {
      window.location.href = 'https://bit.ly/janjianmeeting';
    },
    onClickTooltip(tooltip) {
      if (window.innerWidth <= 1024) {
        if (tooltip == 'help') {
          this.isShowTooltipHelp = !this.isShowTooltipHelp;
        } else if (tooltip == 'appointment') {
          this.isShowTooltipAppointment = !this.isShowTooltipAppointment;
        } else if (tooltip == 'meeting') {
          this.isShowTooltipMeeting = !this.isShowTooltipMeeting;
        }
      }
    },
  },
};
</script>

<style scoped>
.gradient {
  background: linear-gradient(143deg, #fff 30%, #86d0c1 180%);
}
</style>
