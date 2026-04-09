// Error handling utilities

class APIError extends Error {
  constructor(message, status, data) {
    super(message);
    this.name = 'APIError';
    this.status = status;
    this.data = data;
  }
}

class ValidationError extends Error {
  constructor(message, errors = {}) {
    super(message);
    this.name = 'ValidationError';
    this.errors = errors;
  }
}

class AuthenticationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'AuthenticationError';
  }
}

class AuthorizationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'AuthorizationError';
  }
}

// Error messages
export const ERROR_MESSAGES = {
  // Network errors
  NETWORK_ERROR: 'Network error. Please check your connection.',
  TIMEOUT: 'Request timeout. Please try again.',
  SERVICE_UNAVAILABLE: 'Service is temporarily unavailable. Try again later.',

  // Authentication errors
  INVALID_CREDENTIALS: 'Invalid email or password.',
  SESSION_EXPIRED: 'Your session has expired. Please login again.',
  UNAUTHORIZED: 'You are not authorized to perform this action.',
  PERMISSION_DENIED: 'You do not have permission to access this resource.',

  // Validation errors
  FORM_INVALID: 'Please correct the errors in the form.',
  REQUIRED_FIELD: 'This field is required.',
  INVALID_EMAIL: 'Please enter a valid email address.',
  INVALID_PASSWORD: 'Password must be at least 8 characters with uppercase, number, and special character.',
  PASSWORDS_DONT_MATCH: 'Passwords do not match.',

  // Resource errors
  NOT_FOUND: 'The requested resource was not found.',
  RESOURCE_NOT_FOUND: 'Resource not found.',
  CONFLICT: 'This resource already exists.',

  // Server errors
  INTERNAL_SERVER_ERROR: 'An error occurred on the server. Please try again.',
  BAD_REQUEST: 'Invalid request. Please check your input.',

  // Business logic errors
  INSUFFICIENT_BALANCE: 'Insufficient balance for this transaction.',
  PRODUCT_OUT_OF_STOCK: 'This product is out of stock.',
  CART_EMPTY: 'Your cart is empty.',

  // Generic errors
  UNKNOWN_ERROR: 'An unexpected error occurred. Please try again.'
};

// Parse error response
export const parseErrorResponse = (error) => {
  console.error('API Error:', error);

  // Axios error
  if (error.response) {
    const { status, data } = error.response;
    const message = data?.message || data?.error || ERROR_MESSAGES.UNKNOWN_ERROR;

    return {
      status,
      message,
      data,
      type: getErrorType(status)
    };
  }

  // Network error
  if (error.request && !error.response) {
    return {
      status: 0,
      message: ERROR_MESSAGES.NETWORK_ERROR,
      type: 'NETWORK_ERROR'
    };
  }

  // Request setup error
  return {
    status: 500,
    message: error.message || ERROR_MESSAGES.UNKNOWN_ERROR,
    type: 'UNKNOWN_ERROR'
  };
};

// Get error type by HTTP status
function getErrorType(status) {
  if (status === 400) return 'BAD_REQUEST';
  if (status === 401) return 'UNAUTHORIZED';
  if (status === 403) return 'FORBIDDEN';
  if (status === 404) return 'NOT_FOUND';
  if (status === 409) return 'CONFLICT';
  if (status === 422) return 'VALIDATION_ERROR';
  if (status >= 500) return 'SERVER_ERROR';
  return 'UNKNOWN_ERROR';
}

// Format error message for display
export const formatErrorMessage = (error) => {
  if (typeof error === 'string') {
    return error;
  }

  if (error.message) {
    return error.message;
  }

  if (error.errors && typeof error.errors === 'object') {
    return Object.values(error.errors).flat().join(', ');
  }

  return ERROR_MESSAGES.UNKNOWN_ERROR;
};

// Check if error is recoverable
export const isRecoverableError = (error) => {
  const status = error.status || 0;
  return status === 0 || status === 408 || status === 429 || status >= 500;
};

// Create error from validation errors
export const createValidationError = (errors) => {
  const messages = Object.entries(errors)
    .map(([field, message]) => `${field}: ${message}`)
    .join('\n');

  return new ValidationError(ERROR_MESSAGES.FORM_INVALID, errors);
};

// Error logger
export const logError = (error, context = {}) => {
  const errorLog = {
    timestamp: new Date().toISOString(),
    message: error.message,
    name: error.name,
    status: error.status,
    context,
    stack: error.stack
  };

  console.error('Error Log:', errorLog);

  // In production, send to error tracking service (e.g., Sentry)
  if (process.env.NODE_ENV === 'production') {
    // TODO: Send to error tracking service
  }
};

// Retry logic
export const retryAsyncOperation = async (operation, maxAttempts = 3, delay = 1000) => {
  let lastError;

  for (let attempt = 1; attempt <= maxAttempts; attempt++) {
    try {
      return await operation();
    } catch (error) {
      lastError = error;

      if (!isRecoverableError(error) || attempt === maxAttempts) {
        throw error;
      }

      // Wait before retrying
      await new Promise(resolve => setTimeout(resolve, delay * attempt));
    }
  }

  throw lastError;
};

export {
  APIError,
  ValidationError,
  AuthenticationError,
  AuthorizationError
};
