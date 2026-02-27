import React, { useState } from 'react';
import { signup, login as loginApi } from '../api/auth';

/**
 * A simple login/signup component that toggles between modes.
 * Props:
 *   onClose()          - called when the user wants to close the form (e.g. after success or cancel)
 *   onLogin(userData)  - called after a successful sign‑in (passes back user info)
 */
export default function Login({ onClose = () => {}, onLogin = () => {} }) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [formData, setFormData] = useState({ name: '', email: '', password: '', confirm: '' });
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(false);

  const toggleMode = () => {
    setIsSignUp((prev) => !prev);
    setMessage('');
    setFormData({ name: '', email: '', password: '', confirm: '' });
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage('');

    // basic client‑side validation
    if (isSignUp && formData.password !== formData.confirm) {
      setMessage('Passwords do not match');
      return;
    }

    setLoading(true);
    try {
      if (isSignUp) {
        // POST to /auth/signup on the server
        await signup({
          name: formData.name,
          email: formData.email,
          password: formData.password,
        });
        setMessage('Registration successful – you can now sign in');
        setIsSignUp(false);
        setFormData({ name: '', email: '', password: '', confirm: '' });
      } else {
        const resp = await loginApi({
          email: formData.email,
          password: formData.password,
        });
        const user = resp.user;
        setMessage('Login successful');
        onLogin(user);
        onClose();
      }
    } catch (err) {
      console.error(err);
      // err may be an object returned from auth API
      const errorMsg = err.error || err.message || 'An error occurred';
      setMessage(errorMsg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black/50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-lg max-w-md w-full p-6">
        <h2 className="text-2xl font-semibold mb-4">
          {isSignUp ? 'Create Account' : 'Sign In'}
        </h2>
        <form onSubmit={handleSubmit}>
          {isSignUp && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">Name</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
          )}
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Email</label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>
          <div className="mb-4">
            <label className="block text-sm font-medium mb-1">Password</label>
            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              required
              className="w-full border rounded px-3 py-2"
            />
          </div>
          {isSignUp && (
            <div className="mb-4">
              <label className="block text-sm font-medium mb-1">
                Confirm Password
              </label>
              <input
                type="password"
                name="confirm"
                value={formData.confirm}
                onChange={handleChange}
                required
                className="w-full border rounded px-3 py-2"
              />
            </div>
          )}
          {message && <p className="mb-2 text-sm text-red-600">{message}</p>}
          <div className="flex items-center justify-between">
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:opacity-50"
            >
              {loading ? 'Please wait...' : isSignUp ? 'Register' : 'Sign In'}
            </button>
            <button
              type="button"
              onClick={onClose}
              className="text-sm text-gray-600 hover:underline"
            >
              Cancel
            </button>
          </div>
        </form>
        <p className="mt-4 text-center text-sm">
          {isSignUp ? (
            <>
              Already have an account?{' '}
              <button
                type="button"
                className="text-blue-600 hover:underline"
                onClick={toggleMode}
              >
                Sign in
              </button>
            </>
          ) : (
            <>
              Don't have an account?{' '}
              <button
                type="button"
                className="text-blue-600 hover:underline"
                onClick={toggleMode}
              >
                Sign up
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
}
