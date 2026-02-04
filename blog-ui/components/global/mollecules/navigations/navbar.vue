<script setup>
import { API_MASTER_URL, API_AUTH_URL } from "~/constants/api";
import { useDebounce } from "~/helpers/hook";

import { removeToken } from "~/helpers/tokenAuth";
import { httpRequestAuth } from "~/helpers/httpRequst";

const { isLoggedIn, removeCookie, getAvatar, getCookie } = useCookieHandler();
const isUserLoggedIn = ref(false);
const showLogOut = ref(false);
const avatar = ref("");
const route = useRoute();
const router = useRouter();
const isWebView = useIsWebView();

onMounted(() => {
  isUserLoggedIn.value = isLoggedIn();
  avatar.value = getAvatar() ? getAvatar() : "default";
});
const logout = async () => {
  try {
    const deviceId = getCookie("deviceId");
    const deviceOs = getCookie("deviceOs");
    const logOut = API_AUTH_URL("/customer/sign/out");

    const { serviceApi } = httpRequestAuth(logOut);
    const data = await serviceApi("", {
      method: "POST",
      body: { deviceId, deviceOs },
    });
    localStorage.removeItem("login_data");
    removeToken();
    router.push("/login");
  } catch (error) {
    console.error(error);
  }
};
const categoryBlogEndpoint = API_MASTER_URL("/customer/blog/category");

const categoryMenu = useCategoryMenu();

const searchBlog = useSearchBlog();
onMounted(async () => {
  if (categoryMenu.value.length == 1) {
    fetchKategoriList();
  }
});
const fetchKategoriList = async () => {
  const data = await $fetch(categoryBlogEndpoint);
  if (data) {
    const list = data.data.map(({ name, uid }) => ({ name, uid }));
    categoryMenu.value.push(...list);
  }
};

const categoryUid = ref("");

if (route?.query?.category) {
  categoryUid.value = route.query.category;
}

watch(
  () => route.query,
  () => {
    categoryUid.value = route.query.category;
  }
);

const tabClass = (menu) => {
  const activeTab =
    "text-primary font-extrabold after:content-[''] after:absolute after:bottom-0 after:inset-x-1 after:border-b-2 after:border-primary";
  if (menu.name == "Semua" && !categoryUid.value) {
    return activeTab;
  } else if (menu.uid === categoryUid.value) {
    return activeTab;
  }
};

const debouncedInput = useDebounce(
  (e) => (searchBlog.value = e.target.value),
  400
);

const handleLink = (uid) => {
  if (uid) {
    return `/?category=${uid}`;
  } else return "/";
};
</script>

<template>
  <nav class="title-font container py-3 md:pb-3" v-if="!isWebView">
    <div class="flex items-center justify-between pt-2">
      <!-- <NuxtLink to="/"><img src="/images/logo.png" /></NuxtLink> -->
      <NuxtLink to="https://seakun.id/" target="_blank">
        <I-Seakun class="!h-[36px] !w-[150px] cursor-pointer text-primary" />
      </NuxtLink>

      <div class="flex items-center gap-3 md:gap-4">
        <div class="relative w-full max-w-sm md:block">
          <input
            @input="debouncedInput"
            :value="searchBlog"
            type="text"
            id="search"
            class="w-full max-w-[120px] sm:max-w-none rounded-lg border border-gray-300 p-4 py-2 focus:border-primary focus:outline-none focus:ring-1 focus:ring-primary"
            placeholder="Search..."
          />
          <svg
            class="absolute right-3 top-3 h-5 w-5 text-mono"
            aria-hidden="true"
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 20 20"
          >
            <path
              stroke="currentColor"
              stroke-linecap="round"
              stroke-linejoin="round"
              stroke-width="2"
              d="m19 19-4-4m0-7A7 7 0 1 1 1 8a7 7 0 0 1 14 0Z"
            />
          </svg>
        </div>
        <div class="relative max-w-sm md:block py-2">
          <NuxtLink v-if="!isUserLoggedIn" to="/login">
            <div
              class="bg-[#08A081] text-white text-[12px] lg:text-base font-bold rounded-lg w-10 md:w-[80px] lg:w-[112px] h-10 flex justify-center items-center"
            >
              <img
                src="/images/icons/login.svg"
                alt="login"
                class="md:hidden w-[15px]"
              />
              <p class="hidden md:block md:text-sm lg:text-base">Login</p>
            </div>
          </NuxtLink>

          <div
            v-else
            @click="showLogOut = !showLogOut"
            role="button"
            class="w-[42px] h-[42px] rounded-full overflow-hidden border border-[#D8EDEE]"
          >
            <img :src="`/images/avatar/${avatar}.svg`" alt="profile" />
          </div>
          <div class="relative z-10 w-0 h-0">
            <div
              class="absolute top-0 right-0 z-[222] bg-white rounded-l-[8px] rounded-br-[8px] overflow-hidden shadow-md transition-all ease-in-out duration-200"
              :class="`${
                showLogOut
                  ? 'h-auto py-2 opacity-100 w-[100px] z-30 '
                  : 'h-0 w-0 opacity-0 '
              }`"
            >
              <div
                @click="logout"
                role="button"
                class="py-2 px-4 text-sm hover:bg-[#F4F9F8]"
              >
                Logout
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- List Menu -->
    <ul
      v-if="!searchBlog"
      class="flex w-full items-center gap-4 overflow-auto border-b border-gray-200 md:gap-5 hide-scrollbar md:mt-3"
    >
      <li v-for="(menu, index) in categoryMenu" :key="index">
        <NuxtLink :to="handleLink(menu.uid)">
          <p
            class="relative cursor-pointer whitespace-nowrap px-1 py-3 md:px-4 md:pb-5"
            :class="tabClass(menu)"
          >
            {{ menu.name }}
          </p>
        </NuxtLink>
      </li>
    </ul>
  </nav>
</template>
