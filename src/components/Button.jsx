import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button' }) => {
  const baseClass = variant === 'primary' ? 'btn-primary' : 'btn-ghost';
  
  return (
    <button 
      type={type}
      onClick={onClick} 
      className={`${baseClass} ${className}`}
      style={{ width: '100%', display: 'block' }}
    >
      {children}
    </button>
  );
};

export default Button;
