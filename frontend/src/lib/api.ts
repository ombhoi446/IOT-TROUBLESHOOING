import axios from "axios";

const API_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:8000";

export const api = axios.create({
  baseURL: API_URL,
  headers: { "Content-Type": "application/json" },
  timeout: 30000,
});

api.interceptors.request.use((config) => {
  if (typeof window !== "undefined") {
    const token = localStorage.getItem("access_token");
    if (token) config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

api.interceptors.response.use(
  (res) => res,
  async (error) => {
    if (error.response?.status === 401) {
      if (typeof window !== "undefined") {
        localStorage.removeItem("access_token");
        window.location.href = "/login";
      }
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const authApi = {
  register: (data: { username: string; email: string; password: string }) =>
    api.post("/auth/register", data),
  login: (data: { email: string; password: string }) =>
    api.post("/auth/login", data),
  logout: () => api.post("/auth/logout"),
  profile: () => api.get("/auth/profile"),
  refreshToken: () => api.post("/auth/refresh-token"),
};

// Chat APIs
export const chatApi = {
  sendMessage: (data: { message: string; session_id?: string }) =>
    api.post("/chat", data),
  getHistory: (session_id: string) =>
    api.get(`/chat/history/${session_id}`),
  getSessions: () => api.get("/chat/sessions"),
  deleteSession: (session_id: string) =>
    api.delete(`/chat/session/${session_id}`),
};

// Device APIs
export const deviceApi = {
  getDevices: () => api.get("/devices"),
  getDevice: (id: string) => api.get(`/device/${id}`),
  diagnose: (data: { device_id: string; issue: string }) =>
    api.post("/diagnose", data),
  firmwareCheck: (data: { device_id: string }) =>
    api.post("/firmware-check", data),
  compatibility: (data: { device_ids: string[] }) =>
    api.post("/compatibility", data),
  networkTest: (data: { device_id: string }) =>
    api.post("/network-test", data),
};

// Knowledge Base APIs
export const knowledgeApi = {
  uploadDocument: (formData: FormData) =>
    api.post("/upload-document", formData, {
      headers: { "Content-Type": "multipart/form-data" },
    }),
  getDocuments: () => api.get("/documents"),
  deleteDocument: (id: string) => api.delete(`/documents/${id}`),
  vectorize: () => api.post("/vectorize"),
  search: (query: string) => api.get(`/search?q=${encodeURIComponent(query)}`),
};

// Admin APIs
export const adminApi = {
  getDashboard: () => api.get("/admin/dashboard"),
  getAnalytics: () => api.get("/admin/analytics"),
  getLogs: () => api.get("/admin/logs"),
  getUsers: () => api.get("/admin/users"),
};
