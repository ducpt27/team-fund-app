import { findMessageError } from "@/helpers/findMessageError";
import AsyncStorage from "@react-native-async-storage/async-storage";
import axios, {
  AxiosError,
  AxiosRequestConfig,
  InternalAxiosRequestConfig,
} from "axios";
import Constants from "expo-constants";
import qs from "qs";
import Toast from "react-native-toast-message";
import { processTrimObjectAndConvertDayJs } from "../helpers/object";

export const STORAGE_KEYS = {
  accessToken: "auth.accessToken",
  refreshToken: "auth.refreshToken",
  lastLoginAt: "auth.lastLoginAt",
} as const;

const baseURL =
  (Constants?.expoConfig?.extra as { apiUrl?: string })?.apiUrl ??
  "http://api-test.taxnet.pro";

export type OnUnauthorized = () => void;
let onUnauthorized: OnUnauthorized | null = null;
export const setOnUnauthorized = (fn: OnUnauthorized | null) => {
  onUnauthorized = fn;
};

export const axiosInstance = axios.create({
  baseURL,
  timeout: 15_000,
  paramsSerializer: (params) =>
    qs.stringify(params, {
      encodeDotInKeys: true,
      arrayFormat: "indices",
      allowDots: true,
    }),
});

declare module "axios" {
  export interface AxiosRequestConfig {
    hiddenProgress?: boolean;
    hiddenToastError?: boolean;
    allowSpacing?: boolean;
    _retry?: boolean;
  }
}

let isRefreshing = false;
let refreshSubscribers: ((token: string) => void)[] = [];

const subscribeTokenRefresh = (cb: (token: string) => void) => {
  refreshSubscribers.push(cb);
};
const onRefreshed = (token: string) => {
  refreshSubscribers.forEach((cb) => cb(token));
  refreshSubscribers = [];
};

const getAccessToken = async () =>
  AsyncStorage.getItem(STORAGE_KEYS.accessToken);
const getRefreshToken = async () =>
  AsyncStorage.getItem(STORAGE_KEYS.refreshToken);

const setTokens = async (accessToken: string, refreshToken?: string) => {
  await AsyncStorage.setItem(STORAGE_KEYS.accessToken, accessToken);
  if (refreshToken) {
    await AsyncStorage.setItem(STORAGE_KEYS.refreshToken, refreshToken);
  }
  await AsyncStorage.setItem(
    STORAGE_KEYS.lastLoginAt,
    new Date().toISOString()
  );
};

const clearTokens = async () => {
  await AsyncStorage.multiRemove([
    STORAGE_KEYS.accessToken,
    STORAGE_KEYS.refreshToken,
    STORAGE_KEYS.lastLoginAt,
  ]);
};

type RefreshResponse = {
  access_token: string;
  refresh_token?: {
    token: string;
    expires?: string | number | Date;
  };
};

export const refreshAccessToken = async (
  refreshToken: string
): Promise<RefreshResponse> => {
  const resp = await axios.post<RefreshResponse>(`${baseURL}/auth/refresh`, {
    refresh_token: refreshToken,
  });
  return resp.data;
};

axiosInstance.interceptors.request.use(
  async (config: InternalAxiosRequestConfig & AxiosRequestConfig) => {
    const token = await getAccessToken();
    if (token) {
      config.headers = {
        ...(config.headers || {}),
        Authorization: `Bearer ${token}`,
      } as any;
    }
    if (!config.allowSpacing && config.data) {
      config.data = processTrimObjectAndConvertDayJs(config.data);
    }
    if (!config.allowSpacing && config.params) {
      config.params = processTrimObjectAndConvertDayJs(config.params);
    }
    return config;
  }
);

axiosInstance.interceptors.response.use(
  (response) => {
    const data = (response as any)?.data;
    if (!response?.config?.hiddenToastError) {
      if (data?.message && typeof data?.message === "string") {
        Toast.show({
          type: "info",
          text1: data.message,
        });
      }
    }
    return response;
  },
  async (error: AxiosError) => {
    const data = error?.response?.data;
    const status = error?.response?.status;
    const originalRequest = error?.config as AxiosRequestConfig | undefined;

    if (!error?.config?.hiddenToastError) {
      const errorMessage = findMessageError(data) || data;
      if (errorMessage && typeof errorMessage === "string") {
        Toast.show({
          type: "error",
          text1: errorMessage,
        });
      }
    }

    if (status === 401 && originalRequest && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve) => {
          subscribeTokenRefresh((token: string) => {
            originalRequest.headers = {
              ...(originalRequest.headers || {}),
              Authorization: `Bearer ${token}`,
            };
            resolve(axiosInstance(originalRequest));
          });
        });
      }

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const rt = await getRefreshToken();
        if (!rt) throw new Error("Refresh token is empty");

        const refreshed = await refreshAccessToken(rt);
        const newAccess = refreshed.access_token;
        const newRefresh = refreshed.refresh_token?.token;

        if (!newAccess) throw new Error("Failed to refresh access token");

        await setTokens(newAccess, newRefresh);
        axiosInstance.defaults.headers.common.Authorization = `Bearer ${newAccess}`;
        originalRequest.headers = {
          ...(originalRequest.headers || {}),
          Authorization: `Bearer ${newAccess}`,
        };
        onRefreshed(newAccess);
        return axiosInstance(originalRequest);
      } catch (refreshErr) {
        await clearTokens();
        if (onUnauthorized) onUnauthorized();
        return Promise.reject(refreshErr);
      } finally {
        isRefreshing = false;
      }
    }

    if (!originalRequest?.hiddenToastError) {
      const data = (error?.response?.data ?? error?.message) as any;
      const message =
        (typeof data === "string" && data) ||
        (typeof data?.message === "string" && data.message) ||
        (typeof (data?.error?.message ?? data?.error) === "string" &&
          (data?.error?.message ?? data?.error)) ||
        "Đã có lỗi xảy ra";
      // TODO: show toast if needed
      void message;
    }

    return Promise.reject(error);
  }
);
