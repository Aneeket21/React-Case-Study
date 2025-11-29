import React, { useState } from 'react';
import styled from 'styled-components';
import { useAuth } from '../contexts/AuthContext';

const ProfileCard = styled.div`
  max-width: 400px;
  margin: 32px auto;
  background: white;
  border-radius: 8px;
  padding: 32px;
  box-shadow: 0 0 16px #e1e1e1;
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text};
`;

const Button = styled.button`
  padding: 8px 16px;
  margin: 8px 8px 0 0;
  border: none;
  border-radius: 4px;
  background: #007cb0;
  color: white;
  cursor: pointer;
  &:hover {
    background: #005587;
  };
      &:focus {
    outline: 3px solid #FFD100;
  }
  background: ${({ theme }) => theme.button};
  color: ${({ theme }) => theme.buttonText};
`;

const Input = styled.input`
  padding: 4px 8px;
  margin: 4px 0;
  width: 100%;
  border-radius: 4px;
  border: 1px solid #bbbdbf;
  &:focus {
    outline: 3px solid #007cb0;
    outline-offset: 1px;
  }
`;

const Profile = () => {
  const { user } = useAuth();

  // State for edit mode and form fields
  const [editMode, setEditMode] = useState(false);
  const [fields, setFields] = useState({
    username: user?.username || '',
    name: 'Test User',
    email: 'test.user@example.com',
  });

  // Store original values for cancellation
  const [originalFields, setOriginalFields] = useState(fields);

  const handleChange = (e) => {
    setFields({ ...fields, [e.target.name]: e.target.value });
  };

  const handleEdit = () => {
    setOriginalFields(fields);
    setEditMode(true);
  };

  const handleCancel = () => {
    setFields(originalFields);
    setEditMode(false);
  };

  const handleSave = () => {
    // Here, you could call a backend API or update context
    setEditMode(false);
    // Optionally, show a success message here
  };

  return (
    <ProfileCard>
      <h2>Profile</h2>
      {editMode ? (
        <>
          <p>
            <strong>Username:</strong>
            <Input
              name="username"
              value={fields.username}
              onChange={handleChange}
            />
          </p>
          <p>
            <strong>Name:</strong>
            <Input
              name="name"
              value={fields.name}
              onChange={handleChange}
            />
          </p>
          <p>
            <strong>Email:</strong>
            <Input
              name="email"
              value={fields.email}
              onChange={handleChange}
            />
          </p>
          <Button onClick={handleSave}>Save</Button>
          <Button onClick={handleCancel} style={{ background: "#97999B" }}>Cancel</Button>
        </>
      ) : (
        <>
          <p>
            <strong>Username:</strong> {fields.username}
          </p>
          <p>
            <strong>Name:</strong> {fields.name}
          </p>
          <p>
            <strong>Email:</strong> {fields.email}
          </p>
          <Button onClick={handleEdit}>Edit</Button>
        </>
      )}
    </ProfileCard>
  );
};

export default Profile;