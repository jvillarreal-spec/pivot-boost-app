import React, { useState } from 'react';
import Card from './Card';
import Button from './Button';

const steps = [
    {
        id: 'perception',
        title: '¿Cómo te sientes hoy?',
        description: 'Tus respuestas nos ayudan a personalizar tu primera misión.',
        questions: [
            { id: 'energy', label: 'Energía', options: ['Agotado', 'Baja', 'Neutral', 'Alta', 'Vibrante'] },
            { id: 'calm', label: 'Calma', options: ['Ansioso', 'Inquieto', 'Neutral', 'Calmado', 'Sereno'] }
        ]
    },
    {
        id: 'goal',
        title: '¿Cuál es tu enfoque actual?',
        description: 'Selecciona lo que más necesitas cultivar en este momento.',
        questions: [
            { id: 'primary_goal', label: 'Objetivo', options: ['Calma', 'Enfoque', 'Sueño', 'Resiliencia'] }
        ]
    },
    {
        id: 'availability',
        title: '¿De cuánto tiempo dispones?',
        description: 'Pivot Boost se adapta a tu ritmo, no al revés.',
        questions: [
            { id: 'minutes', label: 'Minutos diarios', options: ['3-5 min', '5-10 min', '15+ min'] }
        ]
    },
    {
        id: 'coach',
        title: 'Tu Coach IA',
        description: '¿Cómo prefieres que sea tu acompañamiento?',
        questions: [
            { id: 'tone', label: 'Tono del coach', options: ['Suave', 'Neutral', 'Directo'] }
        ]
    }
];

const Onboarding = ({ onComplete }) => {
    const [currentStepIdx, setCurrentStepIdx] = useState(0);
    const [answers, setAnswers] = useState({});

    const currentStep = steps[currentStepIdx];

    const handleSelect = (questionId, value) => {
        setAnswers({ ...answers, [questionId]: value });
    };

    const next = () => {
        if (currentStepIdx < steps.length - 1) {
            setCurrentStepIdx(currentStepIdx + 1);
        } else {
            onComplete(answers);
        }
    };

    return (
        <div className="container" style={{ justifyContent: 'center' }}>
            <div className="mb-lg text-center">
                <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)', textTransform: 'uppercase', letterSpacing: '1px' }}>
                    Paso {currentStepIdx + 1} de {steps.length}
                </span>
                <h2 style={{ marginTop: 'var(--spacing-sm)' }}>{currentStep.title}</h2>
                <p className="serif" style={{ color: 'var(--text-secondary)' }}>{currentStep.description}</p>
            </div>

            <Card>
                {currentStep.questions.map((q) => (
                    <div key={q.id} style={{ marginBottom: 'var(--spacing-xl)' }}>
                        <label style={{ display: 'block', marginBottom: 'var(--spacing-md)', fontWeight: '600' }}>{q.label}</label>
                        <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 'var(--spacing-sm)' }}>
                            {q.options.map((opt) => (
                                <button
                                    key={opt}
                                    onClick={() => handleSelect(q.id, opt)}
                                    style={{
                                        padding: 'var(--spacing-md)',
                                        borderRadius: 'var(--radius-md)',
                                        border: `1px solid ${answers[q.id] === opt ? 'var(--primary)' : '#EEE'}`,
                                        backgroundColor: answers[q.id] === opt ? 'var(--bg-light)' : 'white',
                                        color: answers[q.id] === opt ? 'var(--primary)' : 'var(--text-primary)',
                                        fontWeight: answers[q.id] === opt ? '600' : '400',
                                        transition: 'all 0.2s ease'
                                    }}
                                >
                                    {opt}
                                </button>
                            ))}
                        </div>
                    </div>
                ))}

                <Button
                    className="mt-xl"
                    onClick={next}
                    disabled={currentStep.questions.some(q => !answers[q.id])}
                >
                    {currentStepIdx === steps.length - 1 ? 'Finalizar' : 'Siguiente'}
                </Button>
            </Card>
        </div>
    );
};

export default Onboarding;
