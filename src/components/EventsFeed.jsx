import React from 'react';
import Card from './Card';

const EventsFeed = ({ onBack }) => {
    const events = [
        { id: 1, type: 'lab', title: 'Examen de Sangre Actualizado', time: 'Hoy, 08:30', description: 'Niveles de Cortisol en rango óptimo.' },
        { id: 2, type: 'eeg', title: 'Sesión EEG Focus', time: 'Ayer, 18:00', description: 'Lograste 5 min de flujo profundo.' },
        { id: 3, type: 'wearable', title: 'Oura: Sueño detectado', time: 'Ayer, 07:15', description: '8.4h con 2h de REM.' },
        { id: 4, type: 'psych', title: 'Evaluación Psicotécnica', time: '23 Ene, 10:00', description: 'Tolerancia al estrés: Alta.' },
        { id: 5, type: 'habit', title: 'Misión R1D3 Completada', time: '22 Ene, 09:00', description: 'Rachas: 3 días.' },
    ];

    const getIcon = (type) => {
        switch (type) {
            case 'lab': return '🔬';
            case 'eeg': return '🧠';
            case 'wearable': return '⌚';
            case 'psych': return '📝';
            default: return '✅';
        }
    };

    return (
        <div>
            <header className="mb-lg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                <button onClick={onBack} style={{ background: 'none', fontSize: '1.5rem', cursor: 'pointer', border: 'none' }}>←</button>
                <h2 className="serif">Historial de Eventos</h2>
            </header>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 'var(--spacing-md)' }}>
                {events.map((ev) => (
                    <Card key={ev.id} padding="md" style={{ display: 'flex', gap: 'var(--spacing-md)', alignItems: 'center' }}>
                        <div style={{ fontSize: '1.5rem', width: '40px', textAlign: 'center' }}>{getIcon(ev.type)}</div>
                        <div style={{ flex: 1 }}>
                            <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>{ev.time}</p>
                            <p style={{ fontWeight: '600' }}>{ev.title}</p>
                            <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>{ev.description}</p>
                        </div>
                    </Card>
                ))}
            </div>
        </div>
    );
};

export default EventsFeed;
