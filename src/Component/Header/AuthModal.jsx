
import React, { useState } from 'react';
import './AuthModal.css';

const AuthModal = ({ show, onClose, onLogin }) => {
  const [isLogin, setIsLogin] = useState(true);
  const [username, setUsername] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [number, setNumber] = useState('');
  const [address, setAddress] = useState('');
  const [profileImage, setProfileImage] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (isLogin) {
      const userData = JSON.parse(localStorage.getItem('userAccount') || '{}');
      if (userData.email === email && userData.password === password) {
        onLogin();
        onClose();
        setEmail('');
        setPassword('');
      } else {
        alert('Invalid credentials');
      }
    } else {
      if (password === confirmPassword) {
        localStorage.setItem('userAccount', JSON.stringify({ username, email, password, number, address, profileImage }));
        onLogin();
        onClose();
        setUsername('');
        setEmail('');
        setPassword('');
        setConfirmPassword('');
        setNumber('');
        setAddress('');
        setProfileImage('');
      } else {
        alert('Passwords do not match');
      }
    }
  };

  if (!show) return null;

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>×</button>
        <h2>{isLogin ? 'Login' : 'Register'}</h2>
        <form onSubmit={handleSubmit} className='login-form'>
          {!isLogin && (
            <input
              type="text"
              placeholder="Username"
              value={username}
              onChange={(e) => setUsername(e.target.value)}
              required
              className='loginInput'
            />
          )}
          <input
            type="email"
            placeholder="Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            className='loginInput'
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            className='loginInput'
          />
          {!isLogin && (
            <>
              <input
                type="password"
                placeholder="Confirm Password"
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                required
                className='loginInput'
              />
              <input
                type="tel"
                placeholder="Phone Number"
                value={number}
                onChange={(e) => setNumber(e.target.value)}
                required
                className='loginInput'
              />
              <input
                type="text"
                placeholder="Address"
                value={address}
                onChange={(e) => setAddress(e.target.value)}
                required
                className='loginInput'
              />
              <input
                type="file"
                accept="image/*"
                onChange={(e) => {
                  const file = e.target.files[0];
                  if (file) {
                    const reader = new FileReader();
                    reader.onload = () => setProfileImage(reader.result);
                    reader.readAsDataURL(file);
                  }
                }}
                className='loginInput'
              />
            </>
          )}
          <button type="submit" className='loginBtn'>{isLogin ? 'Login' : 'Register'}</button>
        </form>
        <p onClick={() => setIsLogin(!isLogin)} className='loginMsg'>
          {isLogin ? 'Need to register?' : 'Already have an account?'}
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
