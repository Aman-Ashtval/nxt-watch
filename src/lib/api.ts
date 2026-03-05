import axios, { type AxiosInstance } from "axios";
import Cookies from "js-cookie";

/**
 * CCBP APIs - same as original NxtWatch_V2 repo
 * https://github.com/Aman-Ashtval/NxtWatch_V2
 */
const API_BASE_URL = "https://apis.ccbp.in";

const JWT_COOKIE = "jwt_token";

/**
 * Get JWT from cookie (client-side only).
 * Used by axios interceptor and login redirect.
 */
function getJwtToken(): string | undefined {
  if (typeof document === "undefined") return undefined;
  return Cookies.get(JWT_COOKIE);
}

/**
 * Axios instance for CCBP API with base URL and auth.
 * - Adds Authorization: Bearer <jwt_token> from cookie on every request (except login).
 * - Use this for all authenticated endpoints (videos, trending, gaming, video by id).
 */
export const apiClient: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

apiClient.interceptors.request.use((config) => {
  const url = config.url ?? "";
  if (url.includes("/login")) {
    return config;
  }
  const token = getJwtToken();
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        Cookies.remove(JWT_COOKIE);
        window.location.href = "/login?from=" + encodeURIComponent(window.location.pathname);
      }
    }
    return Promise.reject(error);
  }
);

/**
 * API endpoint paths (same as NxtWatch_V2).
 */
export const api = {
  login: "/login",
  videos: (search = "") => `/videos/all?search=${encodeURIComponent(search)}`,
  trending: "/videos/trending",
  gaming: "/videos/gaming",
  videoById: (id: string) => `/videos/${id}`,
} as const;

/**
 * Login request (no auth header). Use axios directly so we don’t attach a token.
 */
export async function loginRequest(username: string, password: string) {
  const { data } = await axios.post<{ jwt_token: string }>(
    `${API_BASE_URL}${api.login}`,
    { username, password },
    { headers: { "Content-Type": "application/json" }, timeout: 15000 }
  );
  return data;
}
