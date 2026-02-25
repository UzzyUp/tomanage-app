import React from 'react';

const Button = ({ children, onClick, variant = 'primary', className = '', type = 'button', ...props }) => {
    const baseStyles = {
        padding: '0.75rem 1.5rem',
        borderRadius: 'var(--radius-md)',
        fontWeight: '600',
        cursor: 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        gap: '0.6rem',
        fontSize: '0.95rem',
        border: 'none',
        position: 'relative',
        overflow: 'hidden'
    };

    const variants = {
        primary: {
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--accent) 100%)',
            color: 'white',
            boxShadow: '0 8px 16px -4px rgba(99, 102, 241, 0.5)',
        },
        secondary: {
            background: 'linear-gradient(135deg, var(--secondary) 0%, #f472b6 100%)',
            color: 'white',
            boxShadow: '0 8px 16px -4px rgba(236, 72, 153, 0.5)',
        },
        ghost: {
            backgroundColor: 'transparent',
            color: 'var(--text-primary)',
            border: '1px solid var(--glass-border)',
        },
        danger: {
            backgroundColor: 'var(--danger)',
            color: 'white',
        },
        fab: {
            background: 'linear-gradient(135deg, var(--primary) 0%, var(--secondary) 100%)',
            color: 'white',
            padding: '1rem 2rem',
            borderRadius: 'var(--radius-xl)',
            fontSize: '1.1rem',
            boxShadow: '0 10px 20px -5px rgba(99, 102, 241, 0.6)',
            width: 'auto'
        }
    };

    const style = { ...baseStyles, ...variants[variant] };

    return (
        <button
            type={type}
            className={`btn-${variant} ${className}`}
            onClick={onClick}
            style={style}
            {...props}
        >
            <span style={{ position: 'relative', zIndex: 1, display: 'flex', alignItems: 'center', gap: '0.6rem' }}>
                {children}
            </span>
            <style jsx>{`
        button::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 100%;
          height: 100%;
          background: linear-gradient(
            90deg,
            transparent,
            rgba(255, 255, 255, 0.2),
            transparent
          );
          transition: 0.5s;
        }
        button:hover::after {
          left: 100%;
        }
        button:hover {
          transform: translateY(-3px) scale(1.02);
          filter: brightness(1.1);
        }
        button:active {
          transform: translateY(-1px);
        }
      `}</style>
        </button>
    );
};

export default Button;
