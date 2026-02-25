import React from 'react';

const Input = ({ label, placeholder, type = 'text', value, onChange, className = '', ...props }) => {
    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {label && <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>{label}</label>}
            <input
                type={type}
                placeholder={placeholder}
                value={value}
                onChange={onChange}
                style={{
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--bg-sidebar)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-primary)',
                    fontSize: '1rem',
                    transition: 'border-color 0.2s ease',
                }}
                {...props}
            />
            <style jsx>{`
        input:focus {
          border-color: var(--primary);
          background-color: rgba(255, 255, 255, 0.05);
        }
      `}</style>
        </div>
    );
};

export default Input;
