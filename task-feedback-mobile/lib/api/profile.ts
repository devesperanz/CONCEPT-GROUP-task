import apiClient from "../client";
import { CreateProfileRequest, Profile, UpdateProfileRequest } from "../types/profile";

const endpoint = "profile";

const getAllProfile = async (): Promise<Profile[]> => {
  const response = await apiClient.get<Profile[]>(`${endpoint}/profiles`);
  return response.data;
};

const getSingleProfile = async (id: string): Promise<Profile> => {
  const response = await apiClient.get<Profile>(`${endpoint}/profiles/${id}`);
  return response.data;
};

const updateProfile = async (id: string, body: UpdateProfileRequest): Promise<Profile> => {
  const response = await apiClient.put<Profile>(`${endpoint}/profiles/${id}`, body);
  return response.data;
};

const createNewProfile = async (body: CreateProfileRequest): Promise<Profile> => {
  const response = await apiClient.post<Profile>(`${endpoint}/profiles`, body);
  return response.data;
};

const deleteProfile = async (id: string): Promise<void> => {
  const response = await apiClient.delete(`${endpoint}/profiles/${id}`);
  return response.data;
};

export { createNewProfile, deleteProfile, getAllProfile, getSingleProfile, updateProfile };
