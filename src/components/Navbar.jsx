import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import styled from 'styled-components';
import { useAuth } from '../contexts/AuthContext';

const Nav = styled.nav`
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 16px;
  background: #007cb0;
  color: white;
  position: relative;

  @media (max-width: 600px) {
    flex-direction: row;
    padding: 12px;
  }
`;

const Logo = styled.div`
  font-weight: bold;
  font-size: 1.25rem;
  letter-spacing: 1px;
  margin-right: 2rem;
`;

const NavLinks = styled.div`
  display: flex;
  align-items: center;

  & > a {
    color: white;
    margin: 0 1rem;
    text-decoration: none;
    font-size: 1rem;
  }

  @media (max-width: 600px) {
    flex-direction: column;
    align-items: stretch;
    position: absolute;
    top: 56px;
    left: 0;
    width: 100vw;
    background: #007cb0;
    z-index: 10;
    padding: 12px 0;

    transform: ${({ $open }) => ($open ? 'translateY(0)' : 'translateY(-200%)')};
    opacity: ${({ $open }) => ($open ? 1 : 0)};
    pointer-events: ${({ $open }) => ($open ? 'all' : 'none')};
    transition: all 0.3s;

    & > a {
      margin: 8px 0;
      width: 100%;
      text-align: left;
      padding: 12px 16px;
      font-size: 1.1rem;
    }
    /* Don't add button styling here, let LogoutBtn handle its own style */
  }
`;

const LogoutBtn = styled.button`
  background: #da291c;
  color: white;
  border: none;
  padding: 8px 16px;
  cursor: pointer;
  border-radius: 4px;
  margin-left: 1.5rem;
  font-size: 1rem;

  @media (max-width: 600px) {
    background: #da291c;
    width: 100%;
    margin: 8px 0 0 0;
    border-radius: 0;
    font-size: 1.1rem;
    text-align: left;
    padding: 12px 16px;
  }
`;

const Hamburger = styled.button`
  display: none;
  @media (max-width: 600px) {
    display: block;
    background: transparent;
    border: none;
    color: white;
    font-size: 2rem;
    cursor: pointer;
    position: relative;
    z-index: 20;
  }
`;

const NavBar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);

  if (!user) return null;

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <Nav>
      <Logo>DeloitteApp</Logo>
      <Hamburger
        aria-label="Toggle navigation"
        onClick={() => setOpen((prev) => !prev)}
      >
        &#9776;
      </Hamburger>
      <NavLinks $open={open}>
        <Link to="/dashboard" onClick={() => setOpen(false)}>
          Dashboard
        </Link>
        <Link to="/profile" onClick={() => setOpen(false)}>
          Profile
        </Link>
        <LogoutBtn onClick={handleLogout}>Logout</LogoutBtn>
      </NavLinks>
    </Nav>
  );
};

export default NavBar;