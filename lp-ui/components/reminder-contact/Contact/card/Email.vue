<template>
  <div class="font-proxima border border-[#DDE4FF] rounded-lg">
    <header
      class="h-9 bg-[#D7FCF4] rounded-t-lg flex items-center gap-1 py-2 px-3"
    >
      <p class="text-xs font-semibold">Info Kontak Resmi</p>
      <img src="/images/reminder-contact/contact/verified.svg" alt="verified" />
    </header>
    <div class="pt-2 pb-4 px-3 space-y-2">
      <section class="text-xs flex items-center justify-between">
        <p class="leading-[165%]">Nama</p>
        <p class="text-[#536471]">{{ getEmailLabel(data.value) }}</p>
      </section>

      <section class="text-xs flex items-center justify-between">
        <p class="leading-[165%]">Email</p>
        <p class="text-[#536471]">{{ data.value }}</p>
      </section>
    </div>
  </div>
</template>

<script>
export default {
  props: {
    data: {
      type: Object,
      default: () => {},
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