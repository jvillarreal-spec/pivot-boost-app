import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';

const CategoryDetail = ({ categoryId, onBack }) => {
    const [showRawData, setShowRawData] = useState(false);

    const categoriesData = {
        sleep: {
            title: 'Sueño',
            insight: 'Tu consistencia ha mejorado un 12%. El descanso profundo es clave para tu misiones de Dirección.',
            recommendation: 'Hoy te recomendamos la misión "Higiene del Sueño" antes de dormir.',
            color: 'var(--secondary)'
        },
        stress: {
            title: 'Estrés y Recuperación',
            insight: 'Se detectó un pico al mediodía. Tu HRV se recuperó rápidamente.',
            recommendation: 'Prueba una micro-regulación de 1 minuto.',
            color: 'var(--accent)'
        },
        nervous: {
            title: 'Sistema Nervioso',
            insight: 'Estado predominante: Parasimpático. Ideal para consolidar aprendizaje.',
            recommendation: 'Misión recomendada: Consolidación de Logros.',
            color: 'var(--primary)'
        },
        eeg: {
            title: 'EEG Muse',
            insight: 'Hoy lograste 4 minutos de calma profunda. Tu fatiga frontal es baja.',
            recommendation: 'Sigue así, el foco se entrena como un músculo.',
            color: 'var(--primary)'
        }
    };

    const data = categoriesData[categoryId] || { title: 'Detalle', insight: 'Cargando datos...', recommendation: 'Consulta con tu guía.' };

    return (
        <div>
            <header className="mb-lg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                <button onClick={onBack} style={{ background: 'none', fontSize: '1.5rem', cursor: 'pointer', border: 'none' }}>←</button>
                <h2 className="serif">{data.title}</h2>
            </header>

            <Card padding="xl" className="mb-lg">
                <div style={{ height: '150px', backgroundColor: '#F9F9F9', borderRadius: 'var(--radius-md)', display: 'flex', alignItems: 'center', justifyContent: 'center', marginBottom: 'var(--spacing-md)', border: '1px solid #EEE' }}>
                    <p style={{ color: 'var(--text-secondary)' }}>[ Gráfica de Tendencia {data.title} ]</p>
                </div>
                <h4 style={{ color: data.color }}>Insight Humano</h4>
                <p className="serif" style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-md)' }}>{data.insight}</p>

                <div style={{ backgroundColor: 'var(--bg-light)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-sm)', borderLeft: `4px solid ${data.color}` }}>
                    <p style={{ fontWeight: '600', fontSize: '0.9rem', marginBottom: '4px' }}>Acción Recomendada:</p>
                    <p style={{ fontSize: '0.95rem' }}>{data.recommendation}</p>
                </div>
            </Card>

            <Button variant="ghost" onClick={() => setShowRawData(!showRawData)}>
                {showRawData ? 'Ocultar datos crudos' : 'Ver datos crudos (vía API)'}
            </Button>

            {showRawData && (
                <div className="mt-md" style={{ fontSize: '0.8rem', backgroundColor: '#f0f0f0', padding: '10px', borderRadius: '5px', fontFamily: 'monospace' }}>
                    {JSON.stringify({ timestamp: new Date().toISOString(), value: 85.4, unit: 'score', noise: 'low' }, null, 2)}
                </div>
            )}
        </div>
    );
};

export default CategoryDetail;
