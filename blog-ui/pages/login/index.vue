<template>
  <div class="w-full min-h-screen hero-login pt-[36px] lg:pt-0">
    <nuxt-link
      class="hidden lg:block absolute z-10 top-[50px] left-[160px]"
      to="/"
    >
      <img
        class="w-[163px] h-[40px]"
        src="/images/icons/logo.svg"
        alt="logo seakun"
      />
    </nuxt-link>
    <div class="lg:hidden relative z-40 pl-4">
      <nuxt-link to="/">
        <img
          src="/images/icons/ph_arrow-up-bold.svg"
          alt="back"
          class="w-[20px] h-[20px]"
        />
      </nuxt-link>
    </div>
    <main class="container !px-5 pb-4 lg:pb-0 mt-4 lg:mt-0">
      <div
        class="lg:mt-0 lg:fixed z-40 top-[72px] lg:top-[110px] lg:left-1/2 lg:-translate-x-1/2 bg-white pt-1 lg:pt-[20px] pb-[29px] lg:pb-[20px] px-[3px] lg:px-[30px] lg:pt- rounded-[12px] mx-auto w-full sm:max-w-[518px]"
      >
        <img
          src="/images/icons/header-login-mobile.svg"
          alt="login"
          class="w-full object-contain lg:hidden rounded-lg"
        />
        <div class="px-[17px] lg:px-0">
          <h1
            class="text-[16px] lg:text-[26px] font-bold text-[#08A081] pt-4 lg:pt-0 lg:pl-0 title-font"
          >
            Login
          </h1>
          <p
            class="text-[14px] lg:text-[16px] text-[#474747] font-normal dm-sans pt-1 lg:pt-0 lg:pl-0 mt-1 lg:mt-2"
          >
            Belum punya akun?
            <a
              href="https://seakun.id/register"
              rel="noopener noreferrer"
              class="cursor-pointer text-[#08A081] hover:opacity-70 underline underline-offset-2 relative z-40"
            >
              Daftar
            </a>
          </p>

          <form class="mt-4 lg:mt-7 lg:px-0 relative" @submit.prevent="submit">
            <label
              for="email"
              class="text-[#2D2D2D] !text-sm !lg:text-base dm-sans pb-2 block font-normal"
            >
              Email
            </label>
            <input
              v-model="email"
              id="email"
              name="email"
              placeholder="Masukkan email"
              class="border w-full p-4 text-sm lg:text-base rounded-lg gap-8 h-[42px] lg:h-[46px]"
              @keyup="validationForm('email')"
            />
            <p v-if="errorForm.login.isError" class="text-red-500 text-sm">
              {{ errorForm.login.message }}
            </p>
            <p v-if="errorForm.email.isError" class="text-red-500 text-sm">
              {{ errorForm.email.message }}
            </p>

            <label
              for="password"
              class="text-[#2D2D2D] !text-sm !lg:text-base dm-sans mt-4 mb-2 block font-normal"
            >
              Password
            </label>
            <div class="relative h-[42px]">
              <input
                :type="showPassword ? 'text' : 'password'"
                v-model="password"
                id="password"
                name="password"
                placeholder="Masukkan password kamu disini"
                class="border w-full p-4 rounded-lg text-sm lg:text-base gap-8 h-[42px] lg:h-[46px]"
                @keyup="validationForm('password')"
              />
              <span
                class="absolute inset-y-0 right-2 flex items-center cursor-pointer"
                @click="toggleShowPassword"
              >
                <img
                  :src="
                    showPassword
                      ? '/images/icons/eye-close-up.svg'
                      : '/images/icons/eye-slash.svg'
                  "
                  alt="hide"
                  class="w-6 h-6"
                />
              </span>
            </div>
            <p v-if="errorForm.password.isError" class="text-red-500 text-sm">
              {{ errorForm.password.message }}
            </p>
            <div
              class="mt-5 lg:mt-4 flex gap-[12px] justify-between items-center dm-sans text-sm lg:text-base"
            >
              <section class="flex gap-2 lg:gap- items-center">
                <input
                  type="checkbox"
                  v-model="isRememberMe"
                  id="rememberMe"
                  class="lg:w-6 lg:h-6 w-4 h-4"
                />
                <label
                  for="rememberMe"
                  class="text-[#2D2D2D] font-normal font-main"
                  >Ingatkan saya</label
                >
              </section>
              <p
                class="text-[#25BCAF] cursor-pointer font-normal font-main"
                @click="onClickForgetPassword"
              >
                Lupa password?
              </p>
            </div>
            <button
              :disabled="isLoading"
              @click="onClickLogin"
              class="bg-[#08A081] text-white w-full !h-[42px] lg:!h-[54px] text-sm lg:text-base font-bold mt-7 lg:mt-[44px] dm-sans rounded-lg"
            >
              <span v-if="isLoading">Loading...</span>
              <span v-else>Login</span>
            </button>
          </form>
        </div>
      </div>
    </main>
  </div>
