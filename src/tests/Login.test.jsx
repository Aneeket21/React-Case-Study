import '@testing-library/jest-dom';
import { render, screen, fireEvent } from '@testing-library/react';
import { MemoryRouter } from 'react-router-dom';
import { AuthProvider } from '../contexts/AuthContext';
import Login from '../pages/Login';

function setup() {
  render(
    <AuthProvider>
      <MemoryRouter>
        <Login />
      </MemoryRouter>
    </AuthProvider>
  );
}

test('renders login form', () => {
  setup();
  expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
  expect(screen.getByLabelText(/username/i)).toBeInTheDocument();     
  expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
});

// 1. Test for error on empty submit
test('shows an error when submitting empty form', async () => {
  setup();
  fireEvent.click(screen.getByRole('button', { name: /login/i }));
  expect(await screen.findByText(/required|please enter/i)).toBeInTheDocument(); // Adjust error text to match your app
});

// 2. Test for success on valid credentials
test('submits form with valid username and password', async () => {
  setup();
  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: 'test' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password' } });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

// 3. Test for success on type password
  test('password field should have type password', () => {
  setup();
  const passwordInput = screen.getByLabelText(/password/i);
  expect(passwordInput).toHaveAttribute('type', 'password');
});

//edge cases

test('shows error for username input with only spaces', async () => {
  setup();
  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: '     ' } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'password' } });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));

  expect(await screen.findByText(/invalid|required/i)).toBeInTheDocument();
});

test('handles very long username gracefully', async () => {
  setup();
  const longUser = 'a'.repeat(256);
  fireEvent.change(screen.getByLabelText(/username/i), { target: { value: longUser } });
  fireEvent.change(screen.getByLabelText(/password/i), { target: { value: 'somepassword' } });
  fireEvent.click(screen.getByRole('button', { name: /login/i }));
  expect(await screen.findByText(/too long|invalid|success|welcome/i)).toBeInTheDocument();
});

});
