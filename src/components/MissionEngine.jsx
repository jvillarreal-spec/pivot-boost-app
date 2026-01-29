import React, { useState, useEffect, useRef } from 'react';
import Card from './Card';
import Button from './Button';

const MissionEngine = ({ mission, onComplete, onCancel }) => {
    const [currentStep, setCurrentStep] = useState(0);
    const [reflection, setReflection] = useState('');
    const [gratitudeList, setGratitudeList] = useState(['', '', '']);
    const audioRef = useRef(null);

    // Define steps based on mission type
    const getSteps = () => {
        const introStep = {
            type: 'intro',
            title: mission.title,
            content: mission.description || 'Bienvenido a tu misión. Tómate un momento para sentarte cómodamente.',
            action: 'Comenzar'
        };

        const outroStep = {
            type: 'outro',
            title: 'Misión Completada',
            content: 'Has dedicado tiempo de calidad a tu mente. ¿Cómo te sientes ahora?',
            action: 'Finalizar'
        };

        const reflectionStep = {
            type: 'reflection',
            title: 'Reflexión Final',
            content: '¿Qué insight te llevas de esta práctica?',
            action: 'Guardar'
        };

        if (mission.id === 'R1D1' || mission.type === 'respiration') {
            return [
                introStep,
                {
                    type: 'breathe',
                    title: 'Respiración Guiada',
                    content: 'Inhala... Mantén... Exhala... Sigue el ritmo del círculo y la guía de audio.',
                    action: 'Siguiente',
                    audioUrl: 'https://cdn.pixabay.com/download/audio/2022/05/27/audio_1808f30304.mp3?filename=meditation-bowl-81535.mp3' // Placeholder meditation sound
                },
                reflectionStep,
                outroStep
            ];
        }

        if (mission.type === 'focus') {
            return [
                introStep,
                {
                    type: 'focus_exercise',
                    title: 'Enfoque Láser',
                    content: 'Mantén tu mirada fija en el punto central. Si tu mente divaga, tráela suavemente de vuelta.',
                    action: 'He terminado'
                },
                reflectionStep,
                outroStep
            ];
        }

        if (mission.type === 'gratitude') {
            return [
                introStep,
                {
                    type: 'gratitude_list',
                    title: 'Anclaje de Gratitud',
                    content: 'Enlista 3 cosas pequeñas o grandes por las que sientes agradecimiento hoy.',
                    action: 'Siguiente'
                },
                reflectionStep,
                outroStep
            ];
        }

        // Default fallback steps
        return [introStep, reflectionStep, outroStep];
    };

    const steps = getSteps();
    const step = steps[currentStep];

    const handleNext = () => {
        if (currentStep < steps.length - 1) {
            setCurrentStep(currentStep + 1);
        } else {
            onComplete({ reflection, gratitudeList });
        }
    };

    useEffect(() => {
        if (step.type === 'breathe' && audioRef.current) {
            audioRef.current.play().catch(e => console.log("Audio autoplay blocked or failed", e));
        }
    }, [currentStep, step.type]);

    return (
        <div className="container" style={{ justifyContent: 'center' }}>
            <header className="mb-lg text-center">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>
                    Paso {currentStep + 1} de {steps.length}
                </span>
                <h2 className="serif">{step.title}</h2>
            </header>

            <Card>
                {step.type === 'breathe' && (
                    <div style={{ textAlign: 'center', marginBottom: 'var(--spacing-lg)' }}>
                        <div className="breathing-circle" style={{
                            width: '140px',
                            height: '140px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--primary)',
                            opacity: 0.4,
                            margin: 'var(--spacing-xl) auto',
                            animation: 'breathe-animation 8s infinite ease-in-out'
                        }}></div>
                        <div style={{ marginTop: 'var(--spacing-md)' }}>
                            <audio ref={audioRef} controls style={{ width: '100%', height: '32px' }}>
                                <source src={step.audioUrl} type="audio/mpeg" />
                                Tu navegador no soporta el audio.
                            </audio>
                            <p style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', marginTop: '8px' }}>
                                🔊 Guía de audio activa
                            </p>
                        </div>
                    </div>
                )}

                {step.type === 'focus_exercise' && (
                    <div style={{ display: 'flex', justifyContent: 'center', margin: 'var(--spacing-xl) 0' }}>
                        <div style={{
                            width: '20px',
                            height: '20px',
                            borderRadius: '50%',
                            backgroundColor: 'var(--accent)',
                            boxShadow: '0 0 20px var(--accent)',
                            animation: 'pulse 2s infinite'
                        }}></div>
                    </div>
                )}

                {step.type === 'gratitude_list' && (
                    <div style={{ marginBottom: 'var(--spacing-lg)' }}>
                        {gratitudeList.map((item, idx) => (
                            <input
                                key={idx}
                                value={item}
                                onChange={(e) => {
                                    const newList = [...gratitudeList];
                                    newList[idx] = e.target.value;
                                    setGratitudeList(newList);
                                }}
                                placeholder={`${idx + 1}. Agradezco por...`}
                                style={{
                                    width: '100%',
                                    padding: '12px',
                                    marginBottom: '10px',
                                    borderRadius: '8px',
                                    border: '1px solid #EEE',
                                    fontFamily: 'inherit'
                                }}
                            />
                        ))}
                    </div>
                )}

                <p className="serif" style={{ fontSize: '1.2rem', textAlign: 'center', marginBottom: 'var(--spacing-xl)' }}>
                    {step.content}
                </p>

                {step.type === 'reflection' && (
                    <textarea
                        placeholder="Escribe aquí tu pensamiento..."
                        value={reflection}
                        onChange={(e) => setReflection(e.target.value)}
                        style={{
                            width: '100%',
                            height: '100px',
                            padding: 'var(--spacing-md)',
                            borderRadius: 'var(--radius-md)',
                            border: '1px solid #EEE',
                            fontFamily: 'inherit',
                            marginBottom: 'var(--spacing-lg)'
                        }}
                    />
                )}

                <div style={{ display: 'flex', gap: 'var(--spacing-sm)' }}>
                    <Button onClick={handleNext}>
                        {step.action}
                    </Button>
                    {currentStep === 0 && (
                        <Button variant="ghost" onClick={onCancel}>Cerrar</Button>
                    )}
                </div>
            </Card>

            <style>{`
                @keyframes breathe-animation {
                    0% { transform: scale(0.8); opacity: 0.3; }
                    50% { transform: scale(1.4); opacity: 0.6; }
                    100% { transform: scale(0.8); opacity: 0.3; }
                }
                @keyframes pulse {
                    0% { transform: scale(1); opacity: 1; }
                    50% { transform: scale(1.2); opacity: 0.7; }
                    100% { transform: scale(1); opacity: 1; }
                }
            `}</style>
        </div>
    );
};

export default MissionEngine;
