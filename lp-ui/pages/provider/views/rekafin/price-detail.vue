<template>
  <div>
    <div class="border rounded-lg p-4 border-[#66738F80]/50">
      <p
        class="text-[#66738F80] text-xs lg:text-base lg:text-main lg:font-semibold"
      >
        Detail Harga
      </p>
      <div class="mt-1 space-y-1">
        <div
          v-for="(info, id) in priceDetails"
          :key="id"
          class="text-xs lg:text-sm"
        >
          <template v-if="!(duration === 1 && info.key === 'Diskon')">
            <div
              class="flex items-center justify-between"
              :class="{ 'font-bold': info.bold }"
            >
              <p>{{ info.key }}</p>
              <p
                class="text-right"
                :class="{
                  'text-[#069033] font-semibold': info.key === 'Diskon',
                }"
              >
                <span v-if="info.key === 'Diskon'">-</span>{{ info.value }}
              </p>
            </div>
          </template>
        </div>
      </div>
    </div>
  </div>
</template>

<script>
import { toRupiah } from '~/helpers/utils';
export default {
  props: {
    selectedPackage: {
      type: Object,
      default: () => {},
    },
    selectedVariant: {
      type: Object,
      default: () => {},
    },
  },
  computed: {
    duration() {
      return this.selectedVariant?.duration || 0;
    },
    priceInfo() {
      const packageName = this.selectedPackage?.packageName || '';
      if (packageName === 'UMKM') {
        switch (this.duration) {
          case 1:
            return {
              normalPrice: 89000,
            };
          case 3:
            return {
              normalPrice: 267000,
              discount: 38000,
            };
          case 6:
            return {
              normalPrice: 534000,
              discount: 85000,
            };
          case 12:
            return {
              normalPrice: 1068000,
              discount: 169000,
            };
          default:
            return {
              normalPrice: 0,
              discount: 0,
            };
        }
      }
      if (packageName === 'Family') {
        switch (this.duration) {
          case 1:
            return {
              normalPrice: 42000,
            };
          case 3:
            return {
              normalPrice: 119000,
              discount: 10000,
            };
          case 6:
            return {
              normalPrice: 219000,
              discount: 30000,
            };
          case 12:
            return {
              normalPrice: 429000,
              discount: 50000,
            };
          default:
            return {
              normalPrice: 0,
              discount: 0,
            };
        }
      }
      switch (this.duration) {
        case 1:
          return {
            normalPrice: 25000,
          };
        case 3:
          return {
            normalPrice: 75000,
            discount: 6000,
          };
        case 6:
          return {
            normalPrice: 150000,
            discount: 21000,
          };
        case 12:
          return {
            normalPrice: 300000,
            discount: 31000,
          };
        default:
          return {
            normalPrice: 0,
            discount: 0,
          };
      }
    },
    priceDetails() {
      if (this.selectedVariant) {
        const { name, price } = this.selectedVariant;
        const normalPrice = this.toRupiah(this.priceInfo.normalPrice);
        const discount = this.toRupiah(this.priceInfo.discount);
        return [
          {
            key: 'Nama Paket',
            value: name,
          },
          {
            key: 'Harga Paket',
            value: normalPrice,
          },
          {
            key: 'Biaya Admin Seakun',
            value: 'Rp0 (FREE)',
          },
          {
            key: 'Diskon',
            value: discount,
            primary: true,
          },
          {
            key: `Harga Paket ${this.duration} Bulan`,
            value: this.toRupiah(price),
            bold: true,
          },
        ];
      }
      return [];
    },
  },
  methods: {
    toRupiah,
  },
};
</script>
