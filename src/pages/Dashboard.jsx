import React from 'react';
import styled from 'styled-components';
import { useAuth } from '../contexts/AuthContext';

const Card = styled.div`
  max-width: 600px;
  margin: 32px auto;
  background: white;
  border-radius: 8px;
  padding: 32px;
  box-shadow: 0 0 16px #e1e1e1;
  text-align: center;
`;

const Dashboard = () => {
  const { user } = useAuth();
  return (
    <Card>
      <h2>Welcome, {user?.username}!</h2>
      <p>This is your dashboard. You are now logged in.</p>
    </Card>
  );
};

export default Dashboard;