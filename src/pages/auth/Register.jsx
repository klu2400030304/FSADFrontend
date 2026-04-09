import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FormInput from '../../components/common/FormInput';
import FormSelect from '../../components/common/FormSelect';
import FormTextarea from '../../components/common/FormTextarea';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Loader from '../../components/common/Loader';
import {
  validateEmail,
  validatePassword,
  validateRequired,
  validateMinLength,
  validateMaxLength
} from '../../utils/validation';
import '../../styles/auth.css';

const Register = () => {
  const navigate = useNavigate();
  const { register, loading, error: authError, clearError, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
    role: 'customer',
    bio: '',
    acceptTerms: false
  });

  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const validateForm = () => {
    const newErrors = {};

    // Name validation
    if (!validateRequired(formData.name)) {
      newErrors.name = 'Name is required';
    } else if (!validateMinLength(formData.name, 2)) {
      newErrors.name = 'Name must be at least 2 characters';
    } else if (!validateMaxLength(formData.name, 100)) {
      newErrors.name = 'Name must not exceed 100 characters';
    }

    // Email validation
    if (!validateRequired(formData.email)) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    // Phone validation (optional but if provided, must be valid)
    if (formData.phone && !validateMinLength(formData.phone, 10)) {
      newErrors.phone = 'Phone must be at least 10 digits';
    }

    // Password validation
    if (!validateRequired(formData.password)) {
      newErrors.password = 'Password is required';
    } else {
      const passValidation = validatePassword(formData.password);
      if (!passValidation.isValid) {
        newErrors.password = 'Password must contain 8+ characters, uppercase, number, and special character';
      }
    }

    // Confirm password validation
    if (!validateRequired(formData.confirmPassword)) {
      newErrors.confirmPassword = 'Please confirm your password';
    } else if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    // Bio validation for artisans
    if (formData.role === 'artisan') {
      if (!validateRequired(formData.bio)) {
        newErrors.bio = 'Please tell us about your craft';
      } else if (!validateMinLength(formData.bio, 20)) {
        newErrors.bio = 'Bio must be at least 20 characters';
      } else if (!validateMaxLength(formData.bio, 500)) {
        newErrors.bio = 'Bio must not exceed 500 characters';
      }
    }

    // Terms acceptance
    if (!formData.acceptTerms) {
      newErrors.acceptTerms = 'You must accept the terms and conditions';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error for this field
    if (errors[name]) {
      setErrors(prev => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    clearError();

    const newErrors = validateForm();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await register({
        name: formData.name,
        email: formData.email,
        phone: formData.phone,
        password: formData.password,
        role: formData.role,
        bio: formData.role === 'artisan' ? formData.bio : ''
      });

      setSuccessMessage('Registration successful! Redirecting to login...');
      setTimeout(() => {
        navigate('/login');
      }, 2000);
    } catch (err) {
      const errorMessage = err?.message || 'Registration failed. Please try again.';
      console.error('Registration error:', err);
      setErrors({ submit: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="auth-container">
      <div className="auth-card auth-card-large">
        <div className="auth-header">
          <h2>Join Tribal Crafts</h2>
          <p>Create your account and support artisans</p>
        </div>

        {authError && (
          <Alert
            type="error"
            message={authError}
            onClose={clearError}
          />
        )}

        {errors.submit && (
          <Alert
            type="error"
            message={errors.submit}
            onClose={() => setErrors({ ...errors, submit: '' })}
          />
        )}

        {successMessage && (
          <Alert
            type="success"
            message={successMessage}
            closable={false}
          />
        )}

        <form onSubmit={handleSubmit} className="auth-form">
          <div className="form-row">
            <FormInput
              label="Full Name"
              name="name"
              type="text"
              value={formData.name}
              onChange={handleChange}
              placeholder="Your full name"
              error={errors.name}
              required
            />
          </div>

          <div className="form-row">
            <FormInput
              label="Email Address"
              name="email"
              type="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="your@email.com"
              error={errors.email}
              required
            />
          </div>

          <div className="form-row">
            <FormInput
              label="Phone Number"
              name="phone"
              type="tel"
              value={formData.phone}
              onChange={handleChange}
              placeholder="10-digit phone number"
              error={errors.phone}
            />
          </div>

          <div className="form-row">
            <FormSelect
              label="I am a"
              name="role"
              value={formData.role}
              onChange={handleChange}
              options={[
                { value: 'customer', label: 'Customer / Buyer' },
                { value: 'artisan', label: 'Artisan / Seller' },
                { value: 'consultant', label: 'Cultural Consultant' }
              ]}
              error={errors.role}
              required
            />
          </div>

          {formData.role === 'artisan' && (
            <div className="form-row">
              <FormTextarea
                label="About Your Craft"
                name="bio"
                value={formData.bio}
                onChange={handleChange}
                placeholder="Tell customers about your craft, tradition, and products..."
                error={errors.bio}
                rows={5}
                maxLength={500}
                required
              />
            </div>
          )}

          <div className="form-row">
            <FormInput
              label="Password"
              name="password"
              type="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Create a strong password"
              error={errors.password}
              required
            />
            <p className="password-hint">Minimum 8 characters, 1 uppercase, 1 number, 1 special character</p>
          </div>

          <div className="form-row">
            <FormInput
              label="Confirm Password"
              name="confirmPassword"
              type="password"
              value={formData.confirmPassword}
              onChange={handleChange}
              placeholder="Confirm your password"
              error={errors.confirmPassword}
              required
            />
          </div>

          <div className="form-group checkbox-group">
            <label className="checkbox-label">
              <input
                type="checkbox"
                name="acceptTerms"
                checked={formData.acceptTerms}
                onChange={handleChange}
                className="checkbox-input"
              />
              <span>I accept the Terms and Conditions and Privacy Policy</span>
            </label>
            {errors.acceptTerms && <span className="error-message">{errors.acceptTerms}</span>}
          </div>

          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className="auth-submit-btn"
          >
            {isSubmitting ? 'Creating Account...' : 'Create Account'}
          </Button>
        </form>

        <div className="auth-footer">
          <p>Already have an account? <Link to="/login">Sign in here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;