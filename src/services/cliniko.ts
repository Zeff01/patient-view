import { ClinikoPatient, ClinikoPatientCase, ClinikoError } from '@/types/cliniko';

const CLINIKO_API_KEY = process.env.CLINIKO_API_KEY;
const CLINIKO_SHARD = process.env.CLINIKO_SHARD;
const BASE_URL = `https://api.${CLINIKO_SHARD}.cliniko.com/v1`;

class ClinikoApiError extends Error {
  status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ClinikoApiError';
    this.status = status;
  }
}

async function makeClinikoRequest<T>(endpoint: string): Promise<T> {
  if (!CLINIKO_API_KEY || !CLINIKO_SHARD) {
    throw new ClinikoApiError('Cliniko API credentials not configured', 500);
  }

  const url = `${BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      method: 'GET',
      headers: {
        'Authorization': `Basic ${Buffer.from(CLINIKO_API_KEY + ':').toString('base64')}`,
        'Accept': 'application/json',
        'User-Agent': 'PatientView/1.0',
      },
    });

    if (!response.ok) {
      if (response.status === 429) {
        throw new ClinikoApiError('Rate limit exceeded. Please try again later.', 429);
      }

      if (response.status === 401) {
        throw new ClinikoApiError('Invalid API key or unauthorized access', 401);
      }

      throw new ClinikoApiError(
        `API request failed: ${response.statusText}`,
        response.status
      );
    }

    const data = await response.json();
    return data;
  } catch (error) {
    if (error instanceof ClinikoApiError) {
      throw error;
    }

    throw new ClinikoApiError(
      'Failed to connect to Cliniko API',
      500
    );
  }
}

export async function getPatients(): Promise<ClinikoPatient[]> {
  const response = await makeClinikoRequest<{ patients: ClinikoPatient[] }>('/patients?per_page=100');
  return response.patients || [];
}

export async function getPatientCases(patientId: string): Promise<ClinikoPatientCase[]> {
  const response = await makeClinikoRequest<{ patient_cases: ClinikoPatientCase[] }>(
    `/patient_cases?q[]=patient_id:=${patientId}`
  );
  return response.patient_cases || [];
}

export function formatClinikoError(error: unknown): ClinikoError {
  if (error instanceof ClinikoApiError) {
    return {
      message: error.message,
      status: error.status,
    };
  }

  return {
    message: 'An unexpected error occurred',
    status: 500,
  };
}
