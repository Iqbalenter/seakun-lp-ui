<script lang="ts" setup>
definePageMeta({
  layout: "test-layout",
});

const route = useRoute();
const isLoading = ref(true);

const data = ref(null);

onMounted(() => {
  const { status, customer, takjil } = route.query;
  if (status && customer && takjil) {
    setStatusChallenge({ status, customer, takjil });
  }
});

async function setStatusChallenge(data: any) {
  try {
    isLoading.value = true;
    const setStatusRes = await useSetChallengeStatus(data);
    data.value = setStatusRes;
  } catch (error) {
    console.log({ error });
  } finally {
    isLoading.value = false;
  }
}
</script>

<template>
  <div class="p-20">
    <section
      class="fixed gap-2 top-0 left-0 bottom-0 right-0 bg-black/40 flex justify-center items-center"
      v-if="isLoading"
    >
      <ISpinner class="text-[60px] text-white animate-spin" />
      <p class="text-[40px] font-bold text-white">Loading...</p>
    </section>
  </div>
</template>
