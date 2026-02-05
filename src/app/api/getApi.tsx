import type { ApplicationResponse, ServiceResponse } from "../types/jobTypes";
import api from "./axiosInstance";

export const getAllServices = async (): Promise<ServiceResponse> => {
  const data = await api.get<ServiceResponse>("service/view");
  return data as unknown as ServiceResponse;
};

export const getApplication = async (token?: string): Promise<ApplicationResponse> => {

  const data = await api.post<ApplicationResponse>("application/view", {}, {
    headers: {
      Authorization: `Bearer ${token}`
    }
  });
  return data as unknown as ApplicationResponse;
};

