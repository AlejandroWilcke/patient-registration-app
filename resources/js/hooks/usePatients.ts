import { useCallback, useEffect, useState } from 'react';
import { getPatients } from '../api/patients';
import type { Patient } from '../types/patient';

export function usePatients() {
    const [patients, setPatients] = useState<Patient[]>([]);
    const [isLoading, setIsLoading] = useState(true);
    const [page, setPage] = useState(1);
    const [lastPage, setLastPage] = useState(1);
    const [totalPatients, setTotalPatients] = useState(0);
    const [loadError, setLoadError] = useState<Error | null>(null);

    const loadPatients = useCallback(async (selectedPage = 1) => {
        try {
            setIsLoading(true);
            setLoadError(null);

            const patientsResponse = await getPatients(selectedPage);

            setPatients(patientsResponse.data);
            setPage(patientsResponse.current_page);
            setLastPage(patientsResponse.last_page);
            setTotalPatients(patientsResponse.total);
        } catch (error) {
            const normalizedError =
                error instanceof Error ? error : new Error('Could not load patients.');

            setLoadError(normalizedError);
            throw normalizedError;
        } finally {
            setIsLoading(false);
        }
    }, []);

    useEffect(() => {
        void loadPatients(1).catch(() => undefined);
    }, [loadPatients]);

    return {
        patients,
        isLoading,
        page,
        lastPage,
        totalPatients,
        loadError,
        loadPatients,
    };
}
