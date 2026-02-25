import React from 'react';
import Card from '../common/Card';
import { Clock, Scale, Edit2, Trash2 } from 'lucide-react';

const TaskItem = ({ task, onEdit, onDelete, onStatusChange }) => {
    const getPriorityColor = (priority) => {
        switch (priority) {
            case 'High': return 'var(--danger)';
            case 'Medium': return 'var(--warning)';
            case 'Low': return 'var(--success)';
            default: return 'var(--text-secondary)';
        }
    };

    return (
        <Card
            className={task.status === 'incomplete' ? 'overdue-alert' : ''}
            style={{ borderLeft: `4px solid ${getPriorityColor(task.priority)}`, marginBottom: '0.5rem', marginTop: '0.5rem' }}
        >
            <div className="flex justify-between items-start">
                <div>
                    <h3 style={{ fontSize: '1.1rem', fontWeight: '600', marginBottom: '4px' }}>{task.title}</h3>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>{task.category}</p>
                </div>
                <span style={{
                    fontSize: '0.65rem',
                    padding: '4px 10px',
                    borderRadius: '6px',
                    backgroundColor: `${getPriorityColor(task.priority)}20`,
                    color: getPriorityColor(task.priority),
                    fontWeight: 'bold',
                    textTransform: 'uppercase',
                    letterSpacing: '0.5px',
                    whiteSpace: 'nowrap',
                    width: 'fit-content',
                    height: 'fit-content',
                    border: `1px solid ${getPriorityColor(task.priority)}40`
                }}>
                    {task.priority === 'High' ? 'Alta' : task.priority === 'Medium' ? 'Media' : 'Baja'}
                </span>
            </div>

            <div className="flex justify-between items-center mt-4 pt-3" style={{ borderTop: '1px solid var(--glass-border)', width: '100%' }}>
                <div className="flex items-center gap-4" style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    <span className="flex items-center gap-1">
                        <Clock size={14} /> {new Date(task.deadline).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </span>
                    <span className="flex items-center gap-1">
                        <Scale size={14} /> Puntos: {task.weight}
                    </span>
                </div>
                <div className="flex items-center gap-4">
                    <select
                        value={task.status}
                        onChange={(e) => onStatusChange(task.id, e.target.value)}
                        style={{
                            padding: '4px 8px',
                            borderRadius: '6px',
                            backgroundColor: 'rgba(255, 255, 255, 0.05)',
                            color: 'var(--text-secondary)',
                            border: '1px solid var(--glass-border)',
                            fontSize: '0.75rem',
                            outline: 'none',
                            cursor: 'pointer'
                        }}
                    >
                        <option value="pending">Pendiente</option>
                        <option value="completed">Finalizada</option>
                        <option value="incomplete">Incompleta</option>
                        <option value="postponed">Pospuesta</option>
                    </select>
                    <div className="flex gap-2" style={{ fontSize: '1.2rem' }}>
                        <button onClick={() => onEdit(task)} title="Editar" style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: 0.8, transition: 'opacity 0.2s', display: 'flex', alignItems: 'center' }}>
                            <Edit2 size={18} />
                        </button>
                        <button onClick={() => onDelete(task.id)} title="Eliminar" style={{ background: 'none', border: 'none', cursor: 'pointer', opacity: 0.8, transition: 'opacity 0.2s', display: 'flex', alignItems: 'center' }}>
                            <Trash2 size={18} />
                        </button>
                    </div>
                </div>
            </div>
        </Card>
    );
};

export default TaskItem;
