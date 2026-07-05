import React, {useState} from 'react';
import axios from 'axios';
import { Link, useNavigate } from 'react-router-dom';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faUser, faLock } from '@fortawesome/free-solid-svg-icons';
import '../styles/login.css';

export default function Login() {
    const [username, setUsername] = useState('');
    const [password, setPassword] = useState('');
    const navigate = useNavigate();

    const validateForm = () => {
        if (!username || !password) {
            alert('Both fields are required');
            return false;
        }

        if (!/^[a-zA-Z][a-zA-Z0-9_-]{4,19}$/.test(username)) {
            alert('Invalid Username: Must start with a letter, be 5-20 characters long, and can only contain letters, numbers, underscores, and hyphens.');
            return false;
        }

        if (!/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[!@#$%^&*()_+\-=\\[\]{};':"\\|,.<>\/?])[A-Za-z\d!@#$%^&*()_+\-=\\[\]{};':"\\|,.<>\/?]{8,}$/.test(password)) {
            alert('Invalid Password: Must be at least 8 characters long, with at least one uppercase letter, one lowercase letter, one digit, and one special character.');
            setPassword('');
            return false;
        }
        return true;
    };

    const handleSubmit = (e) => {
        e.preventDefault();

        if (!validateForm()) {
            return;
        }

        const formData = {
            username: username,
            password: password,
        };

        axios.post('http://127.0.0.1:5000/login', formData)
            .then(response => {
                if (response.data.status === 'success') {
                    console.log(response.data);
                    localStorage.setItem('username', response.data.username);
                    alert('Login successful!');
                    // You can save the company_id or any other data as needed
                    navigate('/dashboard');
                } else {
                    alert(`Error: ${response.data.message}`);
                }
            })
            .catch(error => {
                console.error('There was an error!', error);
                const errorMessage = error.response?.data?.message || 'Login failed, please try again later.';
                alert(errorMessage);
            });
    };

    return (
        <div className="login-container">
            <Link to="/" className="back-button">&larr;</Link>
            <div className="login-content">
                <h1>Login</h1>
                <form className="login-form" onSubmit={handleSubmit}>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faUser} className="inputIcon" />
                        <input
                            type="text"
                            name="username"
                            className="inputField"
                            required
                            data-testid="username"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            placeholder="Username"
                        />
                    </div>
                    <div className="inputContainer">
                        <FontAwesomeIcon icon={faLock} className="inputIcon" />
                        <input
                            type="password"
                            name="password"
                            className="inputField"
                            required
                            data-testid="password"
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            placeholder="Password"
                        />
                    </div>
                    <button type="submit" className="login-button">Login</button>
                </form>
                <p className="signup-link">
                    Don't have an account? <Link to="/register" className="signup-button">Sign Up</Link>
                </p>
            </div>
        </div>
    );
}
