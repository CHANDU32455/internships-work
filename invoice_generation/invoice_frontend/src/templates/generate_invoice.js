import React, { useRef, useState } from "react";
import '../styles/generate_invoice.css';
import profilePic from '../assests/profilepic.png';
import { useLocation } from 'react-router-dom';
import jsPDF from 'jspdf';
import html2canvas from 'html2canvas';

const GenerateInvoice = () => {
    const location = useLocation();
    const { name, address, email, mobile, invoiceItems, totalAmount, cgst, sgst, finalAmount } = location.state;
    const currentDate = new Date();
    const invoiceRef = useRef();
    const [paperSize, setPaperSize] = useState('A4'); // State to store the selected paper size

    const downloadInvoice = () => {
        const invoiceElement = invoiceRef.current;
        html2canvas(invoiceElement).then((canvas) => {
            let pdf;
            if (paperSize === 'A4') {
                pdf = new jsPDF('p', 'mm', 'a4');
                const imgWidth = 210;
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
                pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, imgWidth, imgHeight);
            } else if (paperSize === 'Thermal') {
                pdf = new jsPDF('p', 'mm', [80, 200]); // Thermal paper size
                const imgWidth = 80;
                const imgHeight = (canvas.height * imgWidth) / canvas.width;
                pdf.addImage(canvas.toDataURL('image/png'), 'PNG', 0, 0, imgWidth, imgHeight);
            }
            if (paperSize === 'A4') {
                pdf.save('A4_invoice.pdf');
            } else if (paperSize === 'Thermal') {
                pdf.save('thermal_invoice.pdf');
            }
        });
    };

    return (
        <>
            {/*<Link to="/invoice" className="back-button">&larr;</Link> */}
            <div className="invoice-controls-container">
                <div className="paper-size-selector">
                    <label htmlFor="paper-size">Select Paper Size: </label>
                    <select
                        id="paper-size"
                        value={paperSize}
                        onChange={(e) => setPaperSize(e.target.value)}
                    >
                        <option value="A4">A4</option>
                        <option value="Thermal">Thermal</option>
                    </select>
                </div>
                <div className="generate-invoice-button">
                    <button onClick={() => downloadInvoice(paperSize)}>Download Invoice</button>
                </div>
            </div>
            <div className="invoice-container" ref={invoiceRef}>
                {/* Invoice content goes here */}
                <div className="invoice-header">
                    <div className="company-logo">
                        <img src={profilePic} alt="Company Logo" />
                    </div>
                    <div className="invoice-title">
                        <h1>INVOICE</h1>
                    </div>
                </div>

                <div className="invoice-info">
                    <div className="invoice-to">
                        <strong>INVOICE TO:</strong>
                        <p>{name}</p>
                        <p>{address}</p>
                        <p>{email}</p>
                        <p>{mobile}</p>
                    </div>
                    <div className="invoice-details">
                        <p>Invoice No. 1234</p>
                        <p>{currentDate.toLocaleString()}</p>
                    </div>
                </div>

                <div className="invoice-generation-table-container">
                    <table className="invoice-generation-table">
                        <thead>
                            <tr>
                                <th>NO</th>
                                <th>PRODUCT DESCRIPTION</th>
                                <th>PRICE</th>
                                <th>QTY</th>
                                <th>TOTAL</th>
                            </tr>
                        </thead>
                        <tbody>
                            {invoiceItems.map((item, index) => (
                                <tr key={index}>
                                    <td>{index + 1}</td>
                                    <td>{item.name}</td>
                                    <td>{item.price}</td>
                                    <td>{item.quantity}</td>
                                    <td>{item.totalPrice}</td>
                                </tr>
                            ))}
                        </tbody>
                    </table>

                    <div className="invoice-payment">
                        <div className="payment-details">
                            <strong>Payment Details:</strong>
                            <p>Account No: 123 456 7890</p>
                            <p>Account Name: CSTS</p>
                        </div>
                        <div className="totals">
                            <p><strong>Subtotal:</strong> {totalAmount.toFixed(2)}</p>
                            <p><strong>CGST:</strong> {cgst.toFixed(2)}</p>
                            <p><strong>SGST:</strong> {sgst.toFixed(2)}</p>
                            <p><strong>Total:</strong> {finalAmount.toFixed(2)}</p>
                        </div>
                    </div>
                </div>

                <div className="invoice-footer">
                    <p className="thank-you">Thank You.</p>
                    <div className="company-details">
                        <p>123 our Business Address, City, Country</p>
                        <p>Compsci Technology Solutions</p>
                        <p>+123-456-7890</p>
                        <p>csts.co.in</p>
                    </div>
                </div>
                <div className="invoice-terms">
                    <p><strong>Tax ID:</strong> 123-456-789</p>
                    <p>Refunds are subject to our refund policy as outlined on our website.</p>
                    <p>Payment due within 30 days of invoice date. Late payments may incur a 2% fee per month.</p>
                </div>
            </div>
        </>
    );
};

export default GenerateInvoice;
