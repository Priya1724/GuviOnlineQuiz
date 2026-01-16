import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', ...props }) => {
  const baseStyle = {
    padding: '12px 24px',
    borderRadius: '8px',
    fontWeight: '600',
    fontSize: '1rem',
    transition: 'all 0.3s ease',
    display: 'inline-flex',
    alignItems: 'center',
    justifyContent: 'center',
    gap: '8px',
  };

  const variants = {
    primary: {
      background: 'linear-gradient(135deg, var(--accent-primary), var(--accent-secondary))',
      color: '#fff',
      boxShadow: '0 4px 15px var(--accent-glow)',
    },
    secondary: {
      background: 'rgba(255, 255, 255, 0.1)',
      color: '#fff',
      border: '1px solid rgba(255, 255, 255, 0.2)',
    },
    danger: {
      background: 'linear-gradient(135deg, #ff416c, #ff4b2b)',
      color: '#fff',
      boxShadow: '0 4px 15px rgba(255, 65, 108, 0.4)',
    }
  };

  return (
    <button
      onClick={onClick}
      style={{ ...baseStyle, ...variants[variant] }}
      className={className}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-2px)';
        if (variant === 'primary') e.currentTarget.style.boxShadow = '0 8px 25px var(--accent-glow)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0)';
        if (variant === 'primary') e.currentTarget.style.boxShadow = '0 4px 15px var(--accent-glow)';
      }}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;
