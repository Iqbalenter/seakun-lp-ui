<template>
  <ModalProduct :is-show="isShow" @onClose="$emit('onClose')" :share="true">
    <div
      class="w-full md:w-[680px] bg-white rounded-[12px] max-h-[90vh] overflow-hidden flex flex-col"
    >
      <div class="bg-[#E9FCF8] rounded-t-lg flex px-[16px] md:px-[32px] py-[17px] gap-2">
        <div class="w-10 h-10">
          <img src="/images/merchandise/maps.webp" alt="" />
        </div>
        <div
          class="flex text-[#417465] text-[14px] leading-[16px] md:text-[16px] md:leading-[19px] font-semibold text-left items-center w-[208px] md:w-full"
        >
          Silakan lengkapi alamatmu sebelum melakukan pemesanan.
        </div>
      </div>
      <div class=" overflow-y-auto px-[16px] md:px-[32px] pb-[60px] flex-grow">
        <div class="mt-[24px]">
          <div
              class="text-[12px] md:text-[14px] leading-[14px] md:leading-[16px] font-normal mb-2"
          >
            Provinsi
          </div>
          <InputSearch
            placeholder="Cari Provinsi"
            :data-list="provinceSearchList"
            :disabled="false"
            @onEnter="onSearchProvince"
            @onEraseInput="onEraseInput('province')"
            inputClass="!border !border-[#A0A3BD66] rounded-lg pr-[35px] pl-3  h-[38px] text-[12px] leading-[14px] md:text-[14px] md:leading-[24px] font-normal !text-[#2D2D2D] !shadow-none "
            :value="selectedProvince.province"
            :error="errorForm.province"
          />
        </div>
        <div class="mt-[24px]">
          <div
            class="text-[12px] leading-[14px] md:text-[14px] md:leading-[16px] font-normal mb-2"
          >
            Kabupaten/Kota
          </div>
          <InputSearch
            placeholder="Cari Kabupaten/Kota"
            :data-list="citiesSearchList"
            :disabled="false"
            @onEnter="onSearchCities"
            @onEraseInput="onEraseInput('city')"
            inputClass="border !border-[#A0A3BD66] rounded-lg pr-[35px] pl-3 h-[38px] text-[12px] leading-[14px] md:text-[14px] md:leading-[24px] font-normal  !text-[#2D2D2D] !shadow-none "
            :value="paramsDestination.city"
            :error="errorForm.city"

          />
        </div>
        <div class="mt-[24px]">
          <div
            class="text-[12px] leading-[14px] md:text-[14px] md:leading-[16px] font-normal mb-2"
          >
            Kecamatan
          </div>
          <Input
            v-model="paramsDestination.district"
            id="district"
            name="district"
            placeholder="Kecamatan"
            class-name="text-[12px] leading-[14px] md:text-[14px] md:leading-[24px] font-normal"
            @keyup="validateInput('district')"
            :error="errorForm.district"
          />
        </div>
        <div class="mt-[24px]">
          <div
            class="text-[12px] leading-[14px] md:text-[14px] md:leading-[16px] font-normal mb-2"
          >
            Alamat Lengkap
          </div>

          <TextArea
            v-model="paramsDestination.address"
            id="address"
            name="address"
            placeholder="Jalan marzuki vii rt. 01 rw.14 no. 43 kelurahan penggilingan"
            class-area="!resize-none"
            class-name=" text-[12px] leading-[14px] md:text-[14px] md:leading-[24px] font-normal"
            type="textarea"
            @keyup="validateInput('address')"
            :error="errorForm.address"
          />

          <div
            class="text-right text-[11px] md:text-[12px] text-[#66738F] leading-[13px] md:leading-[14px] mt-2"
          >
            {{ paramsDestination.address.length }}/{{ maxAddress }}
          </div>
        </div>
        <div class="mt-[16px]">
          <div
            class="text-[12px] leading-[14px] md:text-[14px] md:leading-[16px] font-normal mb-2"
          >
            Catatan untuk Kurir
          </div>
          <Input
            v-model="paramsDestination.deliveryNotes"
            id="notes_for_courier"
            name="notes_for_courier"
            placeholder="Masukkan Catatan untuk Kurir"
            class-name="text-[12px] leading-[14px] md:text-[14px] md:leading-[24px]"
            @keyup="validateInput('deliveryNotes')"
            :error="errorForm.deliveryNotes"
          />

          <div
            class="text-right text-[11px] md:text-[12px] text-[#66738F] leading-[13px] md:leading-[14px] mt-2"
          >
            {{ paramsDestination.deliveryNotes.length }}/{{ maxNotes }}
          </div>
        </div>
        <div class="mt-[24px]">
          <div
            class="text-[12px] leading-[14px] md:text-[14px] md:leading-[16px] font-normal mb-2"
          >
            Nama Penerima
          </div>
          <Input
            v-model="paramsDestination.receipientName"
            id="recipient_name"
            name="recipient_name"
            placeholder="Masukkan Nama Penerima"
            class-name="text-[12px] leading-[14px] md:text-[14px] md:leading-[24px]"
            @keyup="validateInput('receipientName')"
            :error="errorForm.receipientName"
          />
          <div
            class="text-right text-[11px] md:text-[12px] text-[#66738F] leading-[13px] md:leading-[14px] mt-2"
          >
            {{ paramsDestination.receipientName.length }}/{{
              maxReceipientName
            }}
          </div>
        </div>
        <div class="mt-[16px]">
          <div
            class="appearance-none text-[12px] leading-[14px] md:text-[14px] md:leading-[16px] font-normal mb-2"
          >
            Nomor HP
          </div>
          <Input
            v-model="paramsDestination.receipientPhone"
            id="phone_number"
            name="phone_number"
            placeholder="Masukkan Nomor HP"
            class-name="text-[12px] leading-[14px] md:text-[14px] md:leading-[24px]"
            @keyup="validateInput('receipientPhone')"
            :error="errorForm.receipientPhone"
          />
          <div
            class="text-right text-[11px] md:text-[12px] text-[#66738F] leading-[13px] md:leading-[14px] mt-2"
          >
            {{ paramsDestination.receipientPhone.length }}/{{
              maxReceipientPhone
            }}
          </div>
        </div>
        <div
          class="flex bg-[#F7FBF8] border border-[#F1F5F2] rounded-[4px] gap-2 object-top my-6 p-2"
        >
          <img
            class="h-[20px] mt-[1px]"
            src="/images/thankyou/info-outline.svg"
            width="20"
            height="20"
          />
          <p
            class="text-[#2d2d2d] opacity-80 text-[12px] lg:text-[14px] leading-[20px] lg:leading-[20px] text-left lg:text-left font-normal"
          >
            Dengan klik tombol di bawah, kamu menyetujui  <NuxtLink to="/terms-of-use" class="text-[#2895FF] font-semibold">Syarat &
            Ketentuan</NuxtLink> serta Kebijakan Privasi pengaturan alamat di Seakun.
          </p>
        </div>
        <Button
          add-class="w-full text-white bg-primary py-3 md:py-3 text-center font-bold"
          :is-loading="isLoading"
          @click="sumbitDestination()"
          >Simpan</Button
        >
      </div>
    </div>
  </ModalProduct>
