import React from 'react';
import { Link } from 'react-router-dom';
import '../styles/home.css';
import profilepic from '../assests/profilepic.png';
export default function Home() {
    return (
        <div className="home-container">
            <nav className="navbar">
                <div className="logo-container">
                    <img src={profilepic} alt="CSTS logo" className="logo" />
                    <span className="logo-text">Compsci Technologies</span>
                </div>
                <div className="nav-links">
                    <Link to="/" className="nav-link">Home</Link>
                    <Link to="/dashboard" className="nav-link">Dashboard</Link>
                    <Link to="/invoice" className="nav-link">Invoice</Link>
                </div>
            </nav>
            <div className="main-content">
                <div className="left-content">
                    <h1 className="main-heading">Compsci Technologies</h1>
                    <div className="content">
                        <p>Welcome to Invoice Generator!</p>
                        <p>Our tool helps you create professional invoices with ease. Whether you're a freelancer, small business owner, or large enterprise, our invoice generator simplifies the process of billing your clients. Keep track of your products, generate detailed invoices, and ensure timely payments.</p>
                    </div>
                </div>
                <div className="right-content">
                    <div className="button-container">
                        <Link to="/login" className="link-button">Login</Link>
                        <Link to="/register" className="link-button">Register</Link>
                    </div>
                </div>
            </div>
        </div>
    );
}
