import React from 'react';

export default function FormTextarea({
  label,
  name,
  value,
  onChange,
  onBlur,
  error,
  placeholder,
  required = false,
  disabled = false,
  rows = 4,
  className = '',
  maxLength,
  ...props
}) {
  return (
    <div className="form-group">
      {label && (
        <label htmlFor={name} className="form-label">
          {label}
          {required && <span className="required-asterisk">*</span>}
          {maxLength && (
            <span className="char-count">
              {value?.length || 0}/{maxLength}
            </span>
          )}
        </label>
      )}
      <textarea
        id={name}
        name={name}
        value={value}
        onChange={onChange}
        onBlur={onBlur}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        rows={rows}
        maxLength={maxLength}
        className={`form-textarea ${error ? 'input-error' : ''} ${className}`.trim()}
        {...props}
      />
      {error && <span className="error-message">{error}</span>}
    </div>
  );
}
