import { removeToken, setToken } from "~/helpers/tokenAuth";
import { API_AUTH_URL } from "~/constants/api.ts";
import { useCookieHandler } from "~/composables/useCookieHandler";

export const httpRequest = function (url) {
  const serviceApi = async (endpoint, options = {}) => {
    const config = {
      method: options.method || "GET",
      headers: {
        "Content-Type": "application/json",
        ...(options.headers || {}),
      },
      body: options.body ? JSON.stringify(options.body) : null,
      signal: options.signal,
    };
    try {
      const response = await fetch(`${url}${endpoint}`, config);
      if (!response.ok) {
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Fetch error:", error);
      throw error;
    }
  };
  return {
    serviceApi,
  };
};

export const httpRequestAuth = function (url) {
  const { getCookie, setCookie, removeCookie } = useCookieHandler();
  const serviceApi = async (endpoint, options = {}) => {
    const token = getCookie("ATS");
    const isFormData = options.body instanceof FormData;
    const config = {
      method: options.method || "GET",
      headers: {
        ...(isFormData ? {} : { "Content-Type": "application/json" }),
        "Access-Control-Requested-Token": token || "",
        ...(options.headers || {}),
      },
      body: isFormData ? options.body : JSON.stringify(options.body),
      signal: options.signal,
    };

    try {
      const response = await fetch(`${url}${endpoint}`, config);

      if (!response.ok) {
        if (response.status === 401) {
          const rToken = getCookie("RTS");
          const getRefreshToken = await fetchRefreshToken(rToken);
          if (getRefreshToken) {
            setToken(getRefreshToken);
            config.headers["Access-Control-Requested-Token"] =
              getRefreshToken.accessToken;
            const retryResponse = await fetch(`${url}${endpoint}`, config);
            if (!retryResponse.ok) {
              throw new Error(`HTTP error! Status: ${retryResponse.status}`);
            }
            return await retryResponse.json();
          } else {
            removeToken();
            window.location.replace("/login");
          }
        }
        throw new Error(`HTTP error! Status: ${response.status}`);
      }
      return await response.json();
    } catch (error) {
      console.error("Fetch error:", error);
      throw error;
    }
  };

  return {
    serviceApi,
  };
};

const fetchRefreshToken = async (refreshToken) => {
  try {
    const response = await fetch(API_AUTH_URL("/customer/token/refresh"), {
      headers: {
        "Access-Control-Requested-Rtoken": `${refreshToken}`,
      },
    });
    const data = await response.json();
    if (data?.data) {
      return data.data;
    }
  } catch (error) {
    console.error("Fetch refresh token error:", error);
  }
};
