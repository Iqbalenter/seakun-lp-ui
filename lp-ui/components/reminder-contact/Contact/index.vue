<template>
  <div class="bg-[#F7FBFB] pt-[52px] pb-[52px] relative" id="contact">
    <img
      src="/images/reminder-contact/contact/shape-left.webp"
      alt="shape"
      class="absolute hidden lg:block w-[150px] left-0 top-[22px]"
    />
    <img
      src="/images/reminder-contact/contact/shape-right.webp"
      alt="shape"
      class="absolute hidden lg:block w-[150px] right-0 top-1/2 -translate-y-1/2"
    />
    <div class="container">
      <Menu
        :selectedMenu="selectedMenu"
        @onSelectMenu="onSelectMenu"
        @search="onSearch"
      />
      <WhatsAppList
        :list="contact.list"
        v-if="selectedMenu === 'WhatsApp'"
        :isLoading="isFecthingContact"
        :searchParams="params"
      />
      <EmailList :list="contact.list" v-else :isLoading="isFecthingContact" />
      <div
        class="mt-4"
        v-if="!isFecthingContact && contact.pagination.numOfPages > 1"
      >
        <PaginationNew
          :current-page="contact.pagination.currentPage"
          :num-of-pages="contact.pagination.numOfPages"
          @change="goToPage"
        />
      </div>
    </div>
  </div>
</template>

<script>
import Menu from './Menu.vue';
import WhatsAppList from './WhatsAppList.vue';
import EmailList from './EmailList.vue';
import PaginationNew from '../../mollecules/PaginationNew.vue';
import MasterService from '../../../services/MasterServices';

export default {
  components: {
    Menu,
    WhatsAppList,
    EmailList,
    PaginationNew,
  },
  data() {
    return {
      MasterService,
      selectedMenu: 'WhatsApp',
      searchPhone: '',
      isFecthingContact: true,
      contact: {
        list: [],
        pagination: {
          currentPage: 1,
        },
      },
      params: {
        page: 1,
        limit: 10,
        platform: 'wa',
        // type: 'reminder',
      },
    };
  },
  mounted() {
    this.MasterService = new MasterService(this);
    this.getContact();
  },
  methods: {
    async getContact() {
      try {
        this.isFecthingContact = true;
        const response = await this.MasterService.getContact(this.params);
        if (response.status === 200) {
          const { data, pagination } = response?.data;
          this.contact = {
            list: data,
            pagination,
          };
        }
      } catch (error) {
        console.error({ error });
      } finally {
        this.isFecthingContact = false;
      }
    },
    onSearch(value) {
      this.searchPhone = value;
      this.params = {
        ...this.params,
        page: 1,
        limit: 10,
        platform: 'wa',
        value,
      };
      this.getContact();
    },
    onSelectMenu(menu) {
      this.selectedMenu = menu;
      const platform = menu === 'WhatsApp' ? 'wa' : 'email';
      this.params = {
        // ...this.params,
        platform,
        page: 1,
        // type: 'reminder',
        limit: 10,
        // value: '',
      };
      this.getContact();
    },
    goToPage(page) {
      this.params = {
        ...this.params,
        page,
      };
      this.getContact();
    },
  },
};
</script>