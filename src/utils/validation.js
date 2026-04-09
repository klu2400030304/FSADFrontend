// Email validation
export const validateEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// Password validation - minimum 8 chars, 1 uppercase, 1 number, 1 special char
export const validatePassword = (password) => {
  const minLength = password.length >= 8;
  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /\d/.test(password);
  const hasSpecialChar = /[!@#$%^&*(),.?":{}|<>]/.test(password);

  return {
    isValid: minLength && hasUpperCase && hasLowerCase && hasNumber && hasSpecialChar,
    minLength,
    hasUpperCase,
    hasLowerCase,
    hasNumber,
    hasSpecialChar
  };
};

// Phone validation
export const validatePhone = (phone) => {
  const regex = /^[\d\s\-\+\(\)]{10,15}$/;
  return regex.test(phone);
};

// Required field validation
export const validateRequired = (value) => {
  if (typeof value === 'string') {
    return value.trim().length > 0;
  }
  return value !== null && value !== undefined && value !== '';
};

// Minimum length validation
export const validateMinLength = (value, minLength) => {
  return value.length >= minLength;
};

// Maximum length validation
export const validateMaxLength = (value, maxLength) => {
  return value.length <= maxLength;
};

// File size validation (in MB)
export const validateFileSize = (file, maxSizeMB) => {
  const maxSizeBytes = maxSizeMB * 1024 * 1024;
  return file.size <= maxSizeBytes;
};

// File type validation
export const validateFileType = (file, allowedTypes) => {
  return allowedTypes.includes(file.type);
};

// URL validation
export const validateUrl = (url) => {
  try {
    new URL(url);
    return true;
  } catch (error) {
    return false;
  }
};

// Number range validation
export const validateRange = (value, min, max) => {
  const num = parseFloat(value);
  return !isNaN(num) && num >= min && num <= max;
};

// Form errors object helper
export const createErrorObject = () => {
  return {};
};

// Check if form has errors
export const hasErrors = (errors) => {
  return Object.keys(errors).length > 0;
};

// Get all validation rules
export const validationRules = {
  email: {
    validate: (value) => {
      if (!validateRequired(value)) return 'Email is required';
      if (!validateEmail(value)) return 'Please enter a valid email';
      return '';
    }
  },
  password: {
    validate: (value) => {
      if (!validateRequired(value)) return 'Password is required';
      const validation = validatePassword(value);
      if (!validation.isValid) {
        return 'Password must contain at least 8 characters, 1 uppercase letter, 1 number, and 1 special character';
      }
      return '';
    }
  },
  confirmPassword: {
    validate: (value, password) => {
      if (!validateRequired(value)) return 'Please confirm your password';
      if (value !== password) return 'Passwords do not match';
      return '';
    }
  },
  name: {
    validate: (value) => {
      if (!validateRequired(value)) return 'Name is required';
      if (!validateMinLength(value, 2)) return 'Name must be at least 2 characters';
      if (!validateMaxLength(value, 100)) return 'Name must not exceed 100 characters';
      return '';
    }
  },
  phone: {
    validate: (value) => {
      if (!validateRequired(value)) return 'Phone number is required';
      if (!validatePhone(value)) return 'Please enter a valid phone number';
      return '';
    }
  },
  description: {
    validate: (value, minLength = 10, maxLength = 500) => {
      if (!validateRequired(value)) return 'Description is required';
      if (!validateMinLength(value, minLength)) return `Description must be at least ${minLength} characters`;
      if (!validateMaxLength(value, maxLength)) return `Description must not exceed ${maxLength} characters`;
      return '';
    }
  },
  url: {
    validate: (value) => {
      if (value && !validateUrl(value)) return 'Please enter a valid URL';
      return '';
    }
  }
};

// Main validation function
export const validateForm = (formData, rules) => {
  const errors = {};

  Object.keys(rules).forEach((fieldName) => {
    const fieldValue = formData[fieldName];
    const fieldRules = rules[fieldName];

    if (fieldRules.required && !validateRequired(fieldValue)) {
      errors[fieldName] = `${fieldName} is required`;
      return;
    }

    if (fieldRules.type === 'email' && fieldValue) {
      if (!validateEmail(fieldValue)) {
        errors[fieldName] = 'Please enter a valid email';
      }
    }

    if (fieldRules.type === 'phone' && fieldValue) {
      if (!validatePhone(fieldValue)) {
        errors[fieldName] = 'Please enter a valid phone number';
      }
    }

    if (fieldRules.minLength && fieldValue) {
      if (!validateMinLength(fieldValue, fieldRules.minLength)) {
        errors[fieldName] = `${fieldName} must be at least ${fieldRules.minLength} characters`;
      }
    }

    if (fieldRules.maxLength && fieldValue) {
      if (!validateMaxLength(fieldValue, fieldRules.maxLength)) {
        errors[fieldName] = `${fieldName} must not exceed ${fieldRules.maxLength} characters`;
      }
    }

    if (fieldRules.pattern && fieldValue) {
      if (!fieldRules.pattern.test(fieldValue)) {
        errors[fieldName] = fieldRules.patternMessage || `${fieldName} format is invalid`;
      }
    }

    if (fieldRules.custom) {
      const customError = fieldRules.custom(fieldValue, formData);
      if (customError) {
        errors[fieldName] = customError;
      }
    }
  });

  return errors;
};
