import React, { useState , useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../SignUp.css';

const SignUp = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    fullName: '',
    username: '',
    phoneNumber:'',
    password: '',
    confirmPassword: '',
    agreeToTerms: false
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  // Scroll to top when component mounts
useEffect(() => {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}, []);
  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
    // Clear error for this field when user starts typing
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    }

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

 if (!formData.phoneNumber.trim()) {
  newErrors.phoneNumber = 'Phone number is required';
} else if (!/^0\d{10}$/.test(formData.phoneNumber)) {
  newErrors.phoneNumber = 'Enter a valid 11-digit Nigerian number';
}
    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 8) {
      newErrors.password = 'Password must be at least 8 characters';
    }

    if (formData.password !== formData.confirmPassword) {
      newErrors.confirmPassword = 'Passwords do not match';
    }

    if (!formData.agreeToTerms) {
      newErrors.agreeToTerms = 'You must agree to the terms and conditions';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      // Here you would typically make an API call to register the user
      console.log('Form submitted:', formData);
      // Navigate to dashboard or home after successful signup
      navigate('/');
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="signup-wrapper">
      {/* Header with Navbar */}
      <header className="signup-header">
        <nav className="signup-navbar">
          <div className="signup-logo">
            <Link to="/">
              <span className="logo-icon">📚</span>
              <span className="logo-text">PrepUp</span>
            </Link>
          </div>
          <ul className="nav-menus">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/login" className="nav-link">Login</Link></li>
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="signup-main">
        <div className="signup-container">
          <div className="signup-card">
            <div className="signup-header-content">
              <h1 className="signup-title">Create Account</h1>
              <p className="signup-subtitle">Join PrepUp and start your learning journey</p>
            </div>

            <form onSubmit={handleSubmit} className="signup-form">
              {/* Full Name Field */}
              <div className="form-group">
                <label htmlFor="fullName">
                  Full Name <span className="required">*</span>
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">👤</span>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    placeholder="Enter your full name"
                    value={formData.fullName}
                    onChange={handleChange}
                    className={errors.fullName ? 'error' : ''}
                  />
                </div>
                {errors.fullName && <span className="error-message">{errors.fullName}</span>}
              </div>

              {/* Email Field */}
              <div className="form-group">
                <label htmlFor="username">
                  User Name <span className="required">*</span>
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">✉️</span>
                  <input
                    type="text"
                    id="username"
                    name="username"
                    placeholder="Enter your username"
                    value={formData.username}
                    onChange={handleChange}
                    className={errors.username ? 'error' : ''}
                  />
                </div>
                {errors.username && <span className="error-message">{errors.username}</span>}
              </div>

              {/* Phone Number Field */}
              <div className="form-group">
                <label htmlFor="phoneNumber">
                  Phone Number <span className="required">*</span>
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">📞</span>
                  <input
                    type="tel"
                    id="phoneNumber"
                    name="phoneNumber"
                    placeholder="Enter your phone number"
                    value={formData.phoneNumber}
                    onChange={handleChange}
                    className={errors.phoneNumber ? 'error' : ''}
                  />
                </div>
                {errors.phoneNumber && <span className="error-message">{errors.phoneNumber}</span>}
              </div>
              {/* Password Field */}
              <div className="form-group">
                <label htmlFor="password">
                  Password <span className="required">*</span>
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showPassword ? 'text' : 'password'}
                    id="password"
                    name="password"
                    placeholder="Create a password"
                    value={formData.password}
                    onChange={handleChange}
                    className={errors.password ? 'error' : ''}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
                {errors.password && <span className="error-message">{errors.password}</span>}
                <span className="password-hint">Must be at least 8 characters</span>
              </div>

              {/* Confirm Password Field */}
              <div className="form-group">
                <label htmlFor="confirmPassword">
                  Confirm Password <span className="required">*</span>
                </label>
                <div className="input-wrapper">
                  <span className="input-icon">🔒</span>
                  <input
                    type={showConfirmPassword ? 'text' : 'password'}
                    id="confirmPassword"
                    name="confirmPassword"
                    placeholder="Confirm your password"
                    value={formData.confirmPassword}
                    onChange={handleChange}
                    className={errors.confirmPassword ? 'error' : ''}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  >
                    {showConfirmPassword ? '👁️' : '👁️‍🗨️'}
                  </button>
                </div>
                {errors.confirmPassword && <span className="error-message">{errors.confirmPassword}</span>}
              </div>

              {/* Terms and Conditions */}
              <div className="form-group checkbox-group">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="agreeToTerms"
                    checked={formData.agreeToTerms}
                    onChange={handleChange}
                  />
                  <span className="checkbox-text">
                    I agree to the <Link to="/terms" className="terms-link">Terms of Service</Link> and{' '}
                    <Link to="/privacy" className="terms-link">Privacy Policy</Link>
                  </span>
                </label>
                {errors.agreeToTerms && <span className="error-message">{errors.agreeToTerms}</span>}
              </div>

              {/* Submit Button */}
              <button type="submit" className="signup-submit-btn">
                Create Account
              </button>
            </form>

            {/* Divider */}
            <div className="divider">
              <span>PrepUp</span>
            </div>

            {/* Social Sign Up Options */}
            {/* <div className="social-signup">
              <button className="social-btn google">
                <span className="social-icon">G</span>
                Google
              </button>
              <button className="social-btn facebook">
                <span className="social-icon">f</span>
                Facebook
              </button>
            </div> */}

            {/* Login Link */}
            <p className="login-link">
              Already have an account? <Link to="/login">Log in</Link>
            </p>
          </div>

          {/* Decorative Side */}
          <div className="signup-decoration">
            <div className="decoration-content">
              <h2>Start Your Learning Journey Today!</h2>
              <ul className="benefits-list">
                <li>✓ Access to 50+ practice questions</li>
                <li>✓ Track your weak topics</li>
                <li>✓ Get detailed explanations</li>
                <li>✓ Progress tracking</li>
                <li>✓ Completely free</li>
              </ul>
              <div className="decoration-stats">
                <div className="stat">
                  <span className="stat-number">500+</span>
                  <span className="stat-label">Active Users</span>
                </div>
                <div className="stat">
                  <span className="stat-number">95%</span>
                  <span className="stat-label">Success Rate</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="signup-footer">
        <p>&copy; {new Date().getFullYear()} PrepUp. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default SignUp;