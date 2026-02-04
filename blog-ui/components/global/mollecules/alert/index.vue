<template>
  <div
    class="w-full !overflow-hidden !px-4 pb-4 transition-all duration-500 ease-linear md:w-auto lg:px-8 xl:px-0"
    :class="`alert md:right-[20px] ${
      show ? 'top-[20px] xl:top-[30px] ' : '-top-[300px]'
    }`"
  >
    <div
      class="!block !w-full overflow-hidden rounded-[8px] bg-white !shadow-md lg:max-w-max xl:right-[85px]"
    >
      <div class="flex w-full items-stretch gap-[10px] xl:gap-[20px]">
        <div class="w-[5px] shrink-0 items-stretch" :class="borderColor"></div>
        <div class="flex shrink-0 items-center justify-center py-[14px]">
          <img
            v-if="status"
            class="w-[28px] md:w-[32px] xl:w-[42px]"
            :src="`/images/icons/alert/${status}.svg`"
            alt="alert icon"
          />
        </div>
        <div class="flex w-full items-center justify-between">
          <div
            class="flex !w-full items-center py-[14px] text-xs md:text-sm xl:min-w-[300px] xl:max-w-[500px] xl:text-base"
          >
            <div class="w-full">
              <p v-if="title" class="font-bold" :class="color">
                {{ title }}
              </p>
              <p>{{ message }}</p>
            </div>
          </div>
          <div
            class="flex max-w-max shrink-0 cursor-pointer items-center justify-center px-[10px] xl:px-[20px]"
            @click="show = false"
          >
            <img
              class="w-[20px] md:w-[22px] xl:w-[24px]"
              src="/images/icons/alert/close.svg"
              alt="close alert"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: "alert",
  data: () => ({
    show: false,
    color: "",
    title: "",
    message: "",
    duration: 0,
    status: "",
    borderColor: "",
  }),
  methods: {
    showAlert({ message, title, duration, status }) {
      this.status = status;
      this.message = message;
      this.title = title;
      this.show = true;
      this.duration = duration
        ? duration
        : this.status == "success"
          ? 3000
          : 5000;
      this.setColorByStatus(status);
      this.hideAlert();
    },
    hideAlert() {
      if (this.show) {
        setTimeout(
          function () {
            this.show = false;
          }.bind(this),
          this.duration,
        );
      }
    },
    setColorByStatus(status) {
      switch (status) {
        case "success":
          this.color = "text-[#00BA88]";
          this.borderColor = "bg-[#00BA88]";
          return;
        case "warning":
          this.color = "text-[#F3C10A]";
          this.borderColor = "bg-[#F3C10A]";
          return;
        case "neutral":
          this.color = "text-[#2D2D2D]";
          this.borderColor = "bg-[#2D2D2D]";
          return;
        case "error":
          this.color = "text-[#FF3838]";
          this.borderColor = "bg-[#FF3838]";
          return;
      }
    },
  },
};
</script>

<style scoped>
.alert {
  position: fixed;
  z-index: 900;
}
.alert__show {
  display: flex;
}
</style>
