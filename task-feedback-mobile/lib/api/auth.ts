import apiClient from "../client";
import { AuthResponse, LoginRequest, SignupRequest, User } from "../types/auth";

const endpoint = "auth";

const getUser = async (): Promise<User> => {
  const response = await apiClient.get<User>(`${endpoint}/me`);
  return response.data;
};

const signup = async (data: SignupRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>(`${endpoint}/register`, data);
  return response.data;
};

const login = async (data: LoginRequest): Promise<AuthResponse> => {
  const response = await apiClient.post<AuthResponse>(`${endpoint}/login`, data);
  return response.data;
};

const logout = async (): Promise<void> => {
  const response = await apiClient.post(`${endpoint}/logout`);
  return response.data;
};

export { getUser, login, logout, signup };
