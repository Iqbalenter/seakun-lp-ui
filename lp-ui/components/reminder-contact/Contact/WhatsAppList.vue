<template>
  <div class="w-full md:max-w-[500px] lg:max-w-[655px] mx-auto">
    <SuccessMessage
      v-if="!isLoading && list.length > 0 && searchParams.value"
    />
    <div class="mt-6 md:mt-8">
      <div class="md:hidden">
        <div v-if="isLoading" class="space-y-4">
          <Shimmer v-for="(item, index) in 3" :key="index" />
        </div>
        <div v-else class="space-y-4">
          <template v-if="list.length === 0">
            <NotFound />
          </template>
          <template v-else>
            <WhatsApp v-for="(item, index) in list" :key="index" :data="item" />
          </template>
        </div>
      </div>
      <div class="hidden md:block font-sans">
        <div class="overflow-hidden rounded-lg border border-[#A0A3BD66]">
          <table
            class="table-auto w-full border-separate border-spacing-0 text-sm"
          >
            <thead class="bg-[#D7FCF4] font-medium">
              <tr>
                <td class="px-4 py-2 text-left w-[10%]">No</td>
                <td class="py-2 text-left w-1/3">Nama</td>
                <td class="py-2 text-left w-1/3">Owner</td>
                <td class="py-2 text-left w-1/3">WhatsApp</td>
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
                <template v-if="list.length === 0">
                  <tr>
                    <td colspan="4" class="bg-white">
                      <NotFound />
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
                    <td class="py-[10.5px]">{{ getWaLabel(item) }}</td>
                    <td class="py-[10.5px]">Seakun</td>
                    <td class="py-[10.5px]">{{ item.value }}</td>
                  </tr>
                </template>
              </template>
            </tbody>
          </table>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import WhatsApp from './card/WhatsApp.vue';
import Shimmer from './card/Shimmer.vue';
import NotFound from './NotFound.vue';
import SuccessMessage from '../SuccessMessage.vue';

export default {
  components: {
    Shimmer,
    WhatsApp,
    NotFound,
    SuccessMessage,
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
    searchParams: {
      type: Object,
      default: () => {},
    },
  },
  methods: {
    getWaLabel(contact) {
      if (contact.type === 'main') {
        return 'Seakun CS';
      }
      return 'Seakun Reminder';
    },
  },
};
</script>
<style scoped>
td {
  line-height: 165%;
}
</style>