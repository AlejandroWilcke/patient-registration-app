import { useEffect, useState } from 'react';
import './PatientsPage.css';

import PatientCard from '../../components/PatientCard/PatientCard';
import PatientForm from '../../components/PatientForm/PatientForm';
import SubmitStatusModal from '../../components/SubmitStatusModal/SubmitStatusModal';
import { usePatients } from '../../hooks/usePatients';

type SubmitStatus = {
    type: 'success' | 'error';
    title: string;
    message: string;
};

export default function PatientsPage() {
    const [isFormOpen, setIsFormOpen] = useState(false);
    const [submitStatus, setSubmitStatus] = useState<SubmitStatus | null>(null);

    const {
        patients,
        isLoading,
        page,
        lastPage,
        totalPatients,
        loadError,
        loadPatients,
    } = usePatients();

    useEffect(() => {
        if (!loadError) return;

        setSubmitStatus({
            type: 'error',
            title: 'Could not load patients',
            message: 'Please try again in a few moments.',
        });
    }, [loadError]);

    async function handlePatientCreated() {
        setIsFormOpen(false);

        setSubmitStatus({
            type: 'success',
            title: 'Patient registered',
            message: 'The patient was created successfully!',
        });

        await loadPatients(1).catch(() => undefined);
    }

    function handlePatientCreateError() {
        setSubmitStatus({
            type: 'error',
            title: 'Registration failed',
            message: 'Please review the form fields and try again.',
        });
    }

    return (
        <main className="patients-page">
            <header className="patients-page__header">
                <div>
                    <p className="patients-page__eyebrow">Patient Registration</p>
                    <h1 className="patients-page__title">Patient management</h1>
                </div>

                <div className="patients-page__actions">
                    <button
                        type="button"
                        className="button button--primary"
                        onClick={() => setIsFormOpen(true)}
                    >
                        New patient
                    </button>
                </div>
            </header>

            {isFormOpen && (
                <PatientForm
                    onClose={() => setIsFormOpen(false)}
                    onCreated={handlePatientCreated}
                    onError={handlePatientCreateError}
                />
            )}

            <section className="patients-page__content" aria-label="Registered patients">
                <div className="patients-page__section-header">
                    <div>
                        <h2 className="patients-page__section-title">
                            Registered patients
                        </h2>

                        <p className="patients-page__section-description">
                            {totalPatients === 1
                                ? '1 patient currently registered.'
                                : `${totalPatients} patients currently registered.`}
                        </p>
                    </div>
                </div>

                {isLoading ? (
                    <div className="patients-page__empty-state">
                        <p>Loading patients...</p>
                    </div>
                ) : patients.length > 0 ? (
                    <>
                        <div className="patients-page__grid">
                            {patients.map((patient) => (
                                <PatientCard key={patient.id} patient={patient} />
                            ))}
                        </div>

                        {lastPage > 1 && (
                            <nav
                                className="patients-page__pagination"
                                aria-label="Patients pagination"
                            >
                                <button
                                    type="button"
                                    className="button button--secondary"
                                    disabled={page === 1 || isLoading}
                                    onClick={() => void loadPatients(page - 1)}
                                >
                                    Previous
                                </button>

                                <span className="patients-page__pagination-status">
                                    Page {page} of {lastPage}
                                </span>

                                <button
                                    type="button"
                                    className="button button--secondary"
                                    disabled={page === lastPage || isLoading}
                                    onClick={() => void loadPatients(page + 1)}
                                >
                                    Next
                                </button>
                            </nav>
                        )}
                    </>
                ) : (
                    <div className="patients-page__empty-state">
                        <h3>No patients yet</h3>
                        <p>
                            Create the first patient record to start using the
                            application.
                        </p>

                        <button
                            type="button"
                            className="button button--primary"
                            onClick={() => setIsFormOpen(true)}
                        >
                            Register first patient
                        </button>
                    </div>
                )}
            </section>

            {submitStatus && (
                <SubmitStatusModal
                    status={submitStatus.type}
                    title={submitStatus.title}
                    message={submitStatus.message}
                    onClose={() => setSubmitStatus(null)}
                />
            )}
        </main>
    );
}
