<template>
  <div>
    <BaseNavbar :menus="navMenu" />
    <Hero />
    <Intro />
    <Contact />
    <Footer classText="!border-none" />
  </div>
</template>

<script>
import BaseNavbar from '~/components/mollecules/BaseNavbar.vue';
import Hero from '~/components/reminder-contact/Hero.vue';
import Intro from '~/components/reminder-contact/Intro.vue';
import Contact from '~/components/reminder-contact/Contact';
import Footer from '~/components/mollecules/Footer.vue';
export default {
  components: {
    BaseNavbar,
    Hero,
    Intro,
    Contact,
    Footer,
  },
  data() {
    return {
      navMenu: [
        {
          label: 'Reminder',
          tag: 'reminder',
        },
        {
          label: 'Contact Info',
          tag: 'contact',
        },
      ],
    };
  },
};
</script>
