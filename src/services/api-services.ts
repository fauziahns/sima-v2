import { ApiResponseType } from '@/types/api-response';
import axios, { AxiosRequestConfig } from 'axios'

export const apiClient = axios.create({
  baseURL: import.meta.env.VITE_API_URL,
  // withCredentials: true, 
  // withXSRFToken: true
})


export const apiService = {
  get: async <T>(endpoint: string, config: AxiosRequestConfig = {}): Promise<ApiResponseType<T>> => {
    const response = await apiClient.get<ApiResponseType<T>>(endpoint, config);
    return response.data;
  },
  post: async <T, U>(endpoint: string, data: U, headers: Record<string, string> = {}): Promise<ApiResponseType<T>> => {
    const response = await apiClient.post<ApiResponseType<T>>(endpoint, data, { 
      headers });
    return response.data;
  },

  put: async <T, U>(endpoint: string, data: U, headers: Record<string, string> = {}): Promise<ApiResponseType<T>> => {
    let payload;

    if (data instanceof FormData) {
      data.append('_method', 'PUT');
      payload = data;
    } else {
      payload = {
        _method: 'PUT',
        ...data
      };
    }

    const response = await apiClient.post<ApiResponseType<T>>(endpoint, payload, { headers });
    return response.data;
  },
  
  patch: async <T, U>(endpoint: string, data: U, headers: Record<string, string> = {}): Promise<ApiResponseType<T>> => {
    let payload;

    if (data instanceof FormData) {
      data.append('_method', 'PATCH');
      payload = data;
    } else {
      payload = {
        _method: 'PATCH',
        ...data
      };
    }
    
    const response = await apiClient.post<ApiResponseType<T>>(endpoint, payload, { headers });
    return response.data
  },

  patchProfile: async <T>(endpoint: string, formData: FormData, headers: Record<string, string>): Promise<ApiResponseType<T>> => {
    const response = await apiClient.patch<ApiResponseType<T>>(endpoint, formData, {
      headers
    });
    return response.data;
  },
  
  patchAbsen: async <T, U>(endpoint: string, data: U, headers: Record<string, string> = {}): Promise<ApiResponseType<T>> => {
    let payload;
    let finalHeaders = headers;
  
    if (data instanceof FormData) {
      data.append('_method', 'PATCH');
      payload = data;
      finalHeaders = {}; 
    } else {
      payload = {
        _method: 'PATCH',
        ...data
      };
  
      finalHeaders = {
        'Content-Type': 'application/json',
        ...headers
      };
    }
  
    const response = await apiClient.post<ApiResponseType<T>>(endpoint, payload, { headers: finalHeaders });
    return response.data
  },
  

  patchFormData: async <T>(endpoint: string, data: Record<string, any>): Promise<ApiResponseType<T>> => {
    let body: FormData | Record<string, any> = data;
  
    const hasFile = Object.values(data).some((val) => val instanceof File || val instanceof Blob);
  
    if (hasFile) {
      const formData = new FormData();
      formData.append('_method', 'PATCH');
      for (const key in data) {
        formData.append(key, data[key]);
      }
      body = formData;
    }
  
    const response = await apiClient.post<ApiResponseType<T>>(endpoint, body, {
      headers: hasFile ? { 'Content-Type': 'multipart/form-data' } : undefined,
    });
  
    return response.data;
  },
  
  
  delete: async (endpoint: string, data?: any): Promise<ApiResponseType<null>> => {
    const response = await apiClient.delete<ApiResponseType<null>>(endpoint, {
      data,
    });
  
    return response.data;
  },
  
}
