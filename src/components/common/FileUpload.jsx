import React, { useState } from 'react';

export default function FileUpload({
  label,
  name,
  onChange,
  error,
  required = false,
  accept = '*',
  maxSize = 5, // MB
  className = '',
  ...props
}) {
  const [fileName, setFileName] = useState('');
  const [fileError, setFileError] = useState('');

  const handleFileChange = (e) => {
    const file = e.target.files?.[0];
    
    if (!file) {
      setFileName('');
      setFileError('');
      return;
    }

    // Check file size
    const maxSizeBytes = maxSize * 1024 * 1024;
    if (file.size > maxSizeBytes) {
      setFileError(`File size must not exceed ${maxSize}MB`);
      setFileName('');
      e.target.value = '';
      return;
    }

    setFileName(file.name);
    setFileError('');
    onChange(e);
  };

  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="required-asterisk">*</span>}
        </label>
      )}
      <div className="file-upload-wrapper">
        <input
          type="file"
          id={name}
          name={name}
          onChange={handleFileChange}
          accept={accept}
          required={required}
          className={`file-input ${(error || fileError) ? 'input-error' : ''} ${className}`.trim()}
          {...props}
        />
        <label htmlFor={name} className="file-upload-label">
          <span className="upload-icon">📁</span>
          <span className="upload-text">
            {fileName || 'Choose file or drag here'}
          </span>
        </label>
      </div>
      {(error || fileError) && (
        <span className="error-message">{error || fileError}</span>
      )}
    </div>
  );
}
