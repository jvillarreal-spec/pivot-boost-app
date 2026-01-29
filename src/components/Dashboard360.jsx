import React from 'react';
import Card from './Card';
import Button from './Button';
import InteractiveTimeline from './InteractiveTimeline';
import CategoryDetail from './CategoryDetail';
import EventsFeed from './EventsFeed';

const Dashboard360 = ({ view, activeCategory, onBack, onNavigate }) => {
    const categories = [
        { id: 'nervous', title: 'Sistema Nervioso', status: 'Recuperación', value: 'Parasimpático ↔', color: 'var(--primary)' },
        { id: 'sleep', title: 'Sueño', status: 'Alta Calidad', value: '8.4h', color: 'var(--secondary)' },
        { id: 'stress', title: 'Estrés', status: 'Estable', value: 'Bajo', color: 'var(--accent)' },
        { id: 'mind', title: 'Mente (Rumiación)', status: 'Mejorando', value: 'Baja', color: '#B6C9BB' },
        { id: 'eeg', title: 'Muse EEG', status: '+15% Foco', value: 'Foco Alto', color: 'var(--primary)' },
        { id: 'labs', title: 'Labs / Sangre', status: 'Hace 2 meses', value: 'Estable', color: 'var(--secondary)' },
        { id: 'psych', title: 'Psicotécnicos', status: 'Pendiente', value: 'Evaluar', color: '#D68C8C' },
        { id: 'habits', title: 'Hábitos', status: 'Racha 3d', value: 'Consistente', color: 'var(--primary)' },
    ];

    const renderSummary = () => (
        <>
            <div style={{ backgroundColor: 'var(--bg-light)', padding: 'var(--spacing-md)', borderRadius: 'var(--radius-md)', marginBottom: 'var(--spacing-xl)', borderLeft: '4px solid var(--primary)' }}>
                <p className="serif" style={{ fontSize: '1.1rem', color: 'var(--text-primary)' }}>
                    "Tu sistema nervioso muestra una excelente recuperación hoy. Es el momento ideal para misiones de Consolidación."
                </p>
            </div>

            <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(160px, 1fr))', gap: 'var(--spacing-md)', marginBottom: 'var(--spacing-xl)' }}>
                {categories.map((cat) => (
                    <Card
                        key={cat.id}
                        padding="md"
                        style={{ cursor: 'pointer', transition: 'transform 0.2s ease' }}
                        onClick={() => onNavigate('detail', cat.id)}
                    >
                        <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)', marginBottom: '4px' }}>{cat.title}</p>
                        <h3 style={{ color: cat.color, fontSize: '1.2rem', marginBottom: '8px' }}>{cat.value}</h3>
                        <span style={{ fontSize: '0.7rem', backgroundColor: '#F0F0F0', padding: '2px 8px', borderRadius: '10px' }}>
                            {cat.status}
                        </span>
                    </Card>
                ))}
            </div>

            <section className="mb-xl">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                    <h3 className="serif">Línea de Tiempo</h3>
                    <Button variant="ghost" padding="sm" onClick={() => onNavigate('timeline')}>Explorar →</Button>
                </div>
                <Card padding="xl" style={{ textAlign: 'center', backgroundColor: '#FAFAFA' }}>
                    <div style={{ height: '80px', display: 'flex', alignItems: 'flex-end', gap: '4px', borderBottom: '1px solid #EEE', marginBottom: 'var(--spacing-md)' }}>
                        {[40, 60, 30, 80, 50, 70, 90].map((h, i) => (
                            <div key={i} style={{ flex: 1, height: `${h}%`, backgroundColor: 'var(--primary)', opacity: 0.2, borderRadius: '2px 2px 0 0' }}></div>
                        ))}
                    </div>
                </Card>
            </section>

            <section className="mb-xl">
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 'var(--spacing-md)' }}>
                    <h3 className="serif">Eventos Recientes</h3>
                    <Button variant="ghost" padding="sm" onClick={() => onNavigate('events')}>Ver todo →</Button>
                </div>
                <Card padding="md">
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>Último evento: Sesión EEG Focus (Ayer, 18:00)</p>
                </Card>
            </section>

            <section style={{ marginTop: 'var(--spacing-xl)', borderTop: '1px solid #EEE', paddingTop: 'var(--spacing-lg)' }}>
                <h4 className="serif" style={{ fontSize: '1rem', marginBottom: 'var(--spacing-sm)' }}>Privacidad y Datos</h4>
                <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginBottom: 'var(--spacing-md)' }}>Gestiona tus conexiones y consentimiento granular.</p>
                <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                    <Button variant="ghost" padding="sm" style={{ fontSize: '0.8rem', border: '1px solid #DDD' }}>Gestionar Fuentes</Button>
                    <Button variant="ghost" padding="sm" style={{ fontSize: '0.8rem', border: '1px solid #DDD' }}>Exportar Datos</Button>
                </div>
            </section>
        </>
    );

    const renderContent = () => {
        switch (view) {
            case 'summary': return renderSummary();
            case 'timeline': return <InteractiveTimeline onBack={() => onNavigate('summary')} />;
            case 'detail': return <CategoryDetail categoryId={activeCategory} onBack={() => onNavigate('summary')} />;
            case 'events': return <EventsFeed onBack={() => onNavigate('summary')} />;
            case 'categories': return (
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(140px, 1fr))', gap: 'var(--spacing-md)' }}>
                    {categories.map(cat => (
                        <Card key={cat.id} padding="md" onClick={() => onNavigate('detail', cat.id)} style={{ cursor: 'pointer' }}>
                            <p style={{ fontSize: '0.8rem' }}>{cat.title}</p>
                        </Card>
                    ))}
                </div>
            );
            default: return renderSummary();
        }
    };

    return (
        <div className="container" style={{ maxWidth: '800px', paddingBottom: 'var(--spacing-xl)' }}>
            <header className="mb-lg" style={{ display: 'flex', alignItems: 'center', gap: 'var(--spacing-md)', paddingTop: 'var(--spacing-lg)' }}>
                {view !== 'categories' && (
                    <button onClick={onBack} style={{ background: 'none', fontSize: '1.5rem', cursor: 'pointer', border: 'none' }}>←</button>
                )}
                <h1 className="serif">Dashboard 360°</h1>
            </header>

            {renderContent()}
        </div>
    );
};

export default Dashboard360;
