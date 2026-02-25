import React from 'react';

const Card = ({ children, className = '', style = {}, ...props }) => {
    return (
        <div
            className={`glass ${className}`}
            style={{
                borderRadius: 'var(--radius-lg)',
                padding: '1.30rem',
                ...style
            }}
            {...props}
        >
            {children}
        </div>
    );
};

export default Card;
