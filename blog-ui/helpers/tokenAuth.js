import moment from "moment";
import { useCookieHandler } from "~/composables/useCookieHandler";

const { setCookie, getCookie, removeCookie } = useCookieHandler();

export const setToken = ({ accessToken, refreshToken, exp }) => {
  try {
    moment.locale("id");
    const dateExpires = moment().add(exp, "second").toISOString();

    setCookie("ATS", accessToken, { path: "/", maxAge: 3600 * 24 * 90 });
    setCookie("RTS", refreshToken, { path: "/", maxAge: 3600 * 24 * 90 });
    setCookie("ETS", dateExpires, { path: "/", maxAge: 3600 * 24 * 90 });
  } catch (error) {
    console.error("Error setting token:", error);
  }
};

export const removeToken = () => {
  removeCookie("ATS");
  removeCookie("RTS");
  removeCookie("ETS");
  removeCookie("uid");
  removeCookie("customerUid");
  removeCookie("username");
  removeCookie("email");
  removeCookie("avatar");
  removeCookie("deviceId");
};

export const setUid = (uid) => {
  try {
    setCookie("uid", uid, { path: "/", maxAge: 3600 * 24 * 90 });
  } catch (error) {
    console.error("Error setting UID:", error);
  }
};

export const setUsername = (username) => {
  try {
    setCookie("username", username, { path: "/", maxAge: 3600 * 24 * 90 });
  } catch (error) {
    console.error("Error setting username:", error);
  }
};

export const setCustomerUid = (customerUid) => {
  try {
    setCookie("customerUid", customerUid, {
      path: "/",
      maxAge: 3600 * 24 * 90,
    });
  } catch (error) {
    console.error("Error setting customerUid:", error);
  }
};

export const setEmail = (email) => {
  try {
    setCookie("email", email, { path: "/", maxAge: 3600 * 24 * 90 });
  } catch (error) {
    console.error("Error setting email:", error);
  }
};

export const setAvatar = (avatar) => {
  try {
    setCookie("avatar", avatar, { path: "/", maxAge: 3600 * 24 * 90 });
  } catch (error) {
    console.error("Error setting avatar:", error);
  }
};

export const setDeviceId = (deviceId) => {
  try {
    setCookie("deviceId", deviceId, { path: "/", maxAge: 3600 * 24 * 90 });
  } catch (error) {
    console.error("Error setting deviceId:", error);
  }
};
