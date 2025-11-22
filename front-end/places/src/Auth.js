import React, { useState } from 'react';
import ImageUpload from './ImageUpload';

const Auth = ({ onLogin }) => {
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    password: '',
    image: null
  });
  const [status, setStatus] = useState('idle');
  const [imageError, setImageError] = useState('');

  const inputChangeHandler = event => {
    const { name, value } = event.target;
    setFormState(prev => ({ ...prev, [name]: value }));
  };

  const imageInputHandler = imgFile => {
    setFormState(prev => ({ ...prev, image: imgFile }));
    setImageError('');
  };

  const switchModeHandler = () => {
    setIsLoginMode(prev => !prev);
    setFormState({
      name: '',
      email: '',
      password: '',
      image: null
    });
    setImageError('');
    setStatus('idle');
  };

  const authSubmitHandler = async e => {
    e.preventDefault();
    setStatus('uploading');
    if (!isLoginMode) {
      // SIGNUP
      if (!formState.image || !(formState.image instanceof File)) {
        setImageError('Please select an image file before signup!');
        setStatus('fail');
        return;
      }
      const formData = new FormData();
      formData.append('name', formState.name);
      formData.append('email', formState.email);
      formData.append('password', formState.password);
      formData.append('image', formState.image);

      try {
        const response = await fetch('/api/users/signup', {
          method: 'POST',
          body: formData
        });
        const data = await response.json();
        setStatus(response.ok ? 'success' : 'fail');
        alert(data.message || "Signup successful!");
        if (response.ok && onLogin) {
          onLogin({
            userId: data.userId,
            name: data.name,
            email: data.email,
            image: data.image
          });
        }
      } catch (err) {
        setStatus('fail');
        alert('Signup failed');
      }
    } else {
      // LOGIN
      try {
        const response = await fetch('/api/users/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            email: formState.email,
            password: formState.password
          })
        });
        const data = await response.json();
        setStatus(response.ok ? 'success' : 'fail');
        alert(data.message || "Login successful!");
        if (response.ok && onLogin) {
          onLogin({
            userId: data.userId,
            name: data.name,
            email: data.email,
            image: data.image
          });
        }
      } catch (err) {
        setStatus('fail');
        alert('Login failed');
      }
    }
  };

  return (
    <div>
      <h2>{isLoginMode ? "Login" : "Signup"}</h2>
      <form onSubmit={authSubmitHandler}>
        {!isLoginMode && (
          <>
            <input
              type="text"
              name="name"
              value={formState.name}
              onChange={inputChangeHandler}
              placeholder="Your Name"
              required
            />
            <ImageUpload onInput={imageInputHandler} />
            {imageError && (
              <p style={{ color: 'red', fontWeight: 600 }}>{imageError}</p>
            )}
          </>
        )}
        <input
          type="email"
          name="email"
          value={formState.email}
          onChange={inputChangeHandler}
          placeholder="Email"
          required
        />
        <input
          type="password"
          name="password"
          value={formState.password}
          onChange={inputChangeHandler}
          placeholder="Password"
          required
        />
        <button type="submit" disabled={status === 'uploading'}>
          {isLoginMode ? "LOGIN" : "SIGNUP"}
        </button>
      </form>
      {/* EDITED: Centered & styled switch button */}
      <button
        type="button"
        className="switch-btn"
        onClick={switchModeHandler}
      >
        Switch to {isLoginMode ? "Signup" : "Login"}
      </button>
      {status === 'uploading' && <p>Uploading...</p>}
      {status === 'success' && <p>Success!</p>}
      {status === 'fail' && !imageError && <p>Failed. Please try again.</p>}
    </div>
  );
};

export default Auth;
