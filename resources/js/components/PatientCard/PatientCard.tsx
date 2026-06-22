import { useState } from 'react';
import './PatientCard.css';
import type { Patient } from '../../types/patient';

type Props = {
    patient: Patient;
};

export default function PatientCard({ patient }: Props) {
    const [isExpanded, setIsExpanded] = useState(false);
    const detailsId = `patient-${patient.id}-details`;

    return (
        <article className={`patient-card ${isExpanded ? 'patient-card--expanded' : ''}`}>
            <button
                type="button"
                className="patient-card__summary"
                onClick={() => setIsExpanded((current) => !current)}
                aria-expanded={isExpanded}
                aria-controls={detailsId}
            >
                <div className="patient-card__image-wrapper">
                    <img
                        className="patient-card__image"
                        src={patient.document_photo_url}
                        alt={`${patient.full_name} document`}
                    />
                </div>

                <div className="patient-card__summary-content">
                    <div className="patient-card__main-info">
                        <h3 className="patient-card__name">{patient.full_name}</h3>
                        <p className="patient-card__email-preview">{patient.email}</p>
                    </div>

                    <span className="patient-card__toggle">
                        {isExpanded ? 'Hide details' : 'View details'}
                    </span>
                </div>
            </button>

            <div
                id={detailsId}
                className={`patient-card__details ${
                    !isExpanded ? 'patient-card__details--hidden' : ''
                }`}
                aria-hidden={!isExpanded}
            >
                <p className="patient-card__meta">
                    <span className="patient-card__label">Email:</span> {patient.email}
                </p>

                <p className="patient-card__meta">
                    <span className="patient-card__label">Phone:</span>{' '}
                    {patient.country_code} {patient.phone_number}
                </p>
            </div>
        </article>
    );
}
