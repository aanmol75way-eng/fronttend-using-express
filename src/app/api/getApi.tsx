import type { JobResponse } from "../types/jobTypes";
import api from "./axiosInstance";

// Note: axiosInstance has an interceptor that returns response.data,
// so api.get resolves to the typed response body (JobResponse).
export const getAllJobs = async (): Promise<JobResponse> => {
  const data = await api.get<JobResponse>("home/jobview");
  // axios instance response type may be AxiosResponse<JobResponse> or JobResponse depending on interceptor.
  // Normalize typing by coercing to JobResponse.
  return data as unknown as JobResponse;
};
