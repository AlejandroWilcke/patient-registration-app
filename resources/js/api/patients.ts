import { apiRequest, ApiValidationError } from './client';
import type { Patient } from '../types/patient';

export { ApiValidationError };

export type PatientValidationErrors = Partial<{
    full_name: string[];
    email: string[];
    country_code: string[];
    phone_number: string[];
    document_photo: string[];
}>;

export type PaginatedResponse<T> = {
    current_page: number;
    data: T[];
    last_page: number;
    per_page: number;
    total: number;
    next_page_url: string | null;
    prev_page_url: string | null;
};

type CreatePatientResponse = {
    message: string;
    data: Patient;
};

export async function getPatients(page = 1): Promise<PaginatedResponse<Patient>> {
    return apiRequest<PaginatedResponse<Patient>>('/patients', {
        searchParams: {
            page,
        },
    });
}

export async function createPatient(formData: FormData): Promise<Patient> {
    const response = await apiRequest<CreatePatientResponse>('/patients', {
        method: 'POST',
        body: formData,
    });

    return response.data;
}
