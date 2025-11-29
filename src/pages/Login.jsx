import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../contexts/AuthContext';

// Wrapper centers content vertically and horizontally
const LoginWrapper = styled.div`
  min-height: 100vh; // Take full screen height
  display: flex;
  align-items: center;
  justify-content: center;
  background: #f4f7fa; // Or your app's background

  @media (max-width: 600px) {
    padding: 32px 0;
  }
`;


const Container = styled.div`
  max-width: 400px;
  margin: 48px auto;
  padding: 32px;
  background: white;
  border-radius: 8px;
  box-shadow: 0 0 16px #bbb;
  justify-content: center;
  align-items: center;

  @media (max-width: 600px) {
    margin: 24px;
    padding: 16px;
    justify-content: center;
    align-items: center;
  }
`;

const Input = styled.input`
  width: 100%;
  padding: 8px;
  margin: 12px 0;
  border-radius: 4px;
  border: 1px solid #ccc;
`;

const Button = styled.button`
  width: 100%;
  padding: 10px;
  background: #007cb0;
  color: white;
  border: none;
  border-radius: 4px;
  margin-top: 16px;
  font-size: 1rem;
    &:focus {
    outline: 3px solid #FFD100;
  }
`;

const Error = styled.div`
  color: #da291c;
  margin: 8px 0;
`;

const Login = () => {
  const { user, login } = useAuth();
  const navigate = useNavigate();

  const [fields, setFields] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  if (user) {
    navigate('/dashboard');
  }

  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
    setError('');
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const result = login(fields);

    if (result.success) {
      navigate('/dashboard', { replace: true });
    } else {
      setError(result.message);
    }
  };

  return (
    <LoginWrapper>
      <Container>
        <h2>Login</h2>
        <form onSubmit={handleSubmit} data-testid="login-form">
          <label htmlFor="username" name="username">Username</label>
          <Input id="username" name="username" type="text" onChange={handleChange} value={fields.username} autoComplete="username" />
          <label htmlFor="password">Password</label>
          <Input id="password" name="password" type="password" onChange={handleChange} value={fields.password} autoComplete="current-password" />
          {error && <Error>{error}</Error>}
          <Button type="submit">Login</Button>
        </form>
        <p>Hint: test / password</p>
      </Container>
    </LoginWrapper>
  );
};

export default Login;