import axios from "axios";
import { shallowRef } from "vue";

const api = axios.create({
  baseURL: process.env.VUE_APP_API_BASE_URL || "/api",
});
const key = "tgtg.session";
export const session = shallowRef(null);
let expiryTimer;

export function logout() {
  clearTimeout(expiryTimer);
  sessionStorage.removeItem(key);
  session.value = null;
}

function startSession(token) {
  const payload = token.split(".")[1].replace(/-/g, "+").replace(/_/g, "/");
  const { sub, role, exp } = JSON.parse(atob(payload));
  if (!sub || !role || !Number.isFinite(exp) || exp * 1000 <= Date.now()) {
    throw new Error("Invalid session");
  }
  clearTimeout(expiryTimer);
  sessionStorage.setItem(key, token);
  session.value = { token, userId: sub, role };
  expiryTimer = setTimeout(logout, exp * 1000 - Date.now());
}

const saved = sessionStorage.getItem(key);
if (saved) {
  try {
    startSession(saved);
  } catch {
    logout();
  }
}

export async function login(email, password) {
  const { data } = await api.post("/auth/token", { username: email, password });
  startSession(data.token);
}

export function register(body) {
  return api.post("/users", body);
}

export async function accountRequest(method, path, body) {
  const token = session.value?.token;
  if (!token) throw new Error("Please log in again.");
  try {
    const response = await api.request({
      method,
      url: path,
      data: body,
      headers: { Authorization: `Bearer ${token}` },
    });
    return response.data;
  } catch (error) {
    if (error.response?.status === 401 && session.value?.token === token)
      logout();
    throw error;
  }
}

export function errorMessage(error) {
  const messages = {
    400: "Check the details you entered.",
    401: "Check your email and password and log in again.",
    403: "You do not have permission for this action.",
    404: "This account could not be found.",
    409: "This email address is already in use.",
  };
  return (
    messages[error.response?.status] || "The request failed. Please try again."
  );
}
