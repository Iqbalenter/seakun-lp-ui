import { parse, serialize } from "cookie";

export function useCookieHandler() {
  const setCookie = (name, value, options = {}) => {
    const cookie = serialize(name, String(value), options);
    document.cookie = cookie;
  };

  const getCookie = (name) => {
    if (process.server) return null;
    const cookies = parse(document.cookie);
    return cookies[name] || null;
  };

  const isLoggedIn = () => {
    return !!getCookie("ATS");
  };
  const getAvatar = () => {
    return getCookie("avatar");
  };

  const removeCookie = (name) => {
    if (process.client) {
      document.cookie = serialize(name, "", { maxAge: -1 });
    }
  };
  return { setCookie, getCookie, isLoggedIn, removeCookie, getAvatar };
}
