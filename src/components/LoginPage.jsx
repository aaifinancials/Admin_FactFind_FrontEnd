import React, { useState } from 'react';
import { Form, Button, Card, Container, Modal } from 'react-bootstrap';
import { Link, useNavigate } from 'react-router-dom';
import api from '../api';
import { toast } from 'react-toastify';
import PasswordResetModal from './UserApp/PasswordResetModal/PasswordResetModal';
import useAuthStore from '../stores/authStore';

const LoginPage = () => {
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const [showResetModal, setShowResetModal] = useState(false);

  const { login } = useAuthStore();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const data = new URLSearchParams();
      data.append('username', formData.email);
      data.append('password', formData.password);

      const res = await api.post('/token', data, {
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      });

      login(res.data);
      toast.success("Logged in successful.");
      if (res.data.roles?.includes('admin')) {
        navigate('/');
      }
    } catch (err) {
      setError('Login failed: ' + (err.response?.data?.detail || 'Wrong email or password'));
    }
  };

  return (
    <div className="d-flex justify-content-center bg-light py-5 px-2 min-vh-50">
      <Card className="shadow-lg w-100 mx-2 px-3 py-4" style={{ maxWidth: '600px', borderRadius: '20px' }}>
        <Card.Body>
          <h3 className="text-center mb-3" style={{ color: '#391856' }}>Sign In</h3>
          <p className="text-muted text-center mb-4">
            Login as an Admin
          </p>
          <Form onSubmit={handleSubmit}>
            <Form.Group className="mb-3">
              <Form.Label>Username or Email</Form.Label>
              <Form.Control
                type="text"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your username"
                required
              />
            </Form.Group>
            <Form.Group className="mb-3">
              <Form.Label>Password</Form.Label>
              <Form.Control
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                required
              />
            </Form.Group>
            {error && <div className="text-danger mb-3 text-center">{error}</div>}
            <Button type="submit" className="w-100" variant="primary">
              Login
            </Button>
          </Form>
        </Card.Body>
      </Card>
      <PasswordResetModal show={showResetModal} onHide={() => setShowResetModal(false)} />
    </div>
  );
};

export default LoginPage;
