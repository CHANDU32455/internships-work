// Register.test.js
import Register from "../templates/register";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Register Component', () => {
    test('renders register component without crashing', () => {
        render(
            <BrowserRouter>
                <Register />
            </BrowserRouter>
        );
        // Check heading
        expect(screen.getByRole('heading', { name: /register/i })).toBeInTheDocument();
        // Check input fields
        expect(screen.getByTestId('username')).toBeInTheDocument();
        expect(screen.getByTestId('password')).toBeInTheDocument();
        expect(screen.getByTestId('company-name')).toBeInTheDocument();
        expect(screen.getByTestId('email')).toBeInTheDocument();
        expect(screen.getByTestId('address')).toBeInTheDocument();
        expect(screen.getByTestId('gstin')).toBeInTheDocument();
        expect(screen.getByTestId('pan')).toBeInTheDocument();
        // Check submit button
        expect(screen.getByRole('button', { name: /register/i })).toBeInTheDocument();
        // Check login link
        expect(screen.getByText(/already have an account\?/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /log in/i })).toHaveAttribute('href', '/login');
    });

    test('shows error message when form is submitted with empty fields', () => {
        render(
            <BrowserRouter>
                <Register />
            </BrowserRouter>
        );
        // Submit form with empty fields
        fireEvent.click(screen.getByRole('button', { name: /register/i }));
        // Check for error alert
        expect(screen.getByRole('alert')).toHaveTextContent('Please complete all required fields.');
    });

    test('submits the form when all fields are filled', () => {
        render(
            <BrowserRouter>
                <Register />
            </BrowserRouter>
        );
        // Fill in all fields
        fireEvent.change(screen.getByTestId('username'), { target: { value: 'testuser' } });
        fireEvent.change(screen.getByTestId('password'), { target: { value: 'password123' } });
        fireEvent.change(screen.getByTestId('company-name'), { target: { value: 'Test Company' } });
        fireEvent.change(screen.getByTestId('email'), { target: { value: 'test@example.com' } });
        fireEvent.change(screen.getByTestId('address'), { target: { value: '123 Test St' } });
        fireEvent.change(screen.getByTestId('gstin'), { target: { value: '1234567890' } });
        fireEvent.change(screen.getByTestId('pan'), { target: { value: 'ABCDE1234F' } });
        // Submit form
        fireEvent.click(screen.getByRole('button', { name: /Register/i }));
        // Check that error message is not displayed
        expect(screen.queryByTestId('error-message')).toBeNull();
    });
    
});
