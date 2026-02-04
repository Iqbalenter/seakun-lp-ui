import { API_MASTER_URL } from "~/constants/api.ts";
import { httpRequestAuth } from "~/helpers/httpRequst";

export const useGetCustomerLogs = async function (params) {
  try {
    const endpoint = API_MASTER_URL("/customer/event/ramadan/log");
    const { serviceApi } = httpRequestAuth(endpoint);
    const data = await serviceApi("");
    return data;
  } catch (error) {
    console.error({ error });
  }
};

export const useCollectTakjil = async function ({ type, payload }) {
  try {
    const endpoint = API_MASTER_URL(`/customer/event/ramadan/collect/${type}`);
    const { serviceApi } = httpRequestAuth(endpoint);
    const collectRes = await serviceApi("", {
      method: "POST",
      body: payload,
    });
    if (collectRes.meta.code === 200) {
      const { data } = collectRes;
      return data.takjil;
    }
  } catch (error) {
    console.error({ error });
  }
};
export const useSubmitChallenge = async function (payload) {
  const { toastSuccess, toastError } = useToast();
  try {
    const endpoint = API_MASTER_URL("/customer/event/ramadan/challenge/submit");
    const { serviceApi } = httpRequestAuth(endpoint);
    const submitRes = await serviceApi("", {
      method: "POST",
      body: payload,
    });
    if (submitRes.meta.code === 200) {
      toastSuccess("Challenge berhasil disubmit");
      return submitRes.meta.code === 200;
    }
  } catch (error) {
    toastError("Oops! Something went wrong.");
    console.error({ error });
  }
};

export const useSetChallengeStatus = async ({ status, customer, takjil }) => {
  const { toastSuccess, toastError } = useToast();
  try {
    const endpoint = API_MASTER_URL(
      `/customer/event/ramadan/challenge/${status}`
    );
    const { serviceApi } = httpRequestAuth(endpoint);
    const data = await serviceApi("", {
      method: "POST",
      body: { uid: customer, takjil },
    });
    if (data.meta.code === 200) {
      const notif =
        status == "reject" ? "Successfully Rejected" : "Successfully Approved";
      toastSuccess(notif);

      return data;
    }
  } catch (error) {
    toastError(error);
    console.log({ error });
  }
};
