import './SubmitStatusModal.css';

type SubmitStatusModalProps = {
    status: 'success' | 'error';
    title: string;
    message: string;
    onClose: () => void;
};

export default function SubmitStatusModal({
    status,
    title,
    message,
    onClose,
}: SubmitStatusModalProps) {
    return (
        <div
            className="submit-status-modal__backdrop"
            role="dialog"
            aria-modal="true"
            onClick={onClose}
        >
            <div
                className={`submit-status-modal submit-status-modal--${status}`}
                onClick={(event) => event.stopPropagation()}
            >
                <div className="submit-status-modal__body">
                    <div
                        className={`submit-status-modal__icon submit-status-modal__icon--${status}`}
                    >
                        {status === 'success' ? '✓' : '!'}
                    </div>

                    <h2 className="submit-status-modal__title">{title}</h2>

                    <p className="submit-status-modal__message">{message}</p>
                </div>

                <div className="submit-status-modal__footer">
                    <button
                        type="button"
                        className="button button--primary submit-status-modal__button"
                        onClick={onClose}
                    >
                        Close
                    </button>
                </div>
            </div>
        </div>
    );
}
