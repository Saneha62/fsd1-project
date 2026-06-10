import { useContext, useState } from 'react';
import { Navigate, Link } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.jsx';

export default function Register() {
  const { user, register } = useContext(AuthContext);
  const [form, setForm] = useState({ name: '', email: '', password: '' });

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim()) return;
    register(form);
  };

  return (
    <div className="page auth-page">
      <div className="auth-panel">
        <h2>Create Account</h2>
        <p>Register to start booking movies instantly.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Name
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Name"
              required
            />
          </label>
          <label>
            Email
            <input
              type="email"
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="Email"
              required
            />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={(e) => setForm({ ...form, password: e.target.value })}
              placeholder="Password"
              required
            />
          </label>
          <button type="submit" className="btn btn-primary">Register</button>
          <p>
            Already have an account? <Link to="/login">Login</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
