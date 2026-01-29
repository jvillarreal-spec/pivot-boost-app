import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';

const BioDataHub = ({ onConnect, onBack }) => {
    const [connections, setConnections] = useState({
        wearable: false,
        labs: false,
        eeg: false
    });

    const handleConnect = (type) => {
        // Simulate connection delay
        setTimeout(() => {
            setConnections(prev => ({ ...prev, [type]: true }));
            onConnect(type);
        }, 1000);
    };

    return (
        <div className="container">
            <header className="mb-lg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)' }}>
                <button onClick={onBack} style={{ background: 'none', fontSize: '1.5rem', cursor: 'pointer' }}>←</button>
                <h1 className="serif">Conexiones Bio-Data</h1>
            </header>

            <p className="mb-lg" style={{ color: 'var(--text-secondary)' }}>
                Vincula tus fuentes de datos para una personalización profunda de tus rutas.
            </p>

            <Card className="mb-lg">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ marginBottom: '4px' }}>Wearables</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            Sincroniza HRV, Sueño y Actividad.
                        </p>
                    </div>
                    <Button
                        variant={connections.wearable ? 'ghost' : 'primary'}
                        style={{ width: 'auto' }}
                        onClick={() => handleConnect('wearable')}
                    >
                        {connections.wearable ? 'Conectado ✓' : 'Vincular'}
                    </Button>
                </div>
            </Card>

            <Card className="mb-lg">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ marginBottom: '4px' }}>Exámenes de Sangre</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            Carga tu PDF semestral para tendencias.
                        </p>
                    </div>
                    <Button
                        variant={connections.labs ? 'ghost' : 'primary'}
                        style={{ width: 'auto' }}
                        onClick={() => handleConnect('labs')}
                    >
                        {connections.labs ? 'Cargado ✓' : 'Subir PDF'}
                    </Button>
                </div>
            </Card>

            <Card className="mb-lg">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                    <div>
                        <h3 style={{ marginBottom: '4px' }}>EEG (Muse)</h3>
                        <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
                            Mide tu calma mental en tiempo real.
                        </p>
                    </div>
                    <Button
                        variant={connections.eeg ? 'ghost' : 'primary'}
                        style={{ width: 'auto' }}
                        onClick={() => handleConnect('eeg')}
                    >
                        {connections.eeg ? 'Vinculado ✓' : 'Sincronizar'}
                    </Button>
                </div>
            </Card>

            <div style={{ marginTop: 'auto', padding: 'var(--spacing-md)', backgroundColor: '#F0F4F1', borderRadius: 'var(--radius-md)' }}>
                <p style={{ fontSize: '0.8rem', color: 'var(--primary)', fontWeight: '600' }}>
                    🛡️ Tu privacidad es primero. No compartimos datos crudos con tu empresa.
                </p>
            </div>
        </div>
    );
};

export default BioDataHub;
