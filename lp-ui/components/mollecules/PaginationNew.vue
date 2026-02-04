<template>
  <div class="flex items-center justify-center space-x-2">
    <!-- Prev -->
    <svg
      @click="goToPage(currentPage - 1)"
      :class="[
        currentPage === 1 ? 'cursor-not-allowed opacity-50' : 'cursor-pointer',
      ]"
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect width="30" height="30" rx="15" fill="#08A081" fill-opacity="0.1" />
      <path
        d="M11.22 15.72C11.0793 15.5795 11.0002 15.3888 11 15.19V14.81C11.0023 14.6116 11.0811 14.4217 11.22 14.28L16.36 9.14997C16.4539 9.05532 16.5817 9.00208 16.715 9.00208C16.8483 9.00208 16.9761 9.05532 17.07 9.14997L17.78 9.85997C17.8741 9.95214 17.9271 10.0783 17.9271 10.21C17.9271 10.3417 17.8741 10.4678 17.78 10.56L13.33 15L17.78 19.44C17.8747 19.5339 17.9279 19.6617 17.9279 19.795C17.9279 19.9283 17.8747 20.0561 17.78 20.15L17.07 20.85C16.9761 20.9446 16.8483 20.9979 16.715 20.9979C16.5817 20.9979 16.4539 20.9446 16.36 20.85L11.22 15.72Z"
        fill="#08A081"
      />
    </svg>

    <!-- Pages -->
    <div v-for="page in pagesToShow" :key="page">
      <button
        v-if="page !== '...'"
        class="h-8 w-8 flex items-center justify-center rounded-full text-sm lg:text-base"
        :class="
          page === currentPage
            ? 'text-primary font-bold'
            : 'text-[#A0A3BD66] hover:text-primary font-semibold'
        "
        @click="goToPage(page)"
      >
        {{ page }}
      </button>
      <span v-else class="px-2 text-[#A0A3BD66]">…</span>
    </div>

    <!-- Next -->
    <svg
      @click="goToPage(currentPage + 1)"
      :class="[
        currentPage === numOfPages
          ? 'cursor-not-allowed opacity-50'
          : 'cursor-pointer',
      ]"
      width="30"
      height="30"
      viewBox="0 0 30 30"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
    >
      <rect
        width="30"
        height="30"
        rx="15"
        transform="matrix(-1 0 0 1 30 0)"
        fill="#08A081"
        fill-opacity="0.1"
      />
      <path
        d="M18.78 15.72C18.9207 15.5795 18.9998 15.3888 19 15.19V14.81C18.9977 14.6116 18.9189 14.4217 18.78 14.28L13.64 9.14997C13.5461 9.05532 13.4183 9.00208 13.285 9.00208C13.1517 9.00208 13.0239 9.05532 12.93 9.14997L12.22 9.85997C12.1259 9.95214 12.0729 10.0783 12.0729 10.21C12.0729 10.3417 12.1259 10.4678 12.22 10.56L16.67 15L12.22 19.44C12.1253 19.5339 12.0721 19.6617 12.0721 19.795C12.0721 19.9283 12.1253 20.0561 12.22 20.15L12.93 20.85C13.0239 20.9446 13.1517 20.9979 13.285 20.9979C13.4183 20.9979 13.5461 20.9446 13.64 20.85L18.78 15.72Z"
        fill="#08A081"
      />
    </svg>
  </div>
</template>

<script>
export default {
  props: {
    currentPage: { type: Number, required: true },
    numOfPages: { type: Number, required: true },
  },
  computed: {
    pagesToShow() {
      const total = this.numOfPages;
      const current = this.currentPage;
      const pages = [];

      if (total <= 4) {
        for (let i = 1; i <= total; i++) pages.push(i);
        return pages;
      }

      if (current <= 3) {
        pages.push(1, 2, 3, '...', total);
      } else if (current < total - 2) {
        pages.push(1, '...', current, current + 1, '...', total);
      } else {
        pages.push(1, '...', total - 2, total - 1, total);
      }

      return pages;
    },
  },
  methods: {
    goToPage(page) {
      if (page >= 1 && page <= this.numOfPages && page !== this.currentPage) {
        this.$emit('update:currentPage', page);
        this.$emit('change', page);
      }
    },
  },
};
</script>