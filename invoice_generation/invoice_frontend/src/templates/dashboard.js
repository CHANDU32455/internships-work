import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import '../styles/dashboard.css';

function Dashboard() {
    const [itemName, setItemName] = useState('');
    const [itemPrice, setItemPrice] = useState('');
    const [quantity, setQuantity] = useState(1);
    const [products, setProducts] = useState([]);
    const [stockQuantities, setStockQuantities] = useState({});
    const [error, setError] = useState('');
    const navigate = useNavigate();
    
    const handleAddProduct = () => {
        setError(''); // Clear previous errors
        {/*
        // check if all fields are filled
        if (!itemName || !itemPrice || !quantity) {
            setError('All fields are required.');
            return;
        }
            */}
        // Validate Item Name (letters, numbers, and one underscore or hyphen)
        if (!/^(?=.*[a-zA-Z])([a-zA-Z0-9]*[_-]?[a-zA-Z0-9]*)$/.test(itemName)) {
            alert('Invalid Item Name. It can contain letters, numbers, and only one underscore (_) or hyphen (-).');
            return;
        }
        // Validate Item Price (must be a positive number)
        if (isNaN(itemPrice) || parseFloat(itemPrice) <= 0) {
            setError('Item price must be a positive number.');
            return;
        }
        // Validate Item Price format (no special characters, max two decimal places)
        if (!/^\d+(\.\d{1,2})?$/.test(itemPrice)) {
            setError('Invalid Item Price format.');
            return;
        }
        // Validate Quantity (must be a positive integer)
        if (!/^\d+$/.test(quantity) || parseInt(quantity) <= 0) {
            setError('Quantity must be a positive integer.');
            return;
        }
        const newItem = { name: itemName, price: parseFloat(itemPrice), quantity: parseInt(quantity) };
        console.log(newItem);

        const existingProductIndex = products.findIndex(product => product.name === itemName);

        if (existingProductIndex !== -1) {
            const existingProduct = products[existingProductIndex];
            const sno = existingProductIndex + 1;
            if (existingProduct.price !== newItem.price) {
                setError('Prices does not match check SNO :' + sno);
                return;
            }

            // Update quantity for the existing product
            const updatedProducts = products.map((product, index) => {
                if (index === existingProductIndex) {
                    const updatedQuantity = product.quantity + newItem.quantity;
                    return { ...product, quantity: updatedQuantity };
                }
                return product;
            });
            setProducts(updatedProducts);
        } else {
            setProducts([...products, newItem]);
        }

        // Update stock quantities for the new product
        setStockQuantities(prevStock => ({
            ...prevStock,
            [itemName]: (prevStock[itemName] || 0) + quantity
        }));

        setItemName('');
        setQuantity(1);
        setItemPrice('');
    };
    const handleRemoveProduct = (index) => {
        const updatedProducts = [...products];
        updatedProducts.splice(index, 1);  // splice() removes the elements, even replaces ,...
        setProducts(updatedProducts);
    };

    const handleGoToInvoice = () => {
        if (products.length === 0) {
            setError('No products to generate an invoice.');
            return;
        }
        // passing products and stockQuantities as state in url but hidden with help of useNavigate()
        navigate('/invoice', { state: { products, stockQuantities } });
    };
    const user = localStorage.getItem('username');
    return (
        <div className="dashboard-container">
            <h1 className='dashboard-container-h1'>Welcome {user}</h1>
            <div className="dashboard-content">
                <div className="add-product">
                    <h2>Add Your Product</h2>
                    <label htmlFor="item-name">
                        Item Name:
                        <input
                            id="item-name"
                            type="text"
                            value={itemName}
                            onChange={(e) => setItemName(e.target.value)}
                            placeholder="Enter your product name."
                            className="input-field"
                            data-testid="item-name"
                        />
                    </label>

                    <label htmlFor="item-price">
                        Item Price:
                        <input
                            id="item-price"
                            type="number"
                            value={itemPrice}
                            onChange={(e) => setItemPrice(e.target.value)}
                            placeholder="Enter your product price."
                            className="input-field"
                            min="0"
                            data-testid="item-price"
                        />
                    </label>

                    <label htmlFor='quantity'>
                        Quantity:
                        <input
                            className="input-field"
                            type='number'
                            id='quantity'
                            value={quantity}
                            min="1"
                            onChange={(e) => setQuantity(e.target.value)}
                            placeholder='Enter quantity' />
                    </label>

                    {/* Display error above the Add Product button */}
                    <div className="error-container">
                        {error && <div className="error">{error}</div>}
                    </div>

                    <button className="add-product-button" onClick={handleAddProduct}>Add Product</button>
                </div>

                <div className="table-container">
                    <div className="table-wrapper">
                        <table>
                            <thead>
                                <tr>
                                    <th>Sno</th>
                                    <th>Name</th>
                                    <th>Quantity</th>
                                    <th>Price</th>
                                    <th>Actions</th>
                                </tr>
                            </thead>
                            <tbody>
                                {products.map((product, index) => (
                                    <tr key={index}>
                                        <td>{index + 1}</td>
                                        <td>{product.name}</td>
                                        <td>{product.quantity}</td>
                                        <td>₹ {product.price.toFixed(2)}</td>
                                        <td>
                                            <button className="remove-product-button" onClick={() => handleRemoveProduct(index)}>
                                                Remove
                                            </button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </div>
            </div>

            {/* Global error handling for this page */}
            <button className="invoice-button" onClick={handleGoToInvoice}>Go to Invoice Page</button>
        </div>
    );
}

export default Dashboard;