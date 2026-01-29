import React from 'react';

const Card = ({ children, className = '', padding = 'xl' }) => {
    return (
        <div className={`card ${className}`} style={{ padding: `var(--spacing-${padding})` }}>
            {children}
        </div>
    );
};

export default Card;
