import axios from 'axios';
import { API_CLIENT_URL } from '../config';

export const apiClient = axios.create({
  baseURL: API_CLIENT_URL,
  timeout: 10000,
});

// Optional interceptors
apiClient.interceptors.request.use(config => {
  // attach token here
  return config;
});
