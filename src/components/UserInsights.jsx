import React from 'react';
import Card from './Card';
import Button from './Button';

const UserInsights = ({ userData, onBack }) => {
    const evolutionData = [
        { day: 'Lun', level: 60 },
        { day: 'Mar', level: 65 },
        { day: 'Mie', level: 80 },
        { day: 'Jue', level: 75 },
        { day: 'Vie', level: 90 },
        { day: 'Sab', level: 85 },
        { day: 'Dom', level: 95 },
    ];

    return (
        <div className="container">
            <header className="mb-lg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                <button onClick={onBack} style={{ background: 'none', fontSize: '1.5rem', cursor: 'pointer', border: 'none' }}>←</button>
                <h1 className="serif">Tu Evolución</h1>
            </header>

            <p className="mb-lg" style={{ color: 'var(--text-secondary)' }}>
                Observa cómo ha florecido tu bienestar en la última semana.
            </p>

            <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
                <Card padding="md" style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Calma Promedio</p>
                    <h2 style={{ color: 'var(--primary)', marginTop: '4px' }}>{userData?.calm || 'Sereno'}</h2>
                </Card>
                <Card padding="md" style={{ textAlign: 'center' }}>
                    <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Foco Semanal</p>
                    <h2 style={{ color: 'var(--secondary)', marginTop: '4px' }}>8.2</h2>
                </Card>
            </div>

            <section className="mb-xl">
                <h3>Tendencia de Coherencia Cardíaca</h3>
                <Card className="mt-md" padding="xl">
                    <div style={{
                        height: '150px',
                        display: 'flex',
                        alignItems: 'flex-end',
                        gap: 'var(--spacing-sm)',
                        paddingBottom: '20px',
                        borderBottom: '1px solid #EEE'
                    }}>
                        {evolutionData.map((d) => (
                            <div key={d.day} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
                                <div style={{
                                    width: '100%',
                                    height: `${d.level}%`,
                                    backgroundColor: 'var(--primary)',
                                    opacity: 0.6 + (d.level / 200),
                                    borderRadius: '4px 4px 0 0'
                                }}></div>
                                <span style={{ fontSize: '0.7rem', color: 'var(--text-secondary)' }}>{d.day}</span>
                            </div>
                        ))}
                    </div>
                </Card>
            </section>

            <section>
                <h3>Tus Logros</h3>
                <Card className="mt-md" padding="md">
                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#FDF2E9', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                            🌱
                        </div>
                        <div>
                            <p style={{ fontWeight: '600' }}>Primeros Pasos</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Completaste tu primera ruta de regulación.</p>
                        </div>
                    </div>
                </Card>

                <Card className="mt-sm" padding="md">
                    <div style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                        <div style={{ width: '50px', height: '50px', borderRadius: '50%', backgroundColor: '#EBF5FB', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '1.5rem' }}>
                            🌊
                        </div>
                        <div>
                            <p style={{ fontWeight: '600' }}>Maestro de la Pausa</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>3 días seguidos de misiones conscientes.</p>
                        </div>
                    </div>
                </Card>
            </section>

            <div style={{ marginTop: 'var(--spacing-xl)', textAlign: 'center' }}>
                <p className="serif" style={{ fontStyle: 'italic', color: 'var(--text-secondary)' }}>
                    "La consistencia es el suelo donde crece la paz."
                </p>
            </div>
        </div>
    );
};

export default UserInsights;
