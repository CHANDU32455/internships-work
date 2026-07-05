
import React, { useState } from 'react';
import MessageBox from './messagebox';
export default function SomePage() {
    const [showMessage, setShowMessage] = useState(true);

    const handleClose = () => {
        setShowMessage(false);  // Hides the MessageBox
    };

    return (
        <div>
            {showMessage && (
                <MessageBox 
                    message="This is a dynamic message passed from the page!"
                    onClose={handleClose}  // Trigger handleClose on X click
                />
            )}
        </div>
    );
}
