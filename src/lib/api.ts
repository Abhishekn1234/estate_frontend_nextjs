import axios, {
  type InternalAxiosRequestConfig,
} from "axios";
import type { ApiEnvelope } from "@/types/api";
import { useAuthStore } from "@/store/authStore";
import { toast } from "@/store/toastStore";
import { clearSessionHint, setSessionHint } from "@/lib/sessionHint";

type RetryConfig = InternalAxiosRequestConfig & { _retry?: boolean };

function getApiBaseUrl(): string {
  const configuredUrl = process.env.NEXT_PUBLIC_API_URL?.trim();
  if (!configuredUrl && process.env.NODE_ENV === "production") {
    throw new Error("Set NEXT_PUBLIC_API_URL to the backend API URL before building for production.");
  }
  let url: URL;
  try {
    url = new URL(configuredUrl || "http://localhost:5000/api");
  } catch {
    throw new Error(
      "NEXT_PUBLIC_API_URL must be an absolute backend URL, for example http://localhost:5000/api.",
    );
  }
  if (url.protocol !== "http:" && url.protocol !== "https:") {
    throw new Error("NEXT_PUBLIC_API_URL must use HTTP or HTTPS.");
  }
  const path = url.pathname.replace(/\/+$/, "");

  if (!path || path === "/") {
    url.pathname = "/api";
  } else if (path !== "/api" && !path.endsWith("/api")) {
    url.pathname = `${path}/api`;
  } else {
    url.pathname = path;
  }

  return url.toString().replace(/\/+$/, "");
}

const api = axios.create({
  baseURL: getApiBaseUrl(),
  withCredentials: true,
  headers: { Accept: "application/json" },
});

let refreshRequest: Promise<string> | null = null;

export function refreshAccessToken(): Promise<string> {
  if (!refreshRequest) {
    const refreshUrl = `${api.defaults.baseURL}/auth/refresh`;
    refreshRequest = axios
      .post<ApiEnvelope<{ accessToken: string }>>(refreshUrl, undefined, {
        withCredentials: true,
        headers: { Accept: "application/json" },
      })
      .then((response) => {
        const accessToken = response.data?.data?.accessToken;
        if (
          response.data?.success !== true ||
          typeof accessToken !== "string" ||
          !accessToken
        ) {
          throw new Error(
            response.data?.message || "The refresh endpoint returned no access token.",
          );
        }
        setSessionHint();
        return accessToken;
      })
      .finally(() => {
        refreshRequest = null;
      });
  }

  return refreshRequest;
}

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = useAuthStore.getState().accessToken;
    if (token) config.headers.set("Authorization", `Bearer ${token}`);
  }
  return config;
});

api.interceptors.response.use(
  (response) => response,
  async (error: unknown) => {
    if (!axios.isAxiosError(error)) return Promise.reject(error);
    const originalRequest = error.config as RetryConfig | undefined;

    if (
      typeof window !== "undefined" &&
      originalRequest?._retry &&
      error.response?.status === 401
    ) {
      const hadSession = Boolean(useAuthStore.getState().accessToken);
      useAuthStore.getState().clearAuth();
      clearSessionHint();
      if (hadSession) {
        toast.error("Your session has expired", "Please sign in again to continue.");
        window.dispatchEvent(new Event("estatehub:auth-expired"));
      }
      return Promise.reject(error);
    }

    if (
      typeof window !== "undefined" &&
      originalRequest &&
      Boolean(useAuthStore.getState().accessToken) &&
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/login") &&
      !originalRequest.url?.includes("/auth/refresh") &&
      !originalRequest.url?.includes("/auth/register")
    ) {
      originalRequest._retry = true;

      try {
        const newToken = await refreshAccessToken();
        useAuthStore.getState().setAuth(newToken);
        originalRequest.headers.set("Authorization", `Bearer ${newToken}`);
        return api(originalRequest);
      } catch (refreshError) {
        const hadSession = Boolean(useAuthStore.getState().accessToken);
        useAuthStore.getState().clearAuth();
        clearSessionHint();
        if (hadSession) {
          toast.error("Your session has expired", "Please sign in again to continue.");
          window.dispatchEvent(new Event("estatehub:auth-expired"));
        }
        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  },
);

export default api;
