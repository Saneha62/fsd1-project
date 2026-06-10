import { useContext, useState } from 'react';
import { Link, Navigate } from 'react-router-dom';
import { AuthContext } from '../contexts/AuthContext.jsx';

export default function Login() {
  const { user, login } = useContext(AuthContext);
  const [form, setForm] = useState({ name: '', role: 'customer' });

  if (user) {
    return <Navigate to="/dashboard" replace />;
  }

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim()) return;
    login(form);
  };

  return (
    <div className="page auth-page">
      <div className="auth-panel">
        <h2>Welcome Back</h2>
        <p>Login to access CineVerse and book your next movie.</p>
        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Name
            <input
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Enter your name"
              required
            />
          </label>
          <label>
            Role
            <select value={form.role} onChange={(e) => setForm({ ...form, role: e.target.value })}>
              <option value="customer">Customer</option>
              <option value="owner">Theatre Owner</option>
              <option value="admin">Admin</option>
            </select>
          </label>
          <button type="submit" className="btn btn-primary">Login</button>
          <p>
            New here? <Link to="/register">Create an account</Link>
          </p>
        </form>
      </div>
    </div>
  );
}