</template>

<script setup>
definePageMeta({
  layout: false,
});

import { API_AUTH_URL, API_MASTER_URL } from "~/constants/api";

import { httpRequest, httpRequestAuth } from "~/helpers/httpRequst";
import {
  setToken,
  setAvatar,
  setCustomerUid,
  setDeviceId,
  setEmail,
  setUid,
  setUsername,
} from "~/helpers/tokenAuth";
const { isLoggedIn } = useCookieHandler();
const route = useRoute();
const router = useRouter();
const isUserLoggedIn = ref(false);
useHead({
  title: `Blog Seakun | Login`,
});

const loginEndpoint = API_AUTH_URL("/customer/sign/in");
const email = ref("");
const password = ref("");
const isLoading = ref(false);
const isRememberMe = ref(false);
const showPassword = ref(false);
const errorForm = reactive({
  email: {
    isError: false,
    message: "",
  },
  password: {
    isError: false,
    message: "",
  },
  login: {
    isError: false,
    message: "",
  },
});
// onMounted(() => {
//   if (isLoggedIn()) {
//     router.push("/");
//   }
// });
const toggleShowPassword = () => {
  showPassword.value = !showPassword.value;
};
const validationForm = (input) => {
  let isValid = true;
  let errorTemp = {
    email: {
      isError: false,
      message: "",
    },
    password: {
      isError: false,
      message: "",
    },
  };

  if (input === "email" || !input) {
    if (!email.value) {
      errorTemp.email = {
        isError: true,
        message: "Email harus diisi",
      };
      isValid = false;
    } else if (!validateEmail(email.value)) {
      errorTemp.email = {
        isError: true,
        message: "Format email salah. cth: john@mail.com",
      };
      isValid = false;
    }
  }

  if (input === "password" || !input) {
    if (!password.value) {
      errorTemp.password = {
        isError: true,
        message: "Password harus diisi",
      };
      isValid = false;
    }
  }

  errorForm.email = errorTemp.email;
  errorForm.password = errorTemp.password;
  return isValid;
};

const validateEmail = (email) => {
  const re =
    /^(([^<>()[\]\\.,;:\s@"]+(\.[^<>()[\]\\.,;:\s@"]+)*)|(".+"))@((\[[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\.[0-9]{1,3}\])|(([a-zA-Z\-0-9]+\.)+[a-zA-Z]{2,}))$/;
  return re.test(String(email).toLowerCase());
};

const onClickForgetPassword = () => {
  window.location.href = "https://seakun.id/user/forget-password";
};

const onClickLogin = () => {
  if (validationForm()) {
    login();
  }
};

const login = async () => {
  isLoading.value = true;
  let errorTemp = {
    login: {
      isError: false,
      message: "",
    },
  };
  try {
    const timestamp = new Date().getTime();
    const response = await $fetch(loginEndpoint, {
      method: "POST",
      body: {
        email: email.value,
        password: password.value,
        deviceId: timestamp,
        deviceOs: "web",
        scope: "web",
      },
      headers: { "Content-Type": "application/json" },
    });
    const {
      accessToken,
      refreshToken,
      exp,
      uid,
      username,
      customerUid,
      avatar,
    } = response.data;

    // Set cookies
    setToken({ accessToken, refreshToken, exp });
    setUid(uid);
    setUsername(username);
    setCustomerUid(customerUid);
    setEmail(email.value);
    setAvatar(avatar);
    setDeviceId(timestamp);

    if (isRememberMe) {
      setLocalStorageLoginData();
    } else {
      localStorage.removeItem("login_data");
    }

    const fromPage = route.query.from;

    if (fromPage) {
      router.push(`/${fromPage}`);
    } else {
      router.push({ path: "/" });
    }
  } catch (error) {
    console.error(error);
    errorTemp.login = {
      isError: true,
      message: "Email atau password salah",
    };
    errorForm.login = errorTemp.login;
  }
  isLoading.value = false;
};

const setLocalStorageLoginData = () => {
  const dataLogin = {
    email: email.value,
    password: password.value,
    isRememberMe: isRememberMe.value,
  };
  localStorage.setItem("login_data", JSON.stringify(dataLogin));
};
</script>

<style>
@media only screen and (max-width: 1020px) {
  .hero-login {
    background-color: #c7f5ec;
    position: relative;
    z-index: 0;
  }
  .hero-login::before {
    content: "";
    background-image: url("/images/icons/bg-login-mobile.webp");
    background-size: cover;
    position: absolute;
    top: 0px;
    right: 0px;
    bottom: 0px;
    left: 0px;
    opacity: 0.3;
  }
}
@media only screen and (min-width: 1024px) {
  .hero-login {
    background-image: url("/images/icons/bg-login.webp");
    background-size: cover;
  }
}
</style>
