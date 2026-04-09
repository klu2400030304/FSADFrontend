import React from 'react';

export default function Alert({ type = 'info', message, onClose, closable = true }) {
  const alertTypes = {
    success: 'alert-success',
    error: 'alert-error',
    warning: 'alert-warning',
    info: 'alert-info'
  };

  return (
    <div className={`alert ${alertTypes[type]}`}>
      <div className="alert-content">
        {type === 'success' && <span className="alert-icon">✓</span>}
        {type === 'error' && <span className="alert-icon">✕</span>}
        {type === 'warning' && <span className="alert-icon">⚠</span>}
        {type === 'info' && <span className="alert-icon">ℹ</span>}
        <span>{message}</span>
      </div>
      {closable && (
        <button
          className="alert-close"
          onClick={onClose}
          aria-label="Close alert"
        >
          ×
        </button>
      )}
    </div>
  );
}
