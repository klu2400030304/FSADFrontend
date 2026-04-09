import React, { useState, useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import FormInput from '../../components/common/FormInput';
import FormSelect from '../../components/common/FormSelect';
import Button from '../../components/common/Button';
import Alert from '../../components/common/Alert';
import Loader from '../../components/common/Loader';
import { validateEmail, validatePassword, validateRequired } from '../../utils/validation';
import '../../styles/auth.css';

export default function Login() {
  const navigate = useNavigate();
  const { login, loading, error: authError, clearError, isAuthenticated } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'customer'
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

    if (!validateRequired(formData.email)) {
      newErrors.email = 'Email is required';
    } else if (!validateEmail(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!validateRequired(formData.password)) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (!validateRequired(formData.role)) {
      newErrors.role = 'Please select a role';
    }

    return newErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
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
      const response = await login({
        email: formData.email,
        password: formData.password,
        role: formData.role
      });

      setSuccessMessage('Login successful! Redirecting...');
      setTimeout(() => {
        if (formData.role === 'admin') navigate('/admin');
        else if (formData.role === 'artisan') navigate('/artisan');
        else if (formData.role === 'consultant') navigate('/consultant');
        else navigate('/');
      }, 1000);
    } catch (err) {
      const errorMessage = err?.message || 'Login failed. Please try again.';
      console.error('Login error:', err);
      setErrors({ submit: errorMessage });
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) return <Loader fullScreen />;

  return (
    <div className="auth-container">
      <div className="auth-card">
        <div className="auth-header">
          <h2>Welcome Back</h2>
          <p>Sign in to your Tribal Crafts account</p>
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
          <FormSelect
            label="Login As"
            name="role"
            value={formData.role}
            onChange={handleChange}
            options={[
              { value: 'customer', label: 'Customer' },
              { value: 'artisan', label: 'Artisan' },
              { value: 'admin', label: 'Admin' },
              { value: 'consultant', label: 'Consultant' }
            ]}
            error={errors.role}
            required
          />

          <FormInput
            type="email"
            label="Email Address"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="your@email.com"
            error={errors.email}
            required
          />

          <FormInput
            type="password"
            label="Password"
            name="password"
            value={formData.password}
            onChange={handleChange}
            placeholder="Enter your password"
            error={errors.password}
            required
          />

          <Button
            type="submit"
            variant="primary"
            disabled={isSubmitting}
            className="auth-submit-btn"
          >
            {isSubmitting ? 'Signing in...' : 'Sign In'}
          </Button>
        </form>

        <div className="auth-footer">
          <p>Don't have an account? <Link to="/register">Sign up here</Link></p>
          <p><Link to="/forgot-password">Forgot your password?</Link></p>
        </div>
      </div>
    </div>
  );
}