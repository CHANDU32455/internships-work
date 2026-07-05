import React, { useState } from 'react';
import '../components/messagebox.css';

export default function MessageBox({ message }) {
    const [showMessage, setShowMessage] = useState(true);

    const handleClose = () => {
        setShowMessage(false); // Hides the MessageBox
    };

    return (
        <>
            {showMessage && (
                <div className="overlay">
                    <div className="message-box">
                        <button className="close-button" onClick={handleClose}>X</button>
                        <p>{message}</p>
                    </div>
                </div>
            )}
        </>
    );
}
