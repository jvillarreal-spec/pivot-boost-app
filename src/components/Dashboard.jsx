import React from 'react';
import Card from './Card';
import Button from './Button';
import CoachChat from './CoachChat';

const Dashboard = ({ userData, onStartMission, onOpenBioData, onOpenInsights, onOpenTimeline }) => {
    const mission = {
        id: 'R1D1',
        title: 'El Espacio de la Decisión',
        time: '3 min',
        intention: 'Identificar el momento de pausa.'
    };

    return (
        <div className="container" style={{ paddingBottom: 'var(--spacing-xl)' }}>
            <header style={{ marginBottom: 'var(--spacing-xl)', marginTop: 'var(--spacing-lg)' }}>
                <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Buen día{userData?.name ? `, ${userData.name}` : ''}</p>
                <h1 className="serif" style={{ fontSize: '2rem' }}>Tu espacio de claridad</h1>
                <p style={{ color: 'var(--text-secondary)', marginTop: 'var(--spacing-xs)', fontSize: '1.1rem' }}>Vamos a hackear tu mente para llevarte a otro nivel</p>
            </header>

            <section>
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-lg)' }}>
                    <span style={{
                        backgroundColor: 'var(--secondary)',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        color: 'white'
                    }}>
                        Energía: {userData?.energy || 'Neutral'}
                    </span>
                    <span style={{
                        backgroundColor: 'var(--primary)',
                        padding: '4px 12px',
                        borderRadius: '20px',
                        fontSize: '0.8rem',
                        color: 'white'
                    }}>
                        Calma: {userData?.calm || 'Neutral'}
                    </span>
                </div>

                <Card padding="xl" style={{ border: '2px solid var(--primary)', position: 'relative' }}>
                    <span style={{
                        position: 'absolute',
                        top: '-12px',
                        left: '24px',
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        padding: '2px 12px',
                        borderRadius: '10px',
                        fontSize: '0.7rem',
                        fontWeight: '600'
                    }}>
                        MISIÓN DE HOY
                    </span>
                    <h2 style={{ marginBottom: 'var(--spacing-sm)' }}>{mission.title}</h2>
                    <p className="serif" style={{ color: 'var(--text-secondary)', marginBottom: 'var(--spacing-lg)' }}>
                        "{mission.intention}"
                    </p>
                    <div style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-xl)', fontSize: '0.9rem' }}>
                        <span>🕒 {mission.time}</span>
                        <span>•</span>
                        <span>Ruta: Regulación Básica</span>
                    </div>
                    <Button onClick={onStartMission}>
                        Empezar misión
                    </Button>
                </Card>

                <div className="text-center mt-md">
                    <Button variant="ghost" padding="sm" onClick={onOpenTimeline}>
                        Ver tu línea de tiempo →
                    </Button>
                </div>
            </section>

            <section className="mt-xl">
                <h3 className="serif" style={{ marginBottom: 'var(--spacing-md)' }}>Tu Guía Personal</h3>
                <CoachChat userData={userData} />
            </section>

            <section className="mt-xl">
                <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Tu Progreso</h3>
                <Card padding="md">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                        <div onClick={onOpenInsights} style={{ cursor: 'pointer', flex: 1 }}>
                            <p style={{ fontWeight: '600', marginBottom: '4px' }}>Racha: 1 día</p>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>Ver indicadores y evolución →</p>
                        </div>
                        <div style={{ width: '40px', height: '40px', borderRadius: '50%', border: '4px solid var(--secondary)', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                            <span style={{ fontSize: '0.8rem', fontWeight: '600' }}>1/7</span>
                        </div>
                    </div>
                </Card>
            </section>

            <section className="mt-xl">
                <h3 style={{ marginBottom: 'var(--spacing-md)' }}>Bio-Datos</h3>
                <Card padding="md">
                    <p style={{ fontSize: '0.9rem', marginBottom: 'var(--spacing-md)' }}>Conecta tus dispositivos para ver señales profundas.</p>
                    <Button variant="ghost" className="mb-sm" style={{ border: '1px dashed #CCC' }} onClick={onOpenBioData}>
                        + Vincular Wearable o EEG
                    </Button>
                </Card>
            </section>
        </div>
    );
};

export default Dashboard;
