import axios from "axios";
const url =
  import.meta.env.VITE_BASE_URL ||
  (() => {
    throw new Error("URL not found");
  })();
const api = axios.create({
  baseURL: url,
  withCredentials: true,
});

export const login = async (email: string, password: string) => {
  const res = await api.post("/auth/login", { email, password });
  return res.data;
};
