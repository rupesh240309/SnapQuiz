import api from "./api";

export async function verifyBackendAuth() {
  const response = await api.get("/api/auth/me");
  return response.data;
}