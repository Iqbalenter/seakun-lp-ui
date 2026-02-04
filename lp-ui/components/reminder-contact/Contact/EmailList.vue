<template>
  <div class="w-full md:max-w-[500px] lg:max-w-[655px] mx-auto mt-6 md:mt-8">
    <div class="md:hidden">
      <div v-if="isLoading" class="space-y-4">
        <Shimmer v-for="(item, index) in 3" :key="index" />
      </div>
      <div v-else class="space-y-4">
        <Email v-for="(item, index) in list" :key="index" :data="item" />
      </div>
    </div>
    <div class="hidden md:block font-sans">
      <div class="overflow-hidden rounded-lg border border-[#A0A3BD66]">
        <table
          class="table-fixed w-full border-separate border-spacing-0 text-sm"
        >
          <thead class="bg-[#D7FCF4] font-medium">
            <tr>
              <th class="px-4 py-2 text-left w-[10%]">No</th>
              <th class="py-2 text-left w-[45%]">Nama</th>
              <th class="py-2 text-left w-[45%]">Email</th>
            </tr>
          </thead>
          <tbody class="text-[#536471]">
            <template v-if="isLoading">
              <tr
                v-for="(item, index) in 10"
                :key="index"
                :class="[index % 2 === 0 ? 'bg-white' : 'bg-[#F7FBFB]']"
              >
                <td class="py-[10.5px] px-4">
                  <p class="shimmer w-[20px]"></p>
                </td>
                <td class="py-[10.5px]">
                  <p class="shimmer w-[70px]"></p>
                </td>
                <td class="py-[10.5px]">
                  <p class="shimmer w-[50px]"></p>
                </td>
                <td class="py-[10.5px]">
                  <p class="shimmer w-[80px]"></p>
                </td>
              </tr>
            </template>
            <template v-else>
              <tr
                v-for="(item, index) in list"
                :key="index"
                :class="[index % 2 === 0 ? 'bg-white' : 'bg-[#F7FBFB]']"
              >
                <td class="px-5 py-[10.5px]">{{ index + 1 }}</td>
                <td class="py-[10.5px]">{{ getEmailLabel(item.value) }}</td>
                <td class="py-[10.5px]">{{ item.value }}</td>
              </tr>
            </template>
          </tbody>
        </table>
      </div>
    </div>
  </div>
</template>

<script>
import Email from './card/Email.vue';
import Shimmer from './card/Shimmer.vue';

export default {
  components: {
    Email,
    Shimmer,
  },
  props: {
    isLoading: {
      type: Boolean,
      default: false,
    },
    list: {
      type: Array,
      default: () => [],
    },
  },
  methods: {
    getEmailLabel(email) {
      const map = {
        'reminder01@seakun.id': 'Reminder Seakun',
        'reminder02@seakun.id': 'Reminder',
        'admin@seakun.id': 'Seakun CS',
        'notif@seakun.id': 'Seakun Notifikasi',
        'noreply@seakun.id': 'Seakun No-reply',
      };

      return map[email] || email;
    },
  },
};
</script>
<style scoped>
td {
  line-height: 165%;
}
</style>
