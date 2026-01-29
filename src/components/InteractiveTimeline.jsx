import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';

const InteractiveTimeline = ({ onBack }) => {
    const [period, setPeriod] = useState('Semana');
    const periods = ['Día', 'Semana', 'Mes', '6 Meses', 'Año'];

    const timelineEvents = [
        { type: 'mission', label: 'Misión R1D1', time: 'Lun 09:00', icon: 'M' },
        { type: 'eeg', label: 'Sesión EEG Focus', time: 'Mar 18:30', icon: 'E' },
        { type: 'lab', label: 'Examen Sangre (Q1)', time: 'Jue 08:00', icon: 'L' },
        { type: 'stress', label: 'Pico de Estrés Detectado', time: 'Vie 14:20', icon: '!' },
    ];

    const getComparisonLabel = () => {
        switch (period) {
            case 'Día': return 'vs. ayer';
            case 'Semana': return 'vs. semana anterior';
            case 'Mes': return 'vs. mes pasado';
            default: return 'vs. período anterior';
        }
    };

    return (
        <div style={{ paddingBottom: 'var(--spacing-xl)' }}>
            <div style={{ display: 'flex', gap: 'var(--spacing-sm)', marginBottom: 'var(--spacing-xl)', overflowX: 'auto', paddingBottom: '8px' }}>
                {periods.map(p => (
                    <button
                        key={p}
                        onClick={() => setPeriod(p)}
                        style={{
                            padding: '8px 16px',
                            borderRadius: '20px',
                            backgroundColor: period === p ? 'var(--primary)' : 'white',
                            color: period === p ? 'white' : 'var(--text-secondary)',
                            border: `1px solid ${period === p ? 'var(--primary)' : '#EEE'}`,
                            fontSize: '0.85rem',
                            whiteSpace: 'nowrap',
                            cursor: 'pointer'
                        }}
                    >
                        {p}
                    </button>
                ))}
            </div>

            <Card padding="xl" className="mb-xl">
                <div style={{ height: '220px', display: 'flex', alignItems: 'flex-end', gap: '8px', borderBottom: '1px solid #EEE', position: 'relative', paddingBottom: '10px' }}>
                    {/* Mock Chart Lines */}
                    {[60, 40, 90, 70, 50, 80, 75].map((h, i) => (
                        <div key={i} style={{
                            flex: 1,
                            height: `${h}%`,
                            backgroundColor: 'var(--primary)',
                            opacity: 0.15,
                            borderRadius: '4px 4px 0 0',
                            position: 'relative'
                        }}>
                            {/* Marker placeholder */}
                            {i === 1 && <div title="EEG" style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--primary)', color: 'white', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>E</div>}
                            {i === 3 && <div title="Lab" style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--accent)', color: 'white', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>L</div>}
                            {i === 5 && <div title="Mission" style={{ position: 'absolute', top: '-25px', left: '50%', transform: 'translateX(-50%)', width: '20px', height: '20px', borderRadius: '50%', backgroundColor: 'var(--secondary)', color: 'white', fontSize: '0.6rem', display: 'flex', alignItems: 'center', justifyContent: 'center' }}>M</div>}
                        </div>
                    ))}
                    <div style={{ position: 'absolute', top: '20%', left: 0, right: 0, borderTop: '1px dashed #EEE', opacity: 0.5 }}></div>
                    <div style={{ position: 'absolute', top: '50%', left: 0, right: 0, borderTop: '1px dashed #EEE', opacity: 0.5 }}></div>
                </div>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginTop: 'var(--spacing-md)', textAlign: 'center' }}>
                    <span style={{ color: 'var(--primary)', fontWeight: '600' }}>+4% Estabilidad</span> {getComparisonLabel()}
                </p>
            </Card>

            <section>
                <h3 className="serif" style={{ marginBottom: 'var(--spacing-md)' }}>Eventos Destacados</h3>
                <div style={{ position: 'relative', paddingLeft: 'var(--spacing-xl)' }}>
                    <div style={{ position: 'absolute', left: '7px', top: 0, bottom: 0, width: '2px', backgroundColor: '#F0F0F0' }}></div>
                    {timelineEvents.map((ev, idx) => (
                        <div key={idx} style={{ position: 'relative', marginBottom: 'var(--spacing-lg)' }}>
                            <div style={{
                                position: 'absolute',
                                left: '-27px',
                                top: '2px',
                                width: '22px',
                                height: '22px',
                                borderRadius: '50%',
                                backgroundColor: ev.type === 'stress' ? 'var(--accent)' : 'var(--primary)',
                                color: 'white',
                                display: 'flex',
                                alignItems: 'center',
                                justifyContent: 'center',
                                fontSize: '0.7rem',
                                fontWeight: 'bold',
                                border: '3px solid white'
                            }}>{ev.icon}</div>
                            <div onClick={() => console.log('Expand event', ev.label)} style={{ cursor: 'pointer' }}>
                                <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{ev.time}</p>
                                <p style={{ fontWeight: '600' }}>{ev.label}</p>
                            </div>
                        </div>
                    ))}
                </div>
            </section>
        </div>
    );
};

export default InteractiveTimeline;
