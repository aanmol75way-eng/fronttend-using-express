export interface Service {
  _id: string;
  serviceType: string;
  serviceName: string;
  serviceDescription: string;
  createdAt: string;
  updatedAt: string;
}

export interface ServiceResponse {
  status: boolean;
  data: Service[];
}


export interface Application {
  _id: string;
  userName: string;
  userEmail: string;
  serviceId: Service;
  bugStatus: boolean;
  createdAt: string;
  updatedAt: string;
}
export interface ApplicationResponse {
  status: boolean;
  data: Application[];
} 
