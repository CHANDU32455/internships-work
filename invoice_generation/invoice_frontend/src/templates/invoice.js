import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import Select from 'react-select';
import 'jspdf-autotable';
import '../assests/profilepic.png';
import '../styles/invoice.css';
import MessageBox from '../components/messagebox';

const rs = '₹'; // Global currency symbol variable

export default function Invoice() {
    const navigate = useNavigate();
    const location = useLocation();
    const [showDiscountMessage, setShowDiscountMessage] = useState(false);
    const [products, setProducts] = useState([]); // contains all products
    const [selectedProduct, setSelectedProduct] = useState(null);  // dropdown selected  .value for value selection
    const [quantity, setQuantity] = useState(1);  // input field related
    const [invoiceItems, setInvoiceItems] = useState([]); // table items (data)
    const [userDetails, setUserDetails] = useState({
        name: '',
        address: '',
        email: '',
        mobile: ''
    }); // 
    const [error, setError] = useState('');
    const [editingIndex, setEditingIndex] = useState(null); // to ckeck editing index with index with index. so that you wont change other index value.
    const [editingQuantity, setEditingQuantity] = useState(''); // on clearin quantity its nothing,.. 

    const [stockQuantities, setStockQuantities] = useState(location.state?.stockQuantities || {});
    console.log(stockQuantities);

    /*  ------   fixed discount      ----------
    const discount = 50; // example percentage
    const totalAmount = invoiceItems.reduce((acc, item) => acc + item.totalPrice, 0);
    const cgst = totalAmount * 0.09;
    const sgst = totalAmount * 0.09;
    const subTotal = totalAmount + cgst + sgst;

    const discountedTotal = Math.max(subTotal - discount, 0); // Ensure discount doesn't reduce total below zero
    const rounding = Math.round(discountedTotal) - discountedTotal;
    const finalAmount = discountedTotal + rounding; 
     */

    const discountPercentage = 15; // 15% discount
    const totalAmount = invoiceItems.reduce((acc, item) => acc + item.totalPrice, 0);
    const cgst = totalAmount * 0.09;
    const sgst = totalAmount * 0.09;
    const subTotal = totalAmount + cgst + sgst;

    // Calculate the discount as a percentage of the subTotal
    const discount = (subTotal * discountPercentage) / 100;

    const discountedTotal = Math.max(subTotal - discount, 0); // Ensuring discount doesn't reduce total below zero
    const rounding = Math.round(discountedTotal) - discountedTotal;
    const finalAmount = discountedTotal + rounding;


    useEffect(() => {
        if (location.state && location.state.products) {
            setProducts(location.state.products);
        }
    }, [location.state]);

    const handleAddInvoiceItem = () => {
        if (!selectedProduct) {
            setError('Please select a product.');
            return;
        }

        const requestedQuantity = parseInt(quantity);

        if (requestedQuantity <= 0 || isNaN(requestedQuantity) || !Number.isInteger(requestedQuantity)) {
            setError('Quantity must be a positive whole number.');
            return;
        }

        const product = products.find(prod => prod.name === selectedProduct.value);
        if (!product) {
            setError('Selected product not found.');
            return;
        }

        const availableStock = parseInt(stockQuantities[product.name]);

        // Check for enough stock
        if (requestedQuantity > availableStock) {
            setError(`Only ${availableStock} units of ${product.name} available in stock.`);
            return;
        }
        //  if quantity in table is in edit mode,. rise error
        if (editingQuantity) {
            setError(' Quantity in table is still in editmode...');
            return;
        }
        const existingItemIndex = invoiceItems.findIndex(item => item.name === product.name);

        if (existingItemIndex >= 0) {
            const existingItem = invoiceItems[existingItemIndex];
            const totalRequestedQuantity = existingItem.quantity + requestedQuantity;

            if (totalRequestedQuantity > availableStock + existingItem.quantity) {
                // Calculate the correct available stock by including the quantity of the existing item
                setError(`Only ${availableStock + existingItem.quantity} units of ${product.name} available in stock.`);
                return;
            }

            const updatedItem = {
                ...existingItem,
                quantity: totalRequestedQuantity,
                totalPrice: product.price * totalRequestedQuantity,
                cgst: product.price * totalRequestedQuantity * 0.09,
                sgst: product.price * totalRequestedQuantity * 0.09
            };

            const updatedInvoiceItems = [...invoiceItems];
            updatedInvoiceItems[existingItemIndex] = updatedItem;
            setInvoiceItems(updatedInvoiceItems);

            // Update the stock only by the newly added quantity
            setStockQuantities(prevStock => ({
                ...prevStock,
                [product.name]: availableStock - requestedQuantity
            }));
        } else {
            const newItem = {
                ...product,
                quantity: requestedQuantity,
                totalPrice: product.price * requestedQuantity,
                cgst: product.price * requestedQuantity * 0.09,
                sgst: product.price * requestedQuantity * 0.09
            };

            setInvoiceItems([...invoiceItems, newItem]);

            // Update stock for the new item added
            setStockQuantities(prevStock => ({
                ...prevStock,
                [product.name]: availableStock - requestedQuantity
            }));
            // Show the discount message if it's the first item added
            if (invoiceItems.length === 0) {
                const discount = (subTotal * discountPercentage) / 100;
                const message = `Congratulations! You got a discount of ${discountPercentage}% on your product.`;
                setShowDiscountMessage(true);
            }
        }

        setSelectedProduct(null);
        setQuantity(1);
        setError('');
    };

    const handleRemoveInvoiceItem = (index) => {
        const item = invoiceItems[index];
        // Restore stock quantity
        setStockQuantities(prevStock => ({
            ...prevStock,
            [item.name]: parseInt(prevStock[item.name]) + item.quantity
        }));

        const newInvoiceItems = invoiceItems.filter((_, i) => i !== index);
        setInvoiceItems(newInvoiceItems);
    };


    const handleEditInvoiceItem = (index) => {
        const item = invoiceItems[index];
        setEditingIndex(index);
        setEditingQuantity(item.quantity);
    };

    const handleQuantityChange = (e) => {
        setEditingQuantity(e.target.value);
    };

    const handleSaveEdit = () => {
        if (!editingQuantity || isNaN(editingQuantity) || !Number.isInteger(Number(editingQuantity))) {
            setError('Quantity must be a positive whole number.');
            return;
        }

        const updatedQuantity = parseInt(editingQuantity);

        if (updatedQuantity <= 0) {
            setError('Quantity must be a positive number.');
            return;
        }

        const item = invoiceItems[editingIndex];
        const availableStock = parseInt(stockQuantities[item.name]) + item.quantity;

        if (updatedQuantity > availableStock) {
            setError(`Only ${availableStock} units of ${item.name} available in stock.`);
            return;
        }

        const updatedItems = invoiceItems.map((item, index) => {
            if (index === editingIndex) {
                return {
                    ...item,
                    quantity: updatedQuantity,
                    totalPrice: item.price * updatedQuantity,
                    cgst: item.price * updatedQuantity * 0.09,
                    sgst: item.price * updatedQuantity * 0.09
                };
            }
            return item;
        });

        // Update stock quantities
        setStockQuantities(prevStock => ({
            ...prevStock,
            [item.name]: availableStock - updatedQuantity
        }));

        setInvoiceItems(updatedItems);
        setEditingIndex(null);
        setEditingQuantity('');
        setError('');
    };


    const handleChange = (e) => {
        const { id, value } = e.target;
        setUserDetails(prevDetails => ({
            ...prevDetails,
            [id]: value
        }));
    };

    const productOptions = products.map(product => ({
        value: product.name,
        label: product.name
    }));

    const validateUserDetails = () => {
        if (!userDetails.name || !userDetails.address || !userDetails.email || !userDetails.mobile) {
            setError('All user details fields are required.');
            return false;
        }
        if (!/\S+@\S+\.\S+/.test(userDetails.email)) {
            setError('Invalid email format.');
            return false;
        }
        if (!/^\d{10}$/.test(userDetails.mobile)) {
            setError('Mobile number must be 10 digits.');
            return false;
        }
        return true;
    };

    const handleGeneratePDF = () => {
        validateUserDetails();
        if (!validateUserDetails() || invoiceItems.length === 0) {
            alert('Please add items and fill in user details');
            return;  // Ensure the function exits here if validation fails
        }
        setError('');  // Clear any previous errors
        console.log('PDF generated:', {
            ...userDetails,
            invoiceItems,
            totalAmount,
            cgst,
            sgst,
            subTotal,
            discount,
            discountedTotal,
            rounding,
            finalAmount
        });
        // navigate to preview page so that user can download invoice from there even if changes are required,. they can come back,...
        alert('please have a preview of your invoice.');  // Notify the user on success
        navigate('/generate_invoice', {
            state: {
                ...userDetails,
                invoiceItems,
                totalAmount,
                cgst,
                sgst,
                subTotal,
                discount,
                discountedTotal,
                rounding,
                finalAmount
            }
        });
    };


    return (
        <>
            {showDiscountMessage && (
                <MessageBox
                    message={`Congratulations! Applied ${discountPercentage}% discount on your purchase.`}
                />
            )}

            <div className="invoice-page-container">
                <div className='userdetails-form-container'>
                    <div className="userdetails-form-group">
                        <label className="userdetails-form-label" htmlFor='mobile'>Mobile:</label>
                        <input className="userdetails-form-input" type='text' id='mobile' value={userDetails.mobile} onChange={handleChange} placeholder='Enter your mobile' />
                    </div>
                    <div className="userdetails-form-group">
                        <label className="userdetails-form-label" htmlFor='name'>Name:</label>
                        <input className="userdetails-form-input" type='text' id='name' value={userDetails.name} onChange={handleChange} placeholder='Enter your name' />
                    </div>
                    <div className="userdetails-form-group">
                        <label className="userdetails-form-label" htmlFor='email'>Email:</label>
                        <input className="userdetails-form-input" type='email' id='email' value={userDetails.email} onChange={handleChange} placeholder='Enter your email' />
                    </div>
                    <div className="userdetails-form-group">
                        <label className="userdetails-form-label" htmlFor='address'>Address:</label>
                        <input className="userdetails-form-input" type='text' id='address' value={userDetails.address} onChange={handleChange} placeholder='Enter your address' />
                    </div>
                </div>

                <div className="invoice-summary">
                    <div className="invoice-summary-left">
                        <div className="invoice-item">
                            CGST (9%): {rs} {cgst.toFixed(2)}
                        </div>
                        <div className="invoice-item">
                            SGST (9%): {rs} {sgst.toFixed(2)}
                        </div>
                        <div className="invoice-item">
                            Rounding: {rs} {rounding.toFixed(2)}
                        </div>
                        <div className="invoice-item">
                            SubTotal(after Tax) : {rs} {subTotal.toFixed(2)}
                        </div>
                    </div>
                    <div className="invoice-summary-right">
                        <div className="invoice-item discount">
                            <label>
                                Discount:
                            </label>
                            {rs} {discount.toFixed(2)}
                        </div>
                        <div className="invoice-item final-amount">
                            <label>
                                Final Amount:
                            </label>
                            {rs} {finalAmount.toFixed(2)}
                        </div>
                    </div>
                </div>

                <div className="invoice-form-container">
                    <div className="invoice-select-container">
                        <label htmlFor="product">Product:</label>
                        <Select
                            id="product"
                            options={productOptions}
                            value={selectedProduct}
                            onChange={setSelectedProduct}
                            placeholder="Select a product"
                        />
                    </div>
                    <div className="invoice-form-group">
                        <label className="invoice-label" htmlFor='quantity'>Quantity:</label>
                        <input className="invoice-input" type='number' min={1} id='quantity' value={quantity} onChange={(e) => setQuantity(e.target.value)} placeholder='Enter quantity' />
                    </div>
                    {error && <div className="invoice-error">{error}</div>}
                    <button className="invoice-button" onClick={handleAddInvoiceItem}>Add to Invoice</button>
                </div>
                <div className="invoice-buttons">
                    <button className="invoice-generate-button" onClick={handleGeneratePDF}> Generate PDF (Preview) </button>
                </div>

                <div className="invoice-content-container">
                    <div className="invoice-content">
                        <div className="invoice-table-container">
                            <table className="invoice-table">
                                <thead>
                                    <tr>
                                        <th className="invoice-th">Product</th>
                                        <th className="invoice-th">Price</th>
                                        <th className="invoice-th">Quantity</th>
                                        <th className='invoice-th'>CGST</th>
                                        <th className='invoice-th'>SGST</th>
                                        <th className="invoice-th">Total</th>
                                        <th className="invoice-th">Actions</th>
                                    </tr>
                                </thead>
                                <tbody>
                                    {invoiceItems.map((item, index) => (
                                        <tr key={index}>
                                            <td className="invoice-td">{item.name}</td>
                                            <td className="invoice-td">{rs}{item.price.toFixed(2)}</td>
                                            <td className="invoice-td">
                                                {editingIndex === index ? (
                                                    <input
                                                        type="number"
                                                        value={editingQuantity}
                                                        onChange={handleQuantityChange}
                                                    />
                                                ) : (
                                                    item.quantity
                                                )}
                                            </td>
                                            <td className="invoice-td">{rs}{item.cgst.toFixed(2)}</td>
                                            <td className="invoice-td">{rs}{item.sgst.toFixed(2)}</td>
                                            <td className="invoice-td">{rs}{item.totalPrice.toFixed(2)}</td>
                                            <td className="invoice-td">
                                                <div className="invoice-button-container">
                                                    {editingIndex === index ? (
                                                        // data-testid="save-button"  is for testing
                                                        <button data-testid="save-button" className="invoice-table-editbutton" onClick={handleSaveEdit}>Save</button>
                                                    ) : (
                                                        <button className="invoice-table-editbutton" onClick={() => handleEditInvoiceItem(index)}>Edit</button>
                                                    )}
                                                    <button className="invoice-table-removebutton" onClick={() => handleRemoveInvoiceItem(index)}>Remove</button>
                                                </div>
                                            </td>

                                        </tr>
                                    ))}
                                </tbody>
                                <div className="invoice-total-amount">
                                    Total Amount: {rs}{totalAmount.toFixed(2)}
                                </div>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
