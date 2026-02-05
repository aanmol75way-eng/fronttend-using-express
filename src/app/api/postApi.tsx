import { useSelector } from "react-redux";
import type { ApplicationFormData } from "../types/applicationFormSchema";
import type { LoginForm, RegisterForm } from "../types/registerTypes";
import api from "./axiosInstance";
import type { RootState } from "../redux/store/store";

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
export const applyServicesApi = async (data?: ApplicationFormData, id?: string) => {
  let token = useSelector((store: RootState) => store.user.token)
  console.log(token)
  console.log(id)
  return api.post(`application/create/${id}`, data, {
    headers: {
      authorization: `Bearer ${token}`,
    }
  });
};
