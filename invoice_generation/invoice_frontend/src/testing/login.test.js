// Login.test.js
import Login from "../templates/login";
import React from "react";
import { BrowserRouter } from "react-router-dom";
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';

describe('Login Component', () => {
    test('renders login component without crashing', () => {
        render(
            <BrowserRouter>
                <Login />
            </BrowserRouter>
        );
        // Check heading
        expect(screen.getByRole('heading', { name: /login/i })).toBeInTheDocument();
        // Check username label and textfield
        expect(screen.getByLabelText(/username/i)).toBeInTheDocument();
        expect(screen.getByTestId('username')).toBeInTheDocument();
        // Check password label and password field
        expect(screen.getByLabelText(/password/i)).toBeInTheDocument();
        expect(screen.getByTestId('password')).toBeInTheDocument();
        // Check login button
        expect(screen.getByRole('button', { name: /login/i })).toBeInTheDocument();
        // Check signup link
        expect(screen.getByText(/don't have an account?/i)).toBeInTheDocument();
        expect(screen.getByRole('link', { name: /sign up/i })).toHaveAttribute('href', '/register');
    });

    test('shows error message when form is submitted with empty fields', () => {
        render(
            <BrowserRouter>
                <Login />
            </BrowserRouter>
        );
        // Submit form with empty fields
        fireEvent.click(screen.getByRole('button', { name: /login/i }));
        // Check for error message
        expect(screen.getByTestId('error-message')).toHaveTextContent('Both fields are required');
    });

    test('submits the form when fields are filled', () => {
        render(
            <BrowserRouter>
                <Login />
            </BrowserRouter>
        );
        // Fill in username and password
        fireEvent.change(screen.getByTestId('username'), { target: { value: 'testuser' } });
        fireEvent.change(screen.getByTestId('password'), { target: { value: 'password123' } });
        // Submit form
        fireEvent.click(screen.getByRole('button', { name: /login/i }));
        // Check that error message is not displayed
        expect(screen.queryByTestId('error-message')).toBeNull();
    });
});
