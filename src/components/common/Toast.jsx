import React, { useEffect } from 'react';
import { AlertTriangle, CheckCircle, Bell, X } from 'lucide-react';

const Toast = ({ message, type = 'info', onClose }) => {
    useEffect(() => {
        const timer = setTimeout(() => {
            onClose();
        }, 5000);
        return () => clearTimeout(timer);
    }, [onClose]);

    const getColors = () => {
        switch (type) {
            case 'error': return { bg: 'rgba(239, 68, 68, 0.9)', border: '#ef4444', icon: <AlertTriangle size={18} /> };
            case 'success': return { bg: 'rgba(16, 185, 129, 0.9)', border: '#10b981', icon: <CheckCircle size={18} /> };
            case 'warning': return { bg: 'rgba(245, 158, 11, 0.9)', border: '#f59e0b', icon: <AlertTriangle size={18} /> };
            default: return { bg: 'rgba(99, 102, 241, 0.9)', border: '#6366f1', icon: <Bell size={18} /> };
        }
    };

    const colors = getColors();

    return (
        <div style={{
            position: 'fixed',
            top: '20px',
            left: '50%',
            transform: 'translateX(-50%)',
            padding: '12px 24px',
            borderRadius: '12px',
            backgroundColor: colors.bg,
            color: 'white',
            backdropFilter: 'blur(8px)',
            border: `1px solid ${colors.border}`,
            zIndex: 1000,
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            boxShadow: '0 10px 25px rgba(0,0,0,0.3)',
            animation: 'slide-down 0.3s ease-out'
        }}>
            <span style={{ display: 'flex', alignItems: 'center' }}>
                {colors.icon}
            </span>
            <span style={{ fontWeight: '500', fontSize: '0.9rem' }}>{message}</span>
            <button 
                onClick={onClose}
                style={{
                    background: 'none',
                    border: 'none',
                    color: 'white',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    marginLeft: '10px',
                    opacity: 0.7
                }}
            >
                <X size={18} />
            </button>
            <style jsx>{`
                @keyframes slide-down {
                    from { transform: translate(-50%, -100%); opacity: 0; }
                    to { transform: translate(-50%, 0); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default Toast;
