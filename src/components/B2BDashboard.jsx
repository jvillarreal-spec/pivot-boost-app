import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';

const B2BDashboard = ({ onSwitchPersona }) => {
    const [uploads, setUploads] = useState({
        objectives: null,
        performance: null
    });

    const stats = [
        { label: 'Adherencia Semanal', value: '78%', trend: '+5%', color: 'var(--primary)' },
        { label: 'Índice de Resiliencia', value: '6.4/10', trend: '+0.2', color: 'var(--secondary)' },
        { label: 'Participación en Misiones', value: '92%', trend: 'Estable', color: 'var(--accent)' }
    ];

    return (
        <div className="container" style={{ maxWidth: '800px' }}>
            <header style={{ marginBottom: 'var(--spacing-xl)', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <div>
                    <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem' }}>Panel de Organización</p>
                    <h1 className="serif">Impacto en Bienestar</h1>
                </div>
                <Button variant="ghost" style={{ width: 'auto' }} onClick={onSwitchPersona}>
                    Ir a mi Espacio Personal →
                </Button>
            </header>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
                {stats.map((stat) => (
                    <Card key={stat.label} padding="md">
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '8px' }}>{stat.label}</p>
                        <h2 style={{ color: stat.color, fontSize: '1.8rem' }}>{stat.value}</h2>
                        <p style={{ fontSize: '0.75rem', marginTop: '4px', color: stat.trend.startsWith('+') ? 'var(--success)' : 'var(--text-secondary)' }}>
                            {stat.trend} esta semana
                        </p>
                    </Card>
                ))}
            </div>

            <section className="mb-lg">
                <h3>Tendencias Agregadas: Productividad vs Felicidad</h3>
                <Card className="mt-md" padding="xl">
                    <div style={{ position: 'relative', height: '250px', width: '100%' }}>
                        {/* Legend */}
                        <div style={{ display: 'flex', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-md)', justifyContent: 'flex-end', fontSize: '0.8rem' }}>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <div style={{ width: '12px', height: '3px', backgroundColor: 'var(--primary)' }}></div>
                                <span>Índice Felicidad (Bienestar)</span>
                            </div>
                            <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                                <div style={{ width: '12px', height: '3px', backgroundColor: 'var(--accent)' }}></div>
                                <span>Productividad (Cumplimiento)</span>
                            </div>
                        </div>

                        {/* Chart Area */}
                        <svg viewBox="0 0 500 200" style={{ width: '100%', height: '180px', overflow: 'visible' }}>
                            {/* Grid Lines */}
                            <line x1="0" y1="0" x2="500" y2="0" stroke="#EEE" strokeWidth="1" />
                            <line x1="0" y1="50" x2="500" y2="50" stroke="#EEE" strokeWidth="1" />
                            <line x1="0" y1="100" x2="500" y2="100" stroke="#EEE" strokeWidth="1" />
                            <line x1="0" y1="150" x2="500" y2="150" stroke="#EEE" strokeWidth="1" />
                            <line x1="0" y1="200" x2="500" y2="200" stroke="#CCC" strokeWidth="2" />

                            {/* Happiness Line (Primary Color) */}
                            <path
                                d="M 0 140 Q 50 130 100 110 T 200 80 T 300 100 T 400 70 T 500 50"
                                fill="none"
                                stroke="var(--primary)"
                                strokeWidth="3"
                                strokeLinecap="round"
                            />

                            {/* Productivity Line (Accent Color) */}
                            <path
                                d="M 0 160 Q 50 155 100 140 T 200 110 T 300 120 T 400 90 T 500 60"
                                fill="none"
                                stroke="var(--accent)"
                                strokeWidth="3"
                                strokeLinecap="round"
                                strokeDasharray="6,4"
                            />

                            {/* X-Axis Labels */}
                            <text x="0" y="220" fontSize="10" fill="#999">Lun</text>
                            <text x="100" y="220" fontSize="10" fill="#999">Mar</text>
                            <text x="200" y="220" fontSize="10" fill="#999">Mie</text>
                            <text x="300" y="220" fontSize="10" fill="#999">Jue</text>
                            <text x="400" y="220" fontSize="10" fill="#999">Vie</text>
                            <text x="500" y="220" fontSize="10" fill="#999">Hoy</text>
                        </svg>

                        {/* Highlight Insight */}
                        <div style={{
                            position: 'absolute',
                            top: '40%',
                            right: '5%',
                            backgroundColor: 'rgba(255,255,255,0.9)',
                            padding: '8px',
                            borderRadius: '8px',
                            boxShadow: 'var(--shadow-sm)',
                            border: '1px solid var(--secondary)',
                            fontSize: '0.75rem',
                            maxWidth: '120px'
                        }}>
                            <strong>Correlación 0.85:</strong> A mayor calma mental, aumenta el rendimiento.
                        </div>
                    </div>
                </Card>
            </section>

            <section className="mb-lg mt-xl">
                <h3>Gestión de Desempeño y Objetivos</h3>
                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-md)', marginTop: 'var(--spacing-md)' }}>
                    <Card padding="md">
                        <h4 style={{ marginBottom: '8px' }}>🎯 Objetivos Profesionales</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                            Carga las metas anuales o KPIs del equipo/colaborador.
                        </p>
                        <input
                            type="file"
                            id="objectives-upload"
                            hidden
                            onChange={(e) => setUploads(prev => ({ ...prev, objectives: e.target.files[0] }))}
                        />
                        <label htmlFor="objectives-upload">
                            <Button variant={uploads.objectives ? 'ghost' : 'primary'} style={{ width: '100%', border: uploads.objectives ? '1px dashed #CCC' : 'none' }} onClick={() => document.getElementById('objectives-upload').click()}>
                                {uploads.objectives ? `✓ ${uploads.objectives.name}` : 'Subir Objetivos (.pdf, .xlsx)'}
                            </Button>
                        </label>
                    </Card>

                    <Card padding="md">
                        <h4 style={{ marginBottom: '8px' }}>📈 Rendimiento Histórico</h4>
                        <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: '16px' }}>
                            Carga los resultados de evaluaciones de desempeño recientes.
                        </p>
                        <input
                            type="file"
                            id="performance-upload"
                            hidden
                            onChange={(e) => setUploads(prev => ({ ...prev, performance: e.target.files[0] }))}
                        />
                        <label htmlFor="performance-upload">
                            <Button variant={uploads.performance ? 'ghost' : 'primary'} style={{ width: '100%', border: uploads.performance ? '1px dashed #CCC' : 'none' }} onClick={() => document.getElementById('performance-upload').click()}>
                                {uploads.performance ? `✓ ${uploads.performance.name}` : 'Subir Rendimiento (.pdf, .xlsx)'}
                            </Button>
                        </label>
                    </Card>
                </div>
                {uploads.objectives && uploads.performance && (
                    <div style={{ marginTop: 'var(--spacing-md)', padding: 'var(--spacing-md)', backgroundColor: '#E8F5E9', borderRadius: 'var(--radius-md)', textAlign: 'center' }}>
                        <p style={{ color: '#2E7D32', fontWeight: '600', fontSize: '0.9rem' }}>
                            ✨ Datos listos para cruzar: Analizando cumplimiento de metas vs. gestión de energía.
                        </p>
                    </div>
                )}
            </section>

            <section>
                <h3>Insight de la Semana</h3>
                <Card className="mt-md" style={{ backgroundColor: 'var(--bg-light)', borderLeft: '4px solid var(--primary)' }}>
                    <p className="serif" style={{ fontSize: '1.1rem' }}>
                        "El equipo muestra una mayor adherencia a misiones de enfoque por la mañana. Considera reducir reuniones de 9:00 a 10:00 AM para potenciar este flujo."
                    </p>
                </Card>
            </section>
        </div>
    );
};

export default B2BDashboard;
