<template>
  <div class="filter-wrap ml-2">
    <button class="filter-btn" @click="toggleDropdown">
      <span class="line-clamp">
        {{ buttonLabel }}
      </span>
      <span class="arrow" :class="{ open: isOpen }">▾</span>
    </button>

    <div v-if="isOpen" class="dropdown">
      <label
        v-for="status in statuses"
        :key="status"
        class="dropdown-item"
      >
        <input v-model="selectedStatuses" type="checkbox" :value="status">
        <span>{{ status }}</span>
      </label>

      <div class="dropdown-actions">
        <button class="clear" @click="clearFilter">
          Reset
        </button>
        <button @click="applyFilter">
          Save
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'WhatsappStatusFilterDropdown',
  props: {
    value: {
      type: String,
      default: ''
    }
  },
  data () {
    return {
      isOpen: false,
      statuses: ['FAILED', 'SENT', 'UNDELIVERED', 'DELIVERED', 'READ', 'NOT_DELIVERED', 'DELIVERY_UNKNOWN'],
      selectedStatuses: []
    }
  },
  computed: {
    buttonLabel () {
      if (this.selectedStatuses.length === 0) { return 'Filter Status WhatsApp' }
      return 'Filter: ' + this.selectedStatuses.join(', ')
    }
  },
  watch: {
    value: {
      handler (newVal) {
        this.selectedStatuses = newVal
          ? newVal.split(',').map(v => v.toUpperCase().trim())
          : []
      },
      immediate: true
    }
  },
  methods: {
    toggleDropdown () {
      this.isOpen = !this.isOpen
    },
    applyFilter () {
      const queryString = this.selectedStatuses.join(',').toLowerCase()
      this.$emit('input', queryString)
      this.$emit('apply', queryString)
      this.isOpen = false
    },
    clearFilter () {
      this.selectedStatuses = []
      this.$emit('input', '')
      this.$emit('apply', '')
      this.isOpen = false
    }
  }
}
</script>

<style scoped>
.filter-wrap {
  position: relative;
  display: inline-block;
}

.filter-btn {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  background: #fff;
  border: 1px solid #d1d9e6;
  border-radius: 6px;
  padding: 8px 10px;
  font-size: 14px;
  cursor: pointer;
  box-shadow: 0 1px 2px rgba(0,0,0,0.05);

}
.line-clamp{
  display: -webkit-box;
  -webkit-box-orient: vertical;
  -webkit-line-clamp: 1;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: normal;
  max-width: 150px;
}

.arrow {
  transition: transform 0.2s;
}
.arrow.open {
  transform: rotate(180deg);
}

.dropdown {
  position: absolute;
  top: calc(100% + 4px);
  left: 0;
  background: #fff;
  border: 1px solid #d1d9e6;
  border-radius: 8px;
  box-shadow: 0 4px 10px rgba(0,0,0,0.05);
  padding: 10px;
  z-index: 10;
  width: 180px;
}

.dropdown-item {
  display: flex;
  align-items: center;
  gap: 6px;
  font-size: 14px;
  padding: 4px 0;
}
.dropdown-item:hover {
  cursor: pointer;
}

.dropdown-actions {
  display: flex;
  justify-content: space-between;
  margin-top: 10px;
}
.dropdown-actions button {
  border: none;
  background: #2563eb;
  color: #fff;
  padding: 5px 10px;
  border-radius: 6px;
  cursor: pointer;
  font-size: 13px;
}
.dropdown-actions button.clear {
  background: #e5e7eb;
  color: #111827;
}
button:hover {
  cursor: pointer;
}
</style>
