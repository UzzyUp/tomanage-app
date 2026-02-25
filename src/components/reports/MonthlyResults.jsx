import React from 'react';
import Card from '../common/Card';

const MonthlyResults = ({ tasks }) => {


    const dailyStats = tasks.reduce((acc, task) => {
        const date = new Date(task.createdAt).toLocaleDateString();
        if (!acc[date]) {
            acc[date] = { created: 0, completed: 0, weight: 0, categories: {} };
        }
        acc[date].created += 1;

        // Track categories per day
        const cat = task.category || 'Sin Categoría';
        acc[date].categories[cat] = (acc[date].categories[cat] || 0) + 1;

        if (task.status === 'completed') {
            acc[date].completed += 1;
            acc[date].weight += (Number(task.weight) || 0);
        }
        return acc;
    }, {});

    const dates = Object.keys(dailyStats).sort((a, b) => new Date(b) - new Date(a));

    return (
        <div className="flex flex-col gap-6">
            <div className="report-header glass" style={{ borderRadius: 'var(--radius-lg)', marginBottom: '1rem', padding: '.5rem', textAlign: 'center' }}>
                <h2 style={{ fontSize: '1.5rem', marginBottom: '0.5rem' }}>Resultados del Mes</h2>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>
                    Análisis de productividad de los últimos 30 días
                </p>
            </div>

            <div className="flex flex-col gap-4">
                {dates.length === 0 ? (
                    <p style={{ textAlign: 'center', color: 'var(--text-muted)', marginTop: '2rem' }}>
                        No hay datos suficientes para generar el informe.
                    </p>
                ) : (
                    dates.map(date => (
                        <Card key={date} style={{ padding: '1.5rem' }}>
                            <div className="flex justify-between items-center mb-4">
                                <h3 style={{ fontSize: '1.1rem', fontWeight: '600' }}>{date}</h3>
                                <span style={{
                                    color: dailyStats[date].completed > 0 ? 'var(--success)' : 'var(--text-muted)',
                                    fontSize: '0.85rem',
                                    fontWeight: 'bold',
                                    backgroundColor: 'rgba(16, 185, 129, 0.1)',
                                    padding: '4px 12px',
                                    borderRadius: '20px'
                                }}>
                                    {dailyStats[date].completed} Completadas
                                </span>
                            </div>

                            <div className="flex justify-between w-full mb-4">
                                <div style={{ textAlign: 'center' }}>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Tareas Creadas</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold' }}>{dailyStats[date].created}</p>
                                </div>
                                <div style={{ textAlign: 'center' }}>
                                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', textTransform: 'uppercase' }}>Puntos Obtenidos</p>
                                    <p style={{ fontSize: '1.5rem', fontWeight: 'bold', color: 'var(--accent)' }}>{dailyStats[date].weight}</p>
                                </div>
                            </div>

                            <div style={{
                                display: 'flex',
                                gap: '0.4rem',
                                marginTop: '1rem',
                                paddingTop: '1rem',
                                borderTop: '1px solid rgba(255,255,255,0.05)',
                                width: '100%',
                                flexWrap: 'nowrap'
                            }}>
                                {Object.entries(dailyStats[date].categories).map(([cat, count]) => (
                                    <div key={cat} style={{
                                        fontSize: '0.7rem',
                                        backgroundColor: 'rgba(255, 255, 255, 0.05)',
                                        padding: '6px 8px',
                                        borderRadius: '6px',
                                        color: 'var(--text-secondary)',
                                        border: '1px solid var(--glass-border)',
                                        textAlign: 'center',
                                        flex: '1',
                                        whiteSpace: 'nowrap',
                                        overflow: 'hidden',
                                        textOverflow: 'ellipsis'
                                    }}>
                                        <span style={{ fontWeight: '600', color: 'var(--primary)' }}>{cat}:</span> {count}
                                    </div>
                                ))}
                            </div>

                            <div style={{
                                marginTop: '1.5rem',
                                height: '4px',
                                backgroundColor: 'rgba(255,255,255,0.05)',
                                borderRadius: '2px'
                            }}>
                                <div style={{
                                    width: `${(dailyStats[date].completed / dailyStats[date].created) * 100}%`,
                                    height: '100%',
                                    backgroundColor: 'var(--success)',
                                    borderRadius: '2px'
                                }} />
                            </div>
                        </Card>
                    ))
                )}
            </div>
        </div>
    );
};

export default MonthlyResults;
