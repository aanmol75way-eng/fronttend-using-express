import type { LoginForm, RegisterForm } from "../types/registerTypes";
import api from "./axiosInstance";

export const registerApi = async (data?: RegisterForm) => {
  return api.post("userauth/register", data);
};
export const verifyEmailApi = async (token: string) => {
  return api.get(`/userauth/verify-email/${token}`);
};
export const loginApi = async (data?: LoginForm) => {
  console.log(data);
  return api.post("userauth/login", data);
};
