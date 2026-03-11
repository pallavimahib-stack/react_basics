import React, { useState } from 'react';
import { useForm } from 'react-hook-form';
import { User, Mail, Lock, CheckCircle2, AlertCircle, Eye, EyeOff } from 'lucide-react';
import './RegistrationForm.css';

const RegistrationForm = () => {
  const {
    register,
    handleSubmit,
    watch,
    formState: { errors, isValid, isSubmitting },
    reset
  } = useForm({
    mode: 'onChange'
  });

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  // Watch password to calculate strength dynamically
  const password = watch('password', '');

  const calculateStrength = (pass) => {
    let score = 0;
    if (!pass) return score;
    if (pass.length >= 8) score += 1;
    if (/[A-Z]/.test(pass)) score += 1;
    if (/[0-9]/.test(pass)) score += 1;
    if (/[^a-zA-Z0-9]/.test(pass)) score += 1;
    return score;
  };

  const strengthScore = calculateStrength(password);
  
  const getStrengthConfig = (score) => {
    switch (score) {
      case 0: return { label: 'Empty', color: 'bg-gray' };
      case 1: return { label: 'Weak', color: 'bg-error' };
      case 2: return { label: 'Fair', color: 'bg-warning' };
      case 3: return { label: 'Good', color: 'bg-primary' };
      case 4: return { label: 'Strong', color: 'bg-success' };
      default: return { label: '', color: 'bg-gray' };
    }
  };

  const strengthConfig = getStrengthConfig(strengthScore);

  const onSubmit = async (data) => {
    // Simulate API call
    await new Promise(resolve => setTimeout(resolve, 1500));
    console.log('Registration Data:', data);
    setIsSuccess(true);
    reset();
    setTimeout(() => setIsSuccess(false), 5000); // Reset success state after 5s
  };

  return (
    <div className={`form-card ${isSuccess ? 'success-pulse' : ''}`}>
      <div className="form-header">
        <h2>Create Account</h2>
        <p>Join us to explore amazing features</p>
      </div>

      {isSuccess && (
        <div className="success-banner">
          <CheckCircle2 size={20} />
          <span>Registration complete! Welcome aboard.</span>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="registration-form">
        
        {/* Full Name */}
        <div className="form-group">
          <label htmlFor="name">Full Name</label>
          <div className={`input-container ${errors.name ? 'has-error' : ''}`}>
            <User className="input-icon" size={20} />
            <input
              id="name"
              type="text"
              placeholder="John Doe"
              {...register('name', { required: 'Name is required' })}
            />
          </div>
          {errors.name && (
            <div className="error-message">
              <AlertCircle size={14} />
              <span>{errors.name.message}</span>
            </div>
          )}
        </div>

        {/* Email */}
        <div className="form-group">
          <label htmlFor="email">Email Address</label>
          <div className={`input-container ${errors.email ? 'has-error' : ''}`}>
            <Mail className="input-icon" size={20} />
            <input
              id="email"
              type="email"
              placeholder="john@example.com"
              {...register('email', {
                required: 'Email is required',
                pattern: {
                  value: /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,4}$/,
                  message: 'Invalid email address'
                }
              })}
            />
          </div>
          {errors.email && (
            <div className="error-message">
              <AlertCircle size={14} />
              <span>{errors.email.message}</span>
            </div>
          )}
        </div>

        {/* Password */}
        <div className="form-group">
          <label htmlFor="password">Password</label>
          <div className={`input-container ${errors.password ? 'has-error' : ''}`}>
            <Lock className="input-icon" size={20} />
            <input
              id="password"
              type={showPassword ? 'text' : 'password'}
              placeholder="••••••••"
              {...register('password', {
                required: 'Password is required',
                minLength: {
                  value: 8,
                  message: 'Password must be at least 8 characters'
                }
              })}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowPassword(!showPassword)}
            >
              {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          
          {/* Password Strength Indicator */}
          {password && (
            <div className="strength-container">
              <div className="strength-bars">
                {[1, 2, 3, 4].map((level) => (
                  <div
                    key={level}
                    className={`strength-bar ${level <= strengthScore ? strengthConfig.color : 'bg-gray'}`}
                  ></div>
                ))}
              </div>
              <span className={`strength-label ${strengthConfig.color}-text`}>
                {strengthConfig.label}
              </span>
            </div>
          )}

          {errors.password && (
            <div className="error-message">
              <AlertCircle size={14} />
              <span>{errors.password.message}</span>
            </div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="form-group">
          <label htmlFor="confirmPassword">Confirm Password</label>
          <div className={`input-container ${errors.confirmPassword ? 'has-error' : ''}`}>
            <Lock className="input-icon" size={20} />
            <input
              id="confirmPassword"
              type={showConfirmPassword ? 'text' : 'password'}
              placeholder="••••••••"
              {...register('confirmPassword', {
                required: 'Confirm Password is required',
                validate: (value) =>
                  value === password || 'Passwords do not match'
              })}
            />
            <button
              type="button"
              className="toggle-password"
              onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            >
              {showConfirmPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
          </div>
          {errors.confirmPassword && (
            <div className="error-message">
              <AlertCircle size={14} />
              <span>{errors.confirmPassword.message}</span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`submit-btn ${isSubmitting ? 'submitting' : ''}`}
          disabled={!isValid || isSubmitting}
        >
          {isSubmitting ? (
            <span className="loader"></span>
          ) : (
            'Create Account'
          )}
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
