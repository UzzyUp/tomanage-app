import React from 'react';

const Select = ({ label, options, value, onChange, className = '', ...props }) => {
    return (
        <div className={`flex flex-col gap-2 ${className}`}>
            {label && <label style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', fontWeight: '500' }}>{label}</label>}
            <select
                value={value}
                onChange={onChange}
                style={{
                    padding: '0.75rem 1rem',
                    backgroundColor: 'var(--bg-sidebar)',
                    border: '1px solid var(--glass-border)',
                    borderRadius: 'var(--radius-md)',
                    color: 'var(--text-primary)',
                    fontSize: '1rem',
                    appearance: 'none',
                    backgroundImage: 'linear-gradient(45deg, transparent 50%, var(--text-secondary) 50%), linear-gradient(135deg, var(--text-secondary) 50%, transparent 50%)',
                    backgroundPosition: 'calc(100% - 20px) calc(1em + 2px), calc(100% - 15px) calc(1em + 2px)',
                    backgroundSize: '5px 5px, 5px 5px',
                    backgroundRepeat: 'no-repeat',
                }}
                {...props}
            >
                {options.map(opt => (
                    <option key={opt.value} value={opt.value} style={{ backgroundColor: 'var(--bg-sidebar)' }}>
                        {opt.label}
                    </option>
                ))}
            </select>
        </div>
    );
};

export default Select;
