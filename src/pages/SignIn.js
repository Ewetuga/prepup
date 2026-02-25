import React, { useState , useEffect } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import '../SignIn.css';
import Quiz from './quiz';

const SignIn = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    username: '',
    password: '',
    rememberMe: false
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);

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

    if (!formData.username.trim()) {
      newErrors.username = 'Username is required';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    }

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validateForm();
    
    if (Object.keys(newErrors).length === 0) {
      // Here you would typically make an API call to authenticate the user
      console.log('Sign in submitted:', formData);
      // Navigate to dashboard or home after successful signin
      navigate('/quiz');
    } else {
      setErrors(newErrors);
    }
  };

  return (
    <div className="signin-wrapper">
      {/* Header with Navbar */}
      <header className="signin-header">
        <nav className="signin-navbar">
          <div className="signin-logo">
            <Link to="/">
              <span className="logo-icon">📚</span>
              <span className="logo-text">PrepUp</span>
            </Link>
          </div>
          <ul className="nav-menu">
            <li><Link to="/" className="nav-link">Home</Link></li>
            <li><Link to="/signup" className="nav-link">Sign Up</Link></li>
          </ul>
        </nav>
      </header>

      {/* Main Content */}
      <main className="signin-main">
        <div className="signin-container">
          {/* Sign In Card */}
          <div className="signin-card">
            <div className="signin-header-content">
              <h1 className="signin-title">Welcome Back! <span className="icon">👋</span></h1>
              <p className="signin-subtitle">Sign in to continue your learning journey</p>
            </div>

            <form onSubmit={handleSubmit} className="signin-form">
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
                    placeholder="Enter your password"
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
              </div>

              {/* Remember Me & Forgot Password */}
              <div className="form-options">
                <label className="checkbox-label">
                  <input
                    type="checkbox"
                    name="rememberMe"
                    checked={formData.rememberMe}
                    onChange={handleChange}
                  />
                  <span className="checkbox-text">Remember me</span>
                </label>
                <Link to="/forgot-password" className="forgot-password">
                  Forgot Password?
                </Link>
              </div>

              {/* Submit Button */}
     <button type="submit" className="signin-submit-btn">
  Sign In
</button>
            </form>

            {/* Divider */}
            <div className="divider">
              <span>PrepUp</span>
            </div>

            {/* Social Sign In Options */}
            {/* <div className="social-signin">
              <button className="social-btn google">
                <span className="social-icon">G</span>
                Google
              </button>
              <button className="social-btn facebook">
                <span className="social-icon">f</span>
                Facebook
              </button>
            </div> */}

            {/* Sign Up Link */}
            <p className="signup-link">
              Don't have an account? <Link to="/signup">Create one now</Link>
            </p>
          </div>

          {/* Decorative Side */}
          <div className="signin-decoration">
            <div className="decoration-content">
              <h2>Ready to Learn?</h2>
              <div className="quote-container">
                <p className="quote">
                  "Education is the most powerful weapon which you can use to change the world."
                </p>
                <p className="quote-author">- Nelson Mandela</p>
              </div>
              <div className="features-preview">
                <div className="feature-preview-item">
                  <span className="feature-icon">
                 <span className="icon">&#128200;</span> 
                  </span>
                  <div className="feature-text">
                    <h4>Track Progress</h4>
                    <p>Monitor your improvement over time</p>
                  </div>
                </div>
                <div className="feature-preview-item">
                  <span className="feature-icon"><span className="icon">&#128269;</span> </span>
                  <div className="feature-text">
                    <h4>Identify Weak Topics</h4>
                    <p>Focus on areas that need improvement</p>
                  </div>
                </div>
                <div className="feature-preview-item">
                  <span className="feature-icon"><span className="icon">&#128161;</span> </span>
                  <div className="feature-text">
                    <h4>Instant Feedback</h4>
                    <p>Get explanations immediately</p>
                  </div>
                </div>
              </div>
              <div className="signin-stats">
                <div className="stat">
                  <span className="stat-number">1000+</span>
                  <span className="stat-label">Happy Students</span>
                </div>
                <div className="stat">
                  <span className="stat-number">50+</span>
                  <span className="stat-label">Practice Questions</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="signin-footer">
        <p>&copy; {new Date().getFullYear()} PrepUp. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default SignIn;