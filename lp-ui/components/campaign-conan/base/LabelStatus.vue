<template>
  <div class="flex items-center gap-1">
    <p
      class="uppercase text-xs md:text-sm font-semibold"
      :class="label.textStyle"
    >
      {{ label.text }}
    </p>
    <img
      v-if="label.icon"
      :src="label.icon"
      alt="icon"
      class="w-[15px] h-[15px] md:w-4 md:h-4"
    />
  </div>
</template>

<script>
export default {
  props: {
    status: {
      type: String,
      default: '',
    },
    isComplete: {
      type: Number,
      default: 0,
    },
  },
  computed: {
    label() {
      let result = {
        text: '',
        icon: '',
        textStyle: '',
      };

      if (this.status === 'pending') {
        result.text = 'In Review';
        result.icon = '/images/campaign/icons/in-review.svg';
        result.textStyle = 'text-[#E7EF00]';
        return result;
      }

      if (this.status === 'rejected') {
        if (this.isComplete === 1) {
          result.text = 'Completed';
          result.icon = '/images/campaign/icons/completed.svg';
          result.textStyle = 'text-[#29FA16]';
          return result;
        }
        result.text = 'Rejected';
        result.icon = '';
        result.textStyle = 'text-[#FF5968]';
        return result;
      }

      if (this.status === 'approved' || this.status === 'lost') {
        result.text = 'Completed';
        result.icon = '/images/campaign/icons/completed.svg';
        result.textStyle = 'text-[#29FA16]';
        return result;
      }

      return result;
    },
  },
};
</script>
