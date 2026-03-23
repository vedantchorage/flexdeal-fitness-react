import React from 'react';

const Button = ({ children, variant = 'primary', onClick, type = 'button', className = '' }) => {
  const variants = {
    primary: 'btn-primary',
    accent: 'btn-accent',
    outline: 'btn-outline'
  };

  return (
    <button
      type={type}
      className={`btn ${variants[variant]} ${className}`}
      onClick={onClick}
    >
      {children}
    </button>
  );
};

export default Button;