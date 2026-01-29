import React, { useState } from 'react';
import './App.css';
import Button from './components/Button';
import Card from './components/Card';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import MissionEngine from './components/MissionEngine';
import BioDataHub from './components/BioDataHub';
import B2BDashboard from './components/B2BDashboard';
import UserInsights from './components/UserInsights';
import Dashboard360 from './components/Dashboard360';
import InteractiveTimeline from './components/InteractiveTimeline';

function App() {
  const [step, setStep] = useState('welcome');
  const [userData, setUserData] = useState(null);
  const [dashboardView, setDashboardView] = useState('summary'); // summary, timeline, categories, detail, events
  const [activeCategory, setActiveCategory] = useState(null);
  const [activeMission, setActiveMission] = useState(null);

  const missions = [
    {
      id: 'R1D1',
      type: 'respiration',
      title: 'El Espacio de la Decisión',
      time: '3 min',
      intention: 'Identificar el momento de pausa.',
      description: 'Una práctica de respiración rítmica para centrar tu sistema nervioso.'
    },
    {
      id: 'F1D1',
      type: 'focus',
      title: 'Enfoque Láser',
      time: '5 min',
      intention: 'Entrenar la atención plena.',
      description: 'Fortalece tu músculo del enfoque mediante la fijación visual.'
    },
    {
      id: 'G1D1',
      type: 'gratitude',
      title: 'Anclaje de Gratitud',
      time: '4 min',
      intention: 'Cultivar una mentalidad positiva.',
      description: 'Reconoce lo bueno en tu vida para mejorar tu resiliencia emocional.'
    }
  ];

  const handleOnboardingComplete = (data) => {
    setUserData(data);
    setStep('dashboard');
  };

  const renderContent = () => {
    switch (step) {
      case 'welcome':
        return (
          <div className="container text-center" style={{ justifyContent: 'center' }}>
            <div className="mb-lg">
              <h1 style={{ fontSize: '2.5rem', marginBottom: 'var(--spacing-sm)' }}>Pivot Boost</h1>
              <p className="serif" style={{ fontSize: '1.2rem', color: 'var(--text-secondary)' }}>
                Bienvenido a tu espacio de calma y claridad mental.
              </p>
            </div>

            <Card className="mt-xl">
              <p style={{ marginBottom: 'var(--spacing-lg)' }}>
                Diseñado para ayudarte a regular tus emociones y cultivar hábitos sostenibles.
              </p>
              <Button onClick={() => setStep('intro')}>
                Empezar
              </Button>
            </Card>

            <p style={{ marginTop: 'var(--spacing-xl)', fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
              Al continuar, confirmas que has leído nuestros términos de bienestar.
            </p>
          </div>
        );
      case 'intro':
        return (
          <div className="container" style={{ justifyContent: 'center' }}>
            <h1 className="text-center">Acuerdo de Bienestar</h1>
            <Card className="mt-xl">
              <p className="serif" style={{ fontSize: '1.1rem', marginBottom: 'var(--spacing-lg)' }}>
                Pivot Boost no es una herramienta médica ni terapéutica.
                Es un acompañamiento basado en hábitos para tu bienestar diario.
              </p>
              <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>
                Al usar esta plataforma, aceptas que los datos recolectados (incluyendo bio-datos simulados) son para tu uso personal y mejora de la experiencia.
              </p>
              <Button className="mt-xl" onClick={() => setStep('onboarding')}>
                Acepto y deseo continuar
              </Button>
            </Card>
          </div>
        );
      case 'onboarding':
        return <Onboarding onComplete={handleOnboardingComplete} />;
      case 'dashboard':
        return (
          <>
            <Dashboard
              userData={userData}
              onStartMission={() => {
                const randomMission = missions[Math.floor(Math.random() * missions.length)];
                setActiveMission(randomMission);
                setStep('mission');
              }}
              onOpenBioData={() => setStep('biodata')}
              onOpenInsights={() => setStep('insights')}
              onOpenTimeline={() => {
                setStep('dashboard360');
                setDashboardView('timeline');
              }}
            />
            <div className="container" style={{ minHeight: 'auto', paddingTop: 0 }}>
              <Button variant="ghost" onClick={() => setStep('b2b')}>
                Simular vista de Líder/HR →
              </Button>
            </div>
          </>
        );
      case 'mission':
        return (
          <MissionEngine
            mission={activeMission || missions[0]}
            onComplete={(data) => {
              console.log('Misión completada:', data);
              setStep('dashboard');
            }}
            onCancel={() => setStep('dashboard')}
          />
        );
      case 'biodata':
        return <BioDataHub
          onConnect={(type) => console.log('Connected:', type)}
          onBack={() => setStep('dashboard')}
        />;
      case 'insights':
        return <UserInsights userData={userData} onBack={() => setStep('dashboard')} />;
      case 'dashboard360':
        return (
          <Dashboard360
            view={dashboardView}
            activeCategory={activeCategory}
            onBack={() => {
              if (dashboardView === 'summary') setStep('dashboard');
              else setDashboardView('summary');
            }}
            onNavigate={(view, category = null) => {
              setDashboardView(view);
              if (category) setActiveCategory(category);
            }}
          />
        );
      case 'b2b':
        return <B2BDashboard onSwitchPersona={() => setStep('dashboard')} />;
      default:
        return <div>Pivot Boost</div>;
    }
  };

  const renderNavigation = () => {
    if (['welcome', 'intro', 'onboarding'].includes(step)) return null;
    return (
      <nav style={{
        position: 'fixed',
        bottom: 0,
        left: 0,
        right: 0,
        backgroundColor: 'white',
        borderTop: '1px solid #EEE',
        display: 'flex',
        justifyContent: 'space-around',
        padding: '12px 0',
        zIndex: 1000,
        boxShadow: '0 -2px 10px rgba(0,0,0,0.05)'
      }}>
        <button onClick={() => setStep('dashboard')} style={{ background: 'none', border: 'none', color: step === 'dashboard' ? 'var(--primary)' : '#888', textAlign: 'center' }}>
          <div style={{ fontSize: '1.2rem' }}>🏠</div>
          <div style={{ fontSize: '0.7rem' }}>Inicio</div>
        </button>
        <button
          onClick={() => {
            setStep('dashboard360');
            setDashboardView('summary');
          }}
          style={{ background: 'none', border: 'none', color: step === 'dashboard360' ? 'var(--primary)' : '#888', textAlign: 'center' }}
        >
          <div style={{ fontSize: '1.2rem' }}>🧠</div>
          <div style={{ fontSize: '0.7rem' }}>Dashboard 360°</div>
        </button>
        <button onClick={() => setStep('insights')} style={{ background: 'none', border: 'none', color: step === 'insights' ? 'var(--primary)' : '#888', textAlign: 'center' }}>
          <div style={{ fontSize: '1.2rem' }}>⚗️</div>
          <div style={{ fontSize: '0.7rem' }}>Insights</div>
        </button>
      </nav>
    );
  };

  return (
    <div className="app-root" style={{ paddingBottom: ['welcome', 'intro', 'onboarding'].includes(step) ? 0 : '70px' }}>
      {renderContent()}
      {renderNavigation()}
    </div>
  );
}

export default App;
