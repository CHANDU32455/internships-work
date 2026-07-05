import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import axios from 'axios';
import '../styles/register.css';

export default function Register() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const [confirmPassword, setConfirmPassword] = useState('');
    const [companyName, setCompanyName] = useState('');
    const [email, setEmail] = useState('');
    const [address, setAddress] = useState('');
    const [gstin, setGstin] = useState('');
    const [pan, setPan] = useState('');
    const [passwordVisible, setPasswordVisible] = useState(false);
    const [confirmPasswordVisible, setConfirmPasswordVisible] = useState(false);
    const navigate = useNavigate();

    const validateForm = () => {
        if (!username || !password || !confirmPassword || !companyName || !email || !address || !gstin || !pan) {
            alert('Please complete all required fields.');
            return false;
        }

        if (!/^[a-zA-Z][a-zA-Z0-9_-]{4,19}$/.test(username)) {
            alert('Username must be between 5-20 characters and start with a letter. Only letters, numbers, underscores, and hyphens are allowed.');
            return false;
        }

        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?])[A-Za-z\d!@#$%^&*()_+\-=\[\]{};':"\\|,.<>/?]{8,}$/.test(password)) {
            alert('Password must be at least 8 characters long and include a mix of uppercase, lowercase, digits, and special characters.');
            setPassword('');
            return false;
        }
        
        if (password !== confirmPassword) {
            alert('Passwords do not match.');
            return false;
        }

        if (!/^[a-zA-Z][a-zA-Z0-9_-]{4,19}$/.test(companyName)) {
            alert('Company Name must be between 5-20 characters and start with a letter. Only letters, numbers, underscores, and hyphens are allowed.');
            return false;
        }

        if (!/^\w+([\.-]?\w+)*@\w+([\.-]?\w+)*(\.\w{2,3})+$/.test(email)) {
            alert('Please enter a valid email address.');
            return false;
        }

        if (!/^[a-zA-Z][a-zA-Z0-9_-]{4,19}$/.test(address)) {
            alert('Address must be between 5-20 characters and start with a letter. Only letters, numbers, underscores, and hyphens are allowed.');
            return false;
        }
        // GSTIN is a valid 15-character alphanumeric string with uppercase letters and digits only
        if (!/^[0-9A-Z]{15}$/.test(gstin)) {
            alert('Please enter a valid GSTIN.');
            return false;
        }
        // PAN is a valid 10-character alphanumeric string with uppercase letters and digits only
        if (!/^[A-Z]{5}[0-9]{4}[A-Z]$/.test(pan)) {
            alert('Please enter a valid PAN.');
            return false;
        }
        return true;
    };


    const togglePasswordVisibility = () => {
        setPasswordVisible(!passwordVisible);
    };

    const toggleConfirmPasswordVisibility = () => {
        setConfirmPasswordVisible(!confirmPasswordVisible);
    };
    const handleSubmit = (e) => {
        e.preventDefault();
    
        if (!validateForm()) {
            return;
        }
    
        const formData = {
            username: username,
            password: password,
            company_name: companyName,
            email: email,
            address: address,
            gstin: gstin,
            pan: pan,
        };
    
        axios.post('http://127.0.0.1:5000/register', formData)
            .then(response => {
                if (response.data.status === 'success') {
                    console.log(response.data.message);
                    alert('User registered successfully!');
                    navigate('/login');
                } else {
                    alert(`Error: ${response.data.message}`);
                }
            })
            .catch(error => {
                console.error('There was an error!', error);
                console.log('Error response:', error.response);
                if (error.response.status === 400) {
                    const errorMessage = error.response.data.message || 'Registration failed, please try again later.';
                    alert(errorMessage);
                } else {
                    alert('Registration failed, please try again later.');
                }
            });
    };
    
    return (
        <div className="register-container">
            <Link to="/" className="back-button">&larr;</Link>
            <div className="register-content">
                <h1 className="heading">Register</h1>
                <form className="signup-form" onSubmit={handleSubmit}>
                    <div className="input-container">
                        <label className="reg-labels" htmlFor="username">Username</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            data-testid="username"
                        />
                    </div>
                    <div className="input-container">
                        <div className="password-container">
                        <label className="reg-labels" htmlFor="password">Password</label>
                            <input
                                type={passwordVisible ? 'text' : 'password'}
                                id="password"
                                data-testid="password"
                                className="input-field"
                                placeholder="Enter your password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                            />
                            {password && (
                                <div
                                    id="toggle-password-visibility"
                                    className="lookicon"
                                    onClick={togglePasswordVisibility}
                                >
                                    {passwordVisible ? '🙈' : '👁️'}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="input-container">
                        <div className="password-container">
                        <label className="reg-labels" htmlFor="confirm-password">Confirm Password</label>
                            <input
                                type={confirmPasswordVisible ? 'text' : 'password'}
                                id="confirm-password"
                                data-testid="confirm-password"
                                className="input-field"
                                placeholder="Confirm your password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                            />
                            {confirmPassword && (
                                <div
                                    id="toggle-confirm-password-visibility"
                                    className="lookicon"
                                    onClick={toggleConfirmPasswordVisibility}
                                >
                                    {confirmPasswordVisible ? '🙈' : '👁️'}
                                </div>
                            )}
                        </div>
                    </div>
                    <div className="input-container">
                        <label className="reg-labels" htmlFor="company-name">Company Name</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Company Name"
                            value={companyName}
                            onChange={(e) => setCompanyName(e.target.value)}
                            data-testid="company-name"
                        />
                    </div>
                    <div className="input-container">
                        <label className="reg-labels" htmlFor="email">Email</label>
                        <input
                            type="email"
                            className="input-field"
                            placeholder="Email"
                            value={email}
                            onChange={(e) => setEmail(e.target.value)}
                            data-testid="email"
                        />
                    </div>
                    <div className="input-container">
                        <label className="reg-labels" htmlFor="address">Address</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="Address"
                            value={address}
                            onChange={(e) => setAddress(e.target.value)}
                            data-testid="address"
                        />
                    </div>
                    <div className="input-container">
                        <label className="reg-labels" htmlFor="gstin">GSTIN</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="GSTIN"
                            value={gstin}
                            onChange={(e) => setGstin(e.target.value)}
                            data-testid="gstin"
                        />
                    </div>
                    <div className="input-container">
                        <label className="reg-labels" htmlFor="pan">PAN</label>
                        <input
                            type="text"
                            className="input-field"
                            placeholder="PAN"
                            value={pan}
                            onChange={(e) => setPan(e.target.value)}
                            data-testid="pan"
                        />
                    </div>
                    <button type="submit" className="submit-button">Register</button>
                </form>
                <p className="login-link">
                    Already have an account? <Link to="/login" className="login-button">Log In</Link>
                </p>
            </div>
        </div>
    );
}
