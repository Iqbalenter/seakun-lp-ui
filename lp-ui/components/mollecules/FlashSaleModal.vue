<template>
    <div v-if="isShowSeakunFlashSale && !isFlashSalePeriod" class="fixed inset-0 flex items-center justify-center z-[800]">
        <div class="relative z-[810] pt-10 w-[70%] md:w-[480px] mx-auto">
            <div role="button" @click="isShowSeakunFlashSale = false" class="absolute z-[820] bg-red-500 text-white border border-white w-6 h-6 rounded-full flex justify-center items-center cursor-pointer top-5 md:top-14 right-2 md:-right-5 translate-x-1/2 -translate-y-1/2">
                <i class="fa-solid fa-times"></i>
            </div>

            <img class="w-full" src="/images/flash-sale/popup image.webp" alt="seakun help" />
        </div>
        <div class="fixed inset-0 bg-black opacity-70 z-[799]"></div>
    </div>
</template>

<script>
import moment from 'moment';
export default {
    data() {
        return {
            isShowSeakunFlashSale: true,
        };
    },
    computed: {
        isFlashSalePeriod() {
            const now = this.moment().utcOffset(7);
            const flashSaleStartAt = this.moment().utcOffset(7).set({ year:2025, month: 11, date: 12, hour: 12, minute: 0, second: 0 })

            // Check if current time is after flash sale start
            return now.isAfter(flashSaleStartAt);
        }
    },
    methods: {
        moment,
    },
};
</script>

<style></style>