import './Dropzone.css';
import { ChangeEvent, DragEvent, useRef, useState } from 'react';

type Props = {
    file: File | null;
    onChange: (file: File | null) => void;
    error?: string;
};

export default function Dropzone({ file, onChange, error }: Props) {
    const [isDragging, setIsDragging] = useState(false);
    const [localError, setLocalError] = useState('');
    const inputRef = useRef<HTMLInputElement | null>(null);

    function isValidJpg(selectedFile: File) {
        const fileName = selectedFile.name.toLowerCase();

        return selectedFile.type === 'image/jpeg' && fileName.endsWith('.jpg');
    }

    function handleFile(selectedFile?: File) {
        if (!selectedFile) return;

        if (!isValidJpg(selectedFile)) {
            setLocalError('Only JPG files are allowed.');
            onChange(null);
            return;
        }

        setLocalError('');
        onChange(selectedFile);
    }

    function handleDrop(event: DragEvent<HTMLDivElement>) {
        event.preventDefault();
        event.stopPropagation();

        setIsDragging(false);

        const selectedFile = event.dataTransfer.files[0];
        handleFile(selectedFile);
    }

    function handleInputChange(event: ChangeEvent<HTMLInputElement>) {
        const selectedFile = event.target.files?.[0];
        handleFile(selectedFile);

        event.target.value = '';
    }

    return (
        <div className="dropzone-wrapper">
            <div
                className={`dropzone ${isDragging ? 'dropzone--active' : ''} ${
                    localError || error ? 'dropzone--error' : ''
                }`}
                onClick={() => inputRef.current?.click()}
                onDragEnter={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    setIsDragging(true);
                }}
                onDragOver={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    setIsDragging(true);
                }}
                onDragLeave={(event) => {
                    event.preventDefault();
                    event.stopPropagation();
                    setIsDragging(false);
                }}
                onDrop={handleDrop}
            >
                <input
                    ref={inputRef}
                    type="file"
                    accept=".jpg,image/jpeg"
                    onChange={handleInputChange}
                    hidden
                />

                <div className="dropzone__content">
                    <strong>
                        {file ? file.name : 'Drop your JPG document photo here'}
                    </strong>

                    <span>
                        {file
                            ? 'Click or drop another JPG to replace it'
                            : 'or click to browse'}
                    </span>
                </div>
            </div>

            {(localError || error) && (
                <p className="field-error">{localError || error}</p>
            )}
        </div>
    );
}
