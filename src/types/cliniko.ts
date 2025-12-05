export interface ClinikoPhoneNumber {
  number: string;
  phone_type: string;
}

export interface ClinikoPatient {
  id: string; // Cliniko uses string IDs
  first_name: string;
  last_name: string;
  label: string;
  email: string | null;
  patient_phone_numbers: ClinikoPhoneNumber[];
  date_of_birth: string | null;
  sex: string | null;
  address_1: string | null;
  address_2: string | null;
  address_3: string | null;
  city: string | null;
  state: string | null;
  post_code: string | null;
  country: string | null;
  created_at: string;
  updated_at: string;
}

export interface ClinikoPatientCase {
  id: string;
  patient_id: string;
  name: string;
  closed: boolean;
  closed_at: string | null; // Date when the case was closed
  notes: string | null;
  issue_date: string | null;
  expiry_date: string | null;
  max_sessions: number | null;
  created_at: string;
  updated_at: string;
  referral: boolean;
  attendee_ids: string[];
}

export interface ClinikoApiResponse<T> {
  data: T;
  total_entries?: number;
  links?: {
    next?: string;
    self?: string;
  };
}

export interface ClinikoError {
  message: string;
  status?: number;
}
