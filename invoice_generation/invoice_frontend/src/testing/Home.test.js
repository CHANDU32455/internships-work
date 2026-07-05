import React from "react";
import { BrowserRouter } from "react-router-dom";
import { render, screen, fireEvent} from '@testing-library/react';
import '@testing-library/jest-dom';
import Home from "../templates/home";

test('renders home component without crashing', ()=> {
    render(
        <BrowserRouter>
            <Home/>
        </BrowserRouter>
    );
});

test('renders logo, navigation links, and content on pageload', ()=> {
    render(
        <BrowserRouter>
            <Home/>
        </BrowserRouter>
    );
    
    // Check for logo image
    expect(screen.getByRole('img', { name: /programming stuff logo/i })).toBeInTheDocument();

    // Check for heading
    expect(screen.getByRole('heading', { name: /compsci technologies/i })).toBeInTheDocument();

    // Check navigation links
    expect(screen.getByRole('link', { name: /home/i })).toHaveAttribute('href', '/');
    expect(screen.getByRole('link', { name: /dashboard/i })).toHaveAttribute('href', '/dashboard');
    expect(screen.getByRole('link', { name: /invoice/i })).toHaveAttribute('href', '/invoice');

    // Check for Login and Register links
    expect(screen.getByRole('link', { name: /login/i })).toHaveAttribute('href', '/login');
    expect(screen.getByRole('link', { name: /register/i })).toHaveAttribute('href', '/register');
    
    // Check content paragraphs
    expect(screen.getByText(/welcome to invoice generator!/i)).toBeInTheDocument();
    expect(screen.getByText(/our tool helps you create professional invoices with ease./i)).toBeInTheDocument();
});

test('renders login and register buttons on pageload', ()=> {
    render(
        <BrowserRouter>
            <Home/>
        </BrowserRouter>
    );
    
    // Check for Login and Register links
    expect(screen.getByRole('link', { name: /login/i })).toHaveAttribute('href', '/login');
    expect(screen.getByRole('link', { name: /register/i })).toHaveAttribute('href', '/register');
    // fire them and checking results now,..
    fireEvent.click(screen.getByRole('link', { name: /login/i }));
    fireEvent.click(screen.getByRole('link', { name: /register/i }));
});