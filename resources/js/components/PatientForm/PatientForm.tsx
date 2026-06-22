import './PatientForm.css';
import { FormEvent, useState } from 'react';
import { ApiValidationError, createPatient } from '../../api/patients';
import Dropzone from '../Dropzone/Dropzone';

type Props = {
    onClose: () => void;
    onCreated: () => void | Promise<void>;
    onError: (message?: string) => void;
};

type FieldErrors = Partial<{
    full_name: string;
    email: string;
    country_code: string;
    phone_number: string;
    document_photo: string;
}>;

type FieldName = keyof FieldErrors;

export default function PatientForm({ onClose, onCreated, onError }: Props) {
    const [fullName, setFullName] = useState('');
    const [email, setEmail] = useState('');
    const [countryCode, setCountryCode] = useState('');
    const [phoneNumber, setPhoneNumber] = useState('');
    const [photo, setPhoto] = useState<File | null>(null);
    const [submitting, setSubmitting] = useState(false);
    const [errors, setErrors] = useState<FieldErrors>({});

    function clearFieldError(field: FieldName) {
        setErrors((currentErrors) => {
            const nextErrors = { ...currentErrors };
            delete nextErrors[field];
            return nextErrors;
        });
    }

    function validate(): FieldErrors {
        const nextErrors: FieldErrors = {};
        const normalizedEmail = email.trim().toLowerCase();

        if (!fullName.trim()) {
            nextErrors.full_name = 'Full name is required.';
        } else if (!/^[A-Za-zÁÉÍÓÚáéíóúÑñ\s]+$/.test(fullName.trim())) {
            nextErrors.full_name = 'Full name must contain letters only.';
        }

        if (!normalizedEmail) {
            nextErrors.email = 'Email is required.';
        } else if (!/^[^\s@]+@gmail\.com$/.test(normalizedEmail)) {
            nextErrors.email = 'Only @gmail.com addresses are allowed.';
        }

        if (!countryCode.trim()) {
            nextErrors.country_code = 'Country code is required.';
        } else if (!/^\+\d{1,4}$/.test(countryCode.trim())) {
            nextErrors.country_code = 'Country code must look like +54.';
        }

        if (!phoneNumber.trim()) {
            nextErrors.phone_number = 'Phone number is required.';
        } else if (!/^\d{6,15}$/.test(phoneNumber.trim())) {
            nextErrors.phone_number = 'Phone number must contain 6 to 15 digits.';
        }

        if (!photo) {
            nextErrors.document_photo = 'Photo is required.';
        } else if (
            photo.type !== 'image/jpeg' ||
            !photo.name.toLowerCase().endsWith('.jpg')
        ) {
            nextErrors.document_photo = 'Only .jpg images are accepted.';
        }

        return nextErrors;
    }

    function handlePhotoChange(file: File | null) {
        setPhoto(file);
        clearFieldError('document_photo');
    }

    async function handleSubmit(event: FormEvent) {
        event.preventDefault();

        const validationErrors = validate();
        setErrors(validationErrors);

        if (Object.keys(validationErrors).length > 0) {
            return;
        }

        if (!photo) {
            return;
        }

        const formData = new FormData();

        formData.append('full_name', fullName.trim());
        formData.append('email', email.trim().toLowerCase());
        formData.append('country_code', countryCode.trim());
        formData.append('phone_number', phoneNumber.trim());
        formData.append('document_photo', photo);

        setSubmitting(true);

        try {
            await createPatient(formData);
            await onCreated();
        } catch (error) {
            if (error instanceof ApiValidationError) {
                setErrors({
                    full_name: error.errors.full_name?.[0],
                    email: error.errors.email?.[0],
                    country_code: error.errors.country_code?.[0],
                    phone_number: error.errors.phone_number?.[0],
                    document_photo: error.errors.document_photo?.[0],
                });

                onError(error.message);
                return;
            }

            onError('The patient could not be registered. Please try again.');
        } finally {
            setSubmitting(false);
        }
    }

    return (
        <div className="modal-backdrop" onClick={onClose}>
            <form
                className="patient-form"
                onSubmit={handleSubmit}
                noValidate
                onClick={(event) => event.stopPropagation()}
            >
                <div className="patient-form__header">
                    <div>
                        <h2 className="patient-form__title">Add patient</h2>
                        <p className="patient-form__description">
                            Please complete the required information.
                        </p>
                    </div>

                    <button
                        type="button"
                        className="patient-form__close"
                        onClick={onClose}
                        disabled={submitting}
                        aria-label="Close form"
                    >
                        ×
                    </button>
                </div>

                <div className="patient-form__body">
                    <label className="patient-form__field">
                        <span className="patient-form__label">Full name</span>

                        <input
                            className={`patient-form__input ${
                                errors.full_name ? 'patient-form__input--error' : ''
                            }`}
                            value={fullName}
                            onChange={(event) => {
                                setFullName(event.target.value);
                                clearFieldError('full_name');
                            }}
                        />

                        {errors.full_name && (
                            <small className="field-error">{errors.full_name}</small>
                        )}
                    </label>

                    <label className="patient-form__field">
                        <span className="patient-form__label">Email</span>

                        <input
                            type="email"
                            className={`patient-form__input ${
                                errors.email ? 'patient-form__input--error' : ''
                            }`}
                            value={email}
                            onChange={(event) => {
                                setEmail(event.target.value);
                                clearFieldError('email');
                            }}
                        />

                        {errors.email && (
                            <small className="field-error">{errors.email}</small>
                        )}
                    </label>

                    <div className="patient-form__row">
                        <label className="patient-form__field">
                            <span className="patient-form__label">Country code</span>

                            <input
                                className={`patient-form__input ${
                                    errors.country_code
                                        ? 'patient-form__input--error'
                                        : ''
                                }`}
                                placeholder="+54"
                                inputMode="tel"
                                value={countryCode}
                                onChange={(event) => {
                                    setCountryCode(event.target.value);
                                    clearFieldError('country_code');
                                }}
                            />

                            {errors.country_code && (
                                <small className="field-error">
                                    {errors.country_code}
                                </small>
                            )}
                        </label>

                        <label className="patient-form__field">
                            <span className="patient-form__label">Phone number</span>

                            <input
                                className={`patient-form__input ${
                                    errors.phone_number
                                        ? 'patient-form__input--error'
                                        : ''
                                }`}
                                inputMode="numeric"
                                value={phoneNumber}
                                onChange={(event) => {
                                    setPhoneNumber(event.target.value);
                                    clearFieldError('phone_number');
                                }}
                            />

                            {errors.phone_number && (
                                <small className="field-error">
                                    {errors.phone_number}
                                </small>
                            )}
                        </label>
                    </div>

                    <div className="patient-form__field">
                        <span className="patient-form__label">Photo</span>

                        <Dropzone
                            file={photo}
                            error={errors.document_photo}
                            onChange={handlePhotoChange}
                        />

                    </div>
                </div>

                <div className="patient-form__footer">
                    <button
                        type="button"
                        className="button button--secondary"
                        onClick={onClose}
                        disabled={submitting}
                    >
                        Cancel
                    </button>

                    <button
                        type="submit"
                        className="button button--primary patient-form__submit"
                        disabled={submitting}
                    >
                        {submitting ? 'Saving...' : 'Save patient'}
                    </button>
                </div>
            </form>
        </div>
    );
}
