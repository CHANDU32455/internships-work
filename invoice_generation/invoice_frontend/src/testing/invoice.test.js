import { render, screen, fireEvent } from '@testing-library/react';
import Invoice from '../templates/invoice';
import { MemoryRouter } from 'react-router-dom';
import '@testing-library/jest-dom';

const mockProducts = [
    { name: 'Product 1', price: 100.00 },
    { name: 'Product 2', price: 200.00 }
];

const renderInvoice = (initialState = {}) => {
    return render(
        <MemoryRouter initialEntries={[{ state: { products: mockProducts }, ...initialState }]}>
            <Invoice />
        </MemoryRouter>
    );
};

describe('Invoice Component', () => {
    let consoleSpy;

    beforeEach(() => {
        consoleSpy = jest.spyOn(console, 'log').mockImplementation(() => {});
    });

    afterEach(() => {
        consoleSpy.mockRestore();
    });

    it('renders Invoice component and checks initial state', () => {
        renderInvoice();

        // Check if the title is rendered
        expect(screen.getByText(/Invoice Generator/i)).toBeInTheDocument();

        // Check if input fields are rendered
        expect(screen.getByPlaceholderText(/Enter your name/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Enter your address/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Enter your email/i)).toBeInTheDocument();
        expect(screen.getByPlaceholderText(/Enter your mobile/i)).toBeInTheDocument();

        // Check if the "Add to Invoice" button is rendered
        expect(screen.getByText(/Add to Invoice/i)).toBeInTheDocument();
    });

    test('displays error when adding an invoice item without selecting a product', () => {
        renderInvoice();

        // Click "Add to Invoice" without selecting a product
        fireEvent.click(screen.getByText(/Add to Invoice/i));

        // Check if the error message is displayed
        expect(screen.getByText(/Please select a product/i)).toBeInTheDocument();
    });

    test('adds an item to the invoice and displays it in the table', () => {
        renderInvoice();

        // Select a product
        fireEvent.change(screen.getByLabelText(/Product:/i), { target: { value: 'Product 1' } });
        fireEvent.keyDown(screen.getByLabelText(/Product:/i), { key: 'Enter', code: 'Enter' });

        // Set the quantity
        fireEvent.change(screen.getByPlaceholderText(/Enter quantity/i), { target: { value: '2' } });

        // Click "Add to Invoice"
        fireEvent.click(screen.getByText(/Add to Invoice/i));

        // Check if the item is added to the invoice table
        expect(screen.getByText(/Product 1/i)).toBeInTheDocument();
        expect(screen.getByText('$100.00')).toBeInTheDocument();
        expect(screen.getByText('2')).toBeInTheDocument();
        expect(screen.getByText('$200.00')).toBeInTheDocument();
    });

    test('removes an item from the invoice', () => {
        renderInvoice();

        // Add a product to the invoice
        fireEvent.change(screen.getByLabelText(/Product:/i), { target: { value: 'Product 1' } });
        fireEvent.keyDown(screen.getByLabelText(/Product:/i), { key: 'Enter', code: 'Enter' });
        fireEvent.change(screen.getByPlaceholderText(/Enter quantity/i), { target: { value: '2' } });
        fireEvent.click(screen.getByText(/Add to Invoice/i));

        // Remove the item
        fireEvent.click(screen.getByText(/Remove/i));

        // Check if the item is removed from the table
        expect(screen.queryByText(/Product 1/i)).not.toBeInTheDocument();
    });
// ------------------------------------------------------------------------------------------------------------------------------------
    test('edits the quantity of an invoice item', () => {
        renderInvoice();
    
        // Add a product to the invoice
        fireEvent.change(screen.getByLabelText(/Product:/i), { target: { value: 'Product 1' } });
        fireEvent.keyDown(screen.getByLabelText(/Product:/i), { key: 'Enter', code: 'Enter' });
        fireEvent.change(screen.getByPlaceholderText(/Enter quantity/i), { target: { value: '2' } });
        fireEvent.click(screen.getByText(/Add to Invoice/i));
    
        // Click "Edit" on the item
        fireEvent.click(screen.getByText(/Edit/i));
    
        // Change the quantity
        fireEvent.change(screen.getByDisplayValue('2'), { target: { value: '3' } });
    
        // Ensure the "Save" button is present before clicking
        fireEvent.click(screen.getByTestId('save-button'));
    
        // Check if the item is updated with the new quantity
        expect(screen.getByText('3')).toBeInTheDocument();
        expect(screen.getByText('$300.00')).toBeInTheDocument();
    });
// ------------------------------------------------------------------------------------------------------------------------------------    

    test('validates user details before saving the invoice', () => {
        renderInvoice();

        // Add a product to the invoice
        fireEvent.change(screen.getByLabelText(/Product:/i), { target: { value: 'Product 1' } });
        fireEvent.keyDown(screen.getByLabelText(/Product:/i), { key: 'Enter', code: 'Enter' });
        fireEvent.change(screen.getByPlaceholderText(/Enter quantity/i), { target: { value: '2' } });
        fireEvent.click(screen.getByText(/Add to Invoice/i));

        // Try to save the invoice without entering user details
        fireEvent.click(screen.getByText(/Save Invoice/i));

        // Check if the error message is displayed
        expect(screen.getByText(/All user details fields are required/i)).toBeInTheDocument();
    });

    test('saves the invoice when all fields are valid', () => {
        renderInvoice();

        // Add a product to the invoice
        fireEvent.change(screen.getByLabelText(/Product:/i), { target: { value: 'Product 1' } });
        fireEvent.keyDown(screen.getByLabelText(/Product:/i), { key: 'Enter', code: 'Enter' });
        fireEvent.change(screen.getByPlaceholderText(/Enter quantity/i), { target: { value: '2' } });
        fireEvent.click(screen.getByText(/Add to Invoice/i));

        // Enter user details
        fireEvent.change(screen.getByPlaceholderText(/Enter your name/i), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter your address/i), { target: { value: '123 Main St' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter your email/i), { target: { value: 'john@example.com' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter your mobile/i), { target: { value: '1234567890' } });

        // Save the invoice
        fireEvent.click(screen.getByText(/Save Invoice/i));

        // Check if the invoice is saved (for simplicity, we just log it in the console)
        expect(console.log).toHaveBeenCalledWith('Invoice saved:', expect.any(Object));
    });

    test('generates a PDF when all fields are valid', () => {
        renderInvoice();

        // Add a product to the invoice
        fireEvent.change(screen.getByLabelText(/Product:/i), { target: { value: 'Product 1' } });
        fireEvent.keyDown(screen.getByLabelText(/Product:/i), { key: 'Enter', code: 'Enter' });
        fireEvent.change(screen.getByPlaceholderText(/Enter quantity/i), { target: { value: '2' } });
        fireEvent.click(screen.getByText(/Add to Invoice/i));

        // Enter user details
        fireEvent.change(screen.getByPlaceholderText(/Enter your name/i), { target: { value: 'John Doe' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter your address/i), { target: { value: '123 Main St' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter your email/i), { target: { value: 'john@example.com' } });
        fireEvent.change(screen.getByPlaceholderText(/Enter your mobile/i), { target: { value: '1234567890' } });

        // Generate the PDF
        fireEvent.click(screen.getByText(/Generate PDF/i));

        // Check if the PDF is generated (for simplicity, we just log it in the console)
        expect(console.log).toHaveBeenCalledWith('PDF generated:', expect.any(Object));
    });
});
