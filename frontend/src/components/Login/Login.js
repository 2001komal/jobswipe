import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import {
  Mail,
  Lock,
  ArrowRight,
  ArrowLeft,
  Chrome,
  Linkedin,
  Github,
  Zap,
} from 'lucide-react';
import styles from './Login.module.css';

import { loginUser, createAccount } from '../../services/AuthService';

// --- Reusable Components ---
const InputField = ({ id, type, placeholder, icon: Icon, value, onChange }) => (
  <div className={styles.inputWrapper}>
    <Icon className={styles.inputIcon} />
    <input
      id={id}
      type={type}
      placeholder={placeholder}
      value={value}
      onChange={onChange}
      className={styles.authInput}
      required
    />
  </div>
);

const SocialButton = ({ icon: Icon, text, colorClass }) => (
  <button
    className={`${styles.socialButton} ${styles[colorClass]}`}
    onClick={() => console.log(`Attempting login with ${text}`)}
  >
    <Icon className={styles.socialIcon} />
    Continue with {text}
  </button>
);

// --- Auth Form Component ---
const AuthForm = ({ isLogin, toggleMode }) => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!isLogin && password !== confirmPassword) {
      alert('Passwords do not match!');
      return;
    }

    try {
      if (isLogin) {
        const res = await loginUser(email, password);

        if (res.success) {
          alert(res.message || 'Login successful');

          localStorage.setItem('userRole', res.role);
          localStorage.setItem('userEmail', email);

          switch (res.role?.toLowerCase()) {
            case 'admin':
              navigate('/admin/dashboard');
              break;
            case 'employer':
              navigate('/employer/dashboard');
              break;
            case 'user':
            default:
              navigate('/user/dashboard');
              break;
          }
        } else {
          alert(res.message || 'Invalid credentials');
        }
      } else {
        const res = await createAccount(email, password);

        alert(res.message || 'Signup successful! Please login.');
        if (res.success) toggleMode();
      }
    } catch (err) {
      console.error(err);
      alert('Operation failed. Please try again.');
    }
  };

  return (
    <div className={styles.authCard}>
      <h1 className={styles.cardTitle}>
        {isLogin ? 'Welcome Back!!' : 'Create Account!!'}
      </h1>
      <p className={styles.cardSubtitle}>
        {isLogin
          ? 'Log in to continue your job search.'
          : 'Join JobVibes to find your dream role.'}
      </p>

      <div className={styles.socialButtonsContainer}>
        <SocialButton icon={Chrome} text="Google" colorClass="google" />
        <SocialButton icon={Linkedin} text="LinkedIn" colorClass="linkedin" />
        <SocialButton icon={Github} text="GitHub" colorClass="github" />
      </div>

      <div className={styles.separatorContainer}>
        <div className={styles.separatorLine}></div>
        <span className={styles.separatorText}>OR</span>
        <div className={styles.separatorLine}></div>
      </div>

      <form onSubmit={handleSubmit}>
        <InputField
          id="email"
          type="email"
          placeholder="Email Address"
          icon={Mail}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />

        <InputField
          id="password"
          type="password"
          placeholder="Password"
          icon={Lock}
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {!isLogin && (
          <InputField
            id="confirm-password"
            type="password"
            placeholder="Confirm Password"
            icon={Lock}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}

        {isLogin && (
          <div className={styles.forgotPasswordContainer}>
            <a href="#" className={styles.forgotLink}>
              Forgot Password?
            </a>
          </div>
        )}

        <button type="submit" className={styles.submitButton}>
          {isLogin ? (
            <>
              Log In <ArrowRight className={styles.submitIcon} />
            </>
          ) : (
            <>
              Sign Up <ArrowRight className={styles.submitIcon} />
            </>
          )}
        </button>
      </form>

      <div className={styles.switchCtaContainer}>
        <p className={styles.switchCtaText}>
          {isLogin ? "Don't have an account?" : 'Already have an account?'}
        </p>
        <button onClick={toggleMode} className={styles.switchCtaButton}>
          {isLogin ? (
            <>
              Sign Up Here <ArrowRight className={styles.switchCtaIcon} />
            </>
          ) : (
            <>
              Log In Here <ArrowLeft className={styles.switchCtaIcon} />
            </>
          )}
        </button>
      </div>
    </div>
  );
};

// --- Main Login Component ---
const Login = () => {
  const [isLogin, setIsLogin] = useState(true);
  const toggleMode = () => setIsLogin((prev) => !prev);

  return (
    <div className={styles.pageContainer}>
      <div className={styles.brandingContainer}>
        <Zap className={styles.brandingIcon} style={{ color: 'black' }} />
        <span className={styles.brandingText}>
          <span className={styles.job}>Job</span>
          <span className={styles.vibes}>Vibes</span>
        </span>
      </div>

      <AuthForm isLogin={isLogin} toggleMode={toggleMode} />
    </div>
  );
};

export default Login;
