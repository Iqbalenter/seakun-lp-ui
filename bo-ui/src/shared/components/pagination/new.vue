<template>
  <div
    v-if="validPagination "
    class="pagination"
  >
    <button
      class="btn__chevron"
      :class="[pagination.currentPage === 1 ?'bg__chevron':'bg__chevron--active']"
      :disabled="pagination.currentPage === 1"
      @click="goToPage(pagination.currentPage - 1)"
    >
      <ChevronPagination
        :fill="pagination.currentPage === 1 ? '#A0A3BD80' : '#08A081'"
        :fill-opacity="pagination.currentPage === 1 ? '0.5': '1'"
        class="mb-1"
      />
    </button>

    <button
      v-for="page in pagesToShow"
      :key="page"
      class="page-btn"
      :class="{ active: pagination.currentPage === page, ellipsis: page === '...' }"
      :disabled="page === '...'"
      @click="goToPage(page)"
    >
      {{ page }}
    </button>

    <button
      class="btn__chevron"
      :class="[pagination.currentPage === pagination.numOfPages ?'bg__chevron':'bg__chevron--active']"
      :disabled="pagination.currentPage === pagination.numOfPages"
      @click="goToPage(pagination.currentPage + 1)"
    >
      <ChevronPagination
        :fill="pagination.currentPage === pagination.numOfPages? '#A0A3BD80' : '#08A081'"
        :fill-opacity="pagination.currentPage === pagination.numOfPages? '0.5': ''"
        style="transform: rotate(180deg);"
        class="mt-1"
      />
    </button>
  </div>
</template>

<script>
import ChevronPagination from '../icon/chevron-pagination.vue'
export default {
  components: {
    ChevronPagination
  },
  props: {
    pagination: {
      type: Object,
      default: () => ({
        currentPage: 1,
        numOfPages: 0,
        numOfResults: 0,
        perPages: 10
      })
    }
  },
  computed: {
    validPagination () {
      return (
        this.pagination &&
          typeof this.pagination.currentPage === 'number' &&
          typeof this.pagination.numOfPages === 'number' &&
          this.pagination.numOfPages > 0
      )
    },
    pagesToShow () {
      const pages = []
      const total = this.pagination.numOfPages
      const current = this.pagination.currentPage

      if (total <= 3) {
        for (let i = 1; i <= total; i++) {
          pages.push(i)
        }
      } else {
        pages.push(1)
        if (current > 3) { pages.push('...') }
        const start = Math.max(2, current - 1)
        const end = Math.min(total - 1, current + 1)
        for (let i = start; i <= end; i++) {
          pages.push(i)
        }
        if (current < total - 2) { pages.push('...') }
        pages.push(total)
      }

      return pages
    }
  },
  methods: {
    goToPage (page) {
      if (page !== '...' && page !== this.pagination.currentPage) {
        this.$emit('goToPage', page)
      }
    }
  }
}
</script>

<style scoped>
  *{
    padding: 0px;
    margin: 0px;
  }
  .pagination {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 20px;

  }

  .page-btn {
    border: none;
    background-color: transparent;
    color: #66738F;
    font-size: 16px;
    padding: 8px 0px;
    width: 21px;
    border-radius: 50%;
    cursor: pointer;
    transition: background-color 0.2s;
  }

  .page-btn.icon {
    background-color: #A0A3BD1A;
    color: #A0A3BD80;
    font-weight: bold;
    width: 32px;
    height: 32px;
    padding: 0;
  }

  .page-btn:disabled {
    cursor: not-allowed;
  }

  .page-btn.active {
    color: #08A081;
    font-weight: bold;
  }

  .ellipsis {
    cursor: default;
  }

  .btn__chevron{
    width: 34px;
    height: 34px;
    border-radius: 100%;
    display: flex;
    justify-content: center;
    align-items: center;
    border: none;
  }

  .bg__chevron{
    background-color: #A0A3BD1A;

  }
  .bg__chevron--active{
    background-color: #08A0811A;

  }
  </style>