</template>

<script>
import ModalProduct from '~/components/atoms/ModalProduct.vue';
import Button from '~/components/atoms/Button.vue';
import InputSearch from '~/components/atoms/InputSearch';
import Input from '~/components/atoms/Input.vue';
import TextArea from '~/components/atoms/TextArea.vue';
export default {
  components: {
    ModalProduct,
    Button,
    InputSearch,
    Input,
    TextArea,
  },
  data() {
    return {
      labels: ['Rumah', 'Apartemen', 'Kantor', 'Kos'],
      selectedProvince: '',
      selectedCity: this.paramsDestination.cityId,
      labelCity: this.paramsDestination.city,
      maxAddress: 200,
      maxReceipientName: 50,
      maxReceipientPhone: 15,
      isValid: true,
      maxNotes: 45,
      errorForm: {
        district: {
          isError: false,
          message: '',
        },
        city: {
          isError: false,
          message: '',
        },
        province: {
          isError: false,
          message: '',
        },
        address: {
          isError: false,
          message: '',
        },
        receipientName: {
          isError: false,
          message: '',
        },
        receipientPhone: {
          isError: false,
          message: '',
        },
      },
    };
  },
  props: {
    isShow: {
      type: Boolean,
      default: false,
    },
    isLoading: {
      type: Boolean,
      default: false,
    },
    provinces: {
      type: Array,
      default: [],
    },
    cities: {
      type: Array,
      defaul: [],
    },
    paramsDestination: {
      type: Object,
      default: {
        orderUid: '',
        customerUid: '',
        address: '',
        district: '',
        city: '',
        cityId: '',
        province: '',
        provinceId: '',
        deliveryNotes: '',
        receipientName: '',
        receipientPhone: '',
      },
    },
  },
  computed: {
    provinceSearchList() {
      console.log(this.provinces);
      const dataList = this.provinces.map((prov) => {
        return {
          text: prov.province,
          value: prov,
        };
      });
      return dataList;
    },
    citiesSearchList() {
      const dataList = this.cities.map((city) => {
        return {
          text: `${city.type} ${city.city_name}`,
          value: city.city_id,
        };
      });
      return dataList;
    },
  },
  methods: {
    onEraseInput(keyword) {
      console.log(keyword);
      if (keyword == 'province') {
        this.cities = [];
        this.paramsDestination.city = '';
        this.paramsDestination.province = '';
      }
    },
    onSearchProvince(keyword) {
      console.log(keyword);
      this.selectedProvince = this.provinces.find(
        (province) => province.province === keyword
      );
      if (this.selectedProvince) {
        this.$emit('fetch-cities', this.selectedProvince);
      }
      console.log(this.selectedProvince);
    },
    onSearchCities(keyword) {
      console.log(keyword);
      const cleanKeyword = keyword.replace(/\b(Kota|Kabupaten)\b/i, '').trim();
      console.log(cleanKeyword);
      this.selectedCity = this.cities.find(
        (city) => city.city_name == cleanKeyword
      ).city_id;
      console.log(this.selectedCity);
      this.onCitiesChange();
    },
    validateInput(inputForm) {
      if (inputForm == 'address') {
        if (this.paramsDestination.address.length > this.maxAddress) {
          this.paramsDestination.address = this.paramsDestination.address.slice(
            0,
            this.maxAddress
          );
        }
      }
      if (inputForm == 'receipientName') {
        if (
          this.paramsDestination.receipientName.length > this.maxReceipientName
        ) {
          this.paramsDestination.receipientName = this.paramsDestination.receipientName.slice(
            0,
            this.maxReceipientName
          );
        }
      }
      if (inputForm == 'receipientPhone') {
        if (
          this.paramsDestination.receipientPhone.length >
          this.maxReceipientPhone
        ) {
          this.paramsDestination.receipientPhone = this.paramsDestination.receipientPhone.slice(
            0,
            this.maxReceipientPhone
          );
        }
      }
      if (inputForm == 'deliveryNotes') {
        if (this.paramsDestination.deliveryNotes.length > this.maxNotes) {
          this.paramsDestination.deliveryNotes = this.paramsDestination.deliveryNotes.slice(
            0,
            this.maxNotes
          );
        }
      }
      if (inputForm == 'deliveryNotes') {
        if (this.paramsDestination.deliveryNotes.length > this.maxNotes) {
          this.paramsDestination.deliveryNotes = this.paramsDestination.deliveryNotes.slice(
            0,
            this.maxNotes
          );
        }
      }
    },
    onProvinceChange() {
      this.$emit('fetch-cities', this.selectedProvince);
    },
    setvalueEdit() {
      this.selectedProvince = {
        province: this.paramsDestination.province,
        province_id: this.paramsDestination.provinceId,
      };
      this.onProvinceChange();
      this.selectedCity = this.paramsDestination.cityId;
      this.onCitiesChange();
    },

    onCitiesChange() {
      this.$emit('set-cities', this.selectedCity);
      const city = this.cities.find(
        (city) => city.city_id === this.selectedCity
      );
      if (city) {
        this.paramsDestination.provinceId = city.province_id;
        this.paramsDestination.province = city.province;
        this.paramsDestination.cityId = city.city_id;
        this.paramsDestination.city = `${city.type} ${city.city_name}`;
        this.labelCity = `${city.type} ${city.city_name}`;
      }
    },
    sumbitDestination() {
      if (this.validationForm()) {
        this.$emit('submit-destination', this.paramsDestination);
      }
    },
    checkout() {
      this.$router.push('/merchandise/checkout');
    },
    validationForm(input) {
      const {
        district,
        city,
        province,
        address,
        deliveryNotes,
        receipientName,
        receipientPhone,
      } = this.paramsDestination;
      let isValid = true;
      console.log(this.paramsDestination)
      let errorTemp = {
        district: { isError: false, message: '' },
        address: { isError: false, message: '' },
        receipientName: { isError: false, message: '' },
        receipientPhone: { isError: false, message: '' },
        city: { isError: false, message: '' },
        province: { isError: false, message: '' },
      };

      if (input === 'district' || !input) {
        if (district.trim() === '') {
          errorTemp.district = {
            isError: true,
            message: 'Kecamatan harus diisi',
          };
          isValid = false;
        }
      }
      if (input === 'city' || !input) {
        if (city.trim() === '') {
          errorTemp.city = {
            isError: true,
            message: 'Kabupaten/Kota harus diisi',
          };
          isValid = false;
        }
      }
      if (input === 'province' || !input) {
        if (province.trim() === '') {
          errorTemp.province = {
            isError: true,
            message: 'Provinsi harus diisi',
          };
          isValid = false;
        }
      }

      if (input === 'address' || !input) {
        if (address.trim() === '') {
          errorTemp.address = {
            isError: true,
            message: 'Alamat harus diisi',
          };
          isValid = false;
        }
      }

      if (input === 'receipientName' || !input) {
        if (receipientName.trim() === '') {
          errorTemp.receipientName = {
            isError: true,
            message: 'Nama penerima harus diisi',
          };
          isValid = false;
        }
      }

      if (input === 'receipientPhone' || !input) {
        if (receipientPhone.trim() === '') {
          errorTemp.receipientPhone = {
            isError: true,
            message: 'Nomor HP harus diisi',
          };
          isValid = false;
        } else if (!/^\d+$/.test(receipientPhone)) {
          errorTemp.receipientPhone = {
            isError: true,
            message: 'Nomor HP harus berupa angka',
          };
          isValid = false;
        }
      }

      this.errorForm = { ...errorTemp };
      return isValid;
    },
  },
};
</script>

<style></style>