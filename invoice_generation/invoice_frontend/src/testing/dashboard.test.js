import React from "react";
import { render, screen, fireEvent } from '@testing-library/react';
import '@testing-library/jest-dom';
import Dashboard from "../templates/dashboard";
import Invoice from "../templates/invoice";
import { BrowserRouter, Routes, Route } from "react-router-dom";

test('renders dashboard component without crashing', () => {
    render(
        <BrowserRouter>
            <Dashboard />
        </BrowserRouter>
    );
    // Check for heading
    expect(screen.getByRole('heading', { name: /Welcome/i })).toBeInTheDocument();
});

test('tests for adding product', () => {
    render(
        <BrowserRouter>
            <Dashboard />
        </BrowserRouter>
    );
    // Check for heading
    expect(screen.getByRole('heading', { name: /Add Your Product/i })).toBeInTheDocument();

    // Check for labels
    expect(screen.getByLabelText(/Item Name/i)).toBeInTheDocument();
    expect(screen.getByLabelText(/Item Price/i)).toBeInTheDocument();

    // Check for input fields
    expect(screen.getByTestId('item-name')).toBeInTheDocument();
    expect(screen.getByTestId('item-price')).toBeInTheDocument();

    // Check for add button
    expect(screen.getByRole('button', { name: /Add Product/i })).toBeInTheDocument();

    // Fire event to add product with empty fields
    fireEvent.click(screen.getByRole('button', { name: /Add Product/i }));
    expect(screen.getByText(/Both item name and price are required./i)).toBeInTheDocument();

    // Fill the form and add product
    fireEvent.change(screen.getByLabelText(/Item Name/i), { target: { value: 'Test Product' } });
    fireEvent.change(screen.getByLabelText(/Item Price/i), { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /Add Product/i }));
    // expect no error to be displayed
    expect(screen.queryByText(/Both item name and price are required./i)).toBeNull();

    // Check if product is added to the table
    expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
    expect(screen.getByText(/\$10\.00/i)).toBeInTheDocument();
});

test('rendering table and goto invoice button on adding product', () => {
    render(
        <BrowserRouter>
            <Dashboard />
        </BrowserRouter>
    );

    // Fill the form and add product
    fireEvent.change(screen.getByLabelText(/Item Name/i), { target: { value: 'Test Product' } });
    fireEvent.change(screen.getByLabelText(/Item Price/i), { target: { value: '10' } });
    fireEvent.click(screen.getByRole('button', { name: /Add Product/i }));

    // Check if product is added to the table
    expect(screen.getByText(/Test Product/i)).toBeInTheDocument();
    expect(screen.getByText(/\$10\.00/i)).toBeInTheDocument();

    // Check for the Go to Invoice Page button
    expect(screen.getByRole('button', { name: /Go to Invoice Page/i })).toBeInTheDocument();

    // Check for remove button and its functionality
    fireEvent.click(screen.getByRole('button', { name: /Remove/i }));
    expect(screen.queryByText(/Test Product/i)).not.toBeInTheDocument();
});

console.log(screen.debug()); // Logs the entire rendered HTML


test('final invoice submission on clicking go to invoice page and displaying passed items', async () => {
    render(
        <BrowserRouter>
            <Routes>
                <Route path="/" element={<Dashboard />} />
                <Route path="/invoice" element={<Invoice />} />
            </Routes>
        </BrowserRouter>
    );

    // Simulate adding a product
    fireEvent.change(screen.getByTestId('item-name'), { target: { value: 'Product 1' } });
    fireEvent.change(screen.getByTestId('item-price'), { target: { value: '100' } });
    fireEvent.click(screen.getByRole('button', { name: /Add/i }));

    // Check for the Go to Invoice Page button and navigate
    fireEvent.click(screen.getByRole('button', { name: /Go to Invoice Page/i }));

    // check for the Invoice page elements to be in the document
        expect(screen.getByText('Invoice Generator')).toBeInTheDocument();
        expect(screen.getByText('Select a product')).toBeInTheDocument();

    // Simulate selecting a product from the dropdown
    fireEvent.change(screen.getByLabelText('Product:'), { target: { value: 'Product 1' } });

    // Add the product to the invoice
    fireEvent.click(screen.getByRole('button', { name: /Add to Invoice/i }));

    // Wait for the product to be added to the table
        expect(screen.getByText('Product 1')).toBeInTheDocument();
});

