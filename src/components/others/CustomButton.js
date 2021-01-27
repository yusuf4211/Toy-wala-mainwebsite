import React from 'react';

const CustomButton = ({ label, onClick, buttonClass }) => {
    return (
        <div className="custom-button">
            <button className={buttonClass} onClick={onClick}>{label}</button>
        </div>

    )
}

export default CustomButton;
