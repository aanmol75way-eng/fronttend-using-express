export interface Job {
  _id: string;
  companyImage: string;
  companyName: string;
  jobSkill: string[];
  jobRole: string;
  jobStatus: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface JobResponse {
  success: boolean;
  count: number;
  data: Job[];
}
