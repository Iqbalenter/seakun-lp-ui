<template>
  <div>
    <div class="dropdown">
      <button class="btn btn-primary dropdown-toggle" type="button" data-toggle="dropdown" aria-expanded="false">
        Action
      </button>
      <div class="dropdown-menu dropdown-menu-right">
        <button
          v-if="data.status == 'submitted'"
          class="dropdown-item"
          type="button"
          @click="action('status', 'published')"
        >
          Publish
        </button>
        <button
          v-if="data.status != 'archived'"
          class="dropdown-item"
          type="button"
          @click="action('status', 'archived')"
        >
          Archive
        </button>
        <button
          v-if="data.isActive == 1 && data.status == 'published'"
          class="dropdown-item"
          type="button"
          @click="action('state', '0')"
        >
          Set to not active
        </button>
        <button
          v-else-if="data.isActive == 0 && data.status == 'published'"
          class="dropdown-item"
          type="button"
          @click="action('state', '1')"
        >
          Set to active
        </button>
      </div>
    </div>
  </div>
</template>

<script>
export default {
  name: 'DropdownAction',
  props: {
    data: {
      type: Object,
      default: () => {}
    }
  },
  methods: {
    action (key, value) {
      this.$emit('action', key, value)
    }
  }
}
</script>

<style>
.dropdown {
  position: relative !important;
  z-index: 10 !important;
}
</style>
