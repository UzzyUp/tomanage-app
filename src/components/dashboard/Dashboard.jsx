import React from 'react';
import Card from '../common/Card';
import {
    ClipboardList,
    CheckCircle2,
    Scale,
    Trophy,
    XCircle,
    Clock
} from 'lucide-react';

// eslint-disable-next-line no-unused-vars
const SummaryCard = ({ label, value, color, Icon }) => {
    return (
        <Card style={{ padding: '1rem', width: '100%', marginBottom: '0px' }}>
            <div className="flex items-center gap-4 justify-between w-full">
                <div className="flex items-center gap-3">
                    <div style={{
                        fontSize: '1.2rem',
                        padding: '10px',
                        borderRadius: '12px',
                        backgroundColor: `${color}15`,
                        color: color,
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        width: '42px',
                        height: '42px'
                    }}>
                        <Icon size={20} />
                    </div>
                    <h3 style={{
                        fontSize: '0.85rem',
                        color: 'var(--text-secondary)',
                        fontWeight: '600',
                        letterSpacing: '0.3px',
                        textTransform: 'none'
                    }}>
                        {label}
                    </h3>
                </div>
                <div style={{
                    fontSize: '1.2rem',
                    fontWeight: 'bold',
                    color: 'var(--text-primary)',
                    minWidth: 'fit-content'
                }}>
                    {value}
                </div>
            </div>
        </Card>
    );
};

const Dashboard = ({ tasks }) => {
    const stats = {
        total: tasks.length,
        completed: tasks.filter(t => t.status === 'completed').length,
        incomplete: tasks.filter(t => t.status === 'incomplete').length,
        postponed: tasks.filter(t => t.status === 'postponed').length,
        totalWeight: tasks.reduce((acc, t) => acc + (Number(t.weight) || 0), 0)
    };

    const weightCompleted = tasks
        .filter(t => t.status === 'completed')
        .reduce((acc, t) => acc + (Number(t.weight) || 0), 0);

    const weightPostponed = tasks
        .filter(t => t.status === 'postponed')
        .reduce((acc, t) => acc + (Number(t.weight) || 0), 0);

    const finalWeight = weightCompleted - weightPostponed;

    const categories = tasks.reduce((acc, t) => {
        acc[t.category] = (acc[t.category] || 0) + 1;
        return acc;
    }, {});

    return (
        <div className="flex flex-col gap-8" style={{ paddingBottom: '3rem' }}>
            <h2 style={{ fontSize: '1.5rem', textAlign: 'center', marginBottom: '0.5rem' }}>Resumen de Tareas</h2>

            {/* Prime Row: 2 Essential Stat Cards */}
            <div className="grid-container">
                <SummaryCard label="Tareas Registradas" value={stats.total} color="var(--primary)" Icon={ClipboardList} />
                <SummaryCard label="Tareas Finalizadas" value={stats.completed} color="var(--success)" Icon={CheckCircle2} />
            </div>

            {/* Second Row: 2 Essential Stat Cards */}
            <div className="grid-container">
                <SummaryCard label="Puntos Totales" value={stats.totalWeight} color="var(--accent)" Icon={Scale} />
                <SummaryCard label="Puntos Obtenidos" value={finalWeight} color="#38bdf8" Icon={Trophy} />
            </div>

            {/* Third Row: 2 Secondary Stat Cards */}
            <div className="grid-container">
                <SummaryCard label="Tareas Incompletas" value={stats.incomplete} color="var(--danger)" Icon={XCircle} />
                <SummaryCard label="Tareas Pospuestas" value={stats.postponed} color="var(--warning)" Icon={Clock} />
            </div>

            {/* Fourth Row: Category Distribution */}
            <Card className="mt-4">
                <h3 style={{ fontSize: '1.1rem', marginBottom: '1.5rem', textAlign: 'center', fontWeight: 'bold' }}>Distribución por Categoría</h3>
                <div className="flex flex-col gap-5">
                    {Object.entries(categories).length === 0 ? (
                        <p style={{ color: 'var(--text-secondary)', fontSize: '0.85rem', textAlign: 'center' }}>No hay tareas registradas</p>
                    ) : (
                        Object.entries(categories).map(([cat, count]) => (
                            <div key={cat} className="flex flex-col gap-2">
                                <div className="flex justify-between" style={{ fontSize: '0.9rem' }}>
                                    <span style={{ fontWeight: '500' }}>{cat}</span>
                                    <span style={{ color: 'var(--text-secondary)' }}>{count} ({Math.round((count / stats.total) * 100)}%)</span>
                                </div>
                                <div style={{
                                    height: '10px',
                                    backgroundColor: 'rgba(255,255,255,0.05)',
                                    borderRadius: '10px',
                                    overflow: 'hidden'
                                }}>
                                    <div style={{
                                        width: `${(count / stats.total) * 100}%`,
                                        background: 'linear-gradient(90deg, var(--primary), var(--accent))',
                                        height: '100%',
                                        borderRadius: '10px',
                                        transition: 'width 0.5s ease-out'
                                    }} />
                                </div>
                            </div>
                        ))
                    )}
                </div>
            </Card>

            <style jsx>{`
        .grid-container {
          display: flex;
          flex-direction: column;
          gap: 0.8rem;
          width: 100%;
          margin-bottom: 0.5rem;
        }

        @media (min-width: 450px) {
          .grid-container {
            display: grid;
            grid-template-columns: 1fr;
          }
        }
      `}</style>
        </div>
    );
};

export default Dashboard;
