// App.test.js
import React from 'react';
import { render, screen } from '@testing-library/react';
import App from './App';
import '@testing-library/jest-dom';

// Mock components to be rendered
const mockHomeContent = 'Home Page Content'; 
const mockLoginContent = 'Login Page Content';
const mockRegisterContent = 'Register Page Content';
const mockDashboardContent = 'Dashboard Page Content';
const mockInvoiceContent = 'Invoice Page Content';
const mockTrailApiContent = 'Trail API Page Content';

// Mocking actual components with simple text for testing
// mocking is a process of creating duplicate and testing it instead on original.
jest.mock('./templates/home', () => () => <div>{mockHomeContent}</div>);
jest.mock('./templates/login', () => () => <div>{mockLoginContent}</div>);
jest.mock('./templates/register', () => () => <div>{mockRegisterContent}</div>);
jest.mock('./templates/dashboard', () => () => <div>{mockDashboardContent}</div>);
jest.mock('./templates/invoice', () => () => <div>{mockInvoiceContent}</div>);
jest.mock('./templates/trail_api', () => () => <div>{mockTrailApiContent}</div>);

test('renders Home page by default', () => {
  render(
      <App />
  );
  expect(screen.getByText(mockHomeContent)).toBeInTheDocument();
});

test('renders Login page when navigating to /login', () => {
  window.history.pushState({}, 'Login Page', '/login');
  render(
      <App />
  );
  expect(screen.getByText(mockLoginContent)).toBeInTheDocument();
});

test('renders Register page when navigating to /register', ()=> {
  window.history.pushState({}, 'Register Page', '/register');
  render(
      <App />
  );
  expect(screen.getByText(mockRegisterContent)).toBeInTheDocument();
});

test('renders dashboard page when navigated to /dashboard',()=> {
  window.history.pushState({}, 'Dashboard Page', '/dashboard');
  render(
    <App/>
  );
  expect(screen.getByText(mockDashboardContent)).toBeInTheDocument();
});

test('renders invoice page when navigated to /invoice', ()=> {
  window.history.pushState({}, 'Invoice page', '/invoice');
  render(
    <App/>
  );
  expect(screen.getByText(mockInvoiceContent)).toBeInTheDocument();
});

test('renders api content from flask on successful connection', ()=> {
  window.history.pushState({}, 'Trailapi page', '/trail_api')
  render(
    <App/>
  );
  expect(screen.getByText(mockTrailApiContent)).toBeInTheDocument();
});