export interface Address {
  country: string;
  state: string;
  city: string;
  addressLine1: string;
  addressLine2?: string;
  addressLine3?: string;
  postalCode: string;
}

export interface CreateProfileRequest {
  firstName: string;
  lastName: string;
  address: Address;
  phone: string;
  userId: string;
}

export interface Profile {
  id: string;
  firstName: string;
  lastName: string;
  address: Address;
  phone: string;
  userId: string;
}

export interface UpdateProfileRequest {
  firstName?: string;
  lastName?: string;
  address?: Partial<Address>;
  phone?: string;
}
