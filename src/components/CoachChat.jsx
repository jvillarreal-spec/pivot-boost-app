import React, { useState, useEffect, useRef } from 'react';
import Card from './Card';
import Button from './Button';

const CoachChat = ({ userData }) => {
    const [messages, setMessages] = useState([]);
    const [inputValue, setInputValue] = useState('');
    const [isTyping, setIsTyping] = useState(false);
    const scrollRef = useRef(null);

    // AI logic simulation
    const getCoachResponse = (userMsg) => {
        const msg = userMsg.toLowerCase();
        if (msg.includes('hola') || msg.includes('buen')) return "¡Hola! Estoy aquí para ayudarte a navegar tu día. ¿Cómo te sientes en este momento?";
        if (msg.includes('estres') || msg.includes('ansia')) return "Siento que estés pasando por eso. Basado en tus bio-datos, hoy tu recuperación es buena, así que tienes resiliencia para manejarlo. ¿Quieres una micro-misión de respiración?";
        if (msg.includes('sueño') || msg.includes('cansado')) return "Veo que tu consistencia de sueño bajó anoche. Te sugiero priorizar misiones de 'Regulación' hoy y evitar café después de las 2 PM.";
        if (msg.includes('que hago') || msg.includes('consejo')) return "Hoy es un día ideal para 'Consolidar'. Tienes buena energía pero el foco está disperso. Te recomiendo la misión 'Enfoque Láser'.";
        return "Entiendo. Recuerda que cada pequeño paso cuenta para tu bienestar a largo plazo. ¿Hay algo específico sobre tu gestión del cerebro que quieras consultar?";
    };

    const handleSend = () => {
        if (!inputValue.trim()) return;

        const newUserMsg = { text: inputValue, sender: 'user', time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) };
        setMessages(prev => [...prev, newUserMsg]);
        setInputValue('');
        setIsTyping(true);

        setTimeout(() => {
            const botResponse = {
                text: getCoachResponse(newUserMsg.text),
                sender: 'coach',
                time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
            };
            setMessages(prev => [...prev, botResponse]);
            setIsTyping(false);
        }, 1500);
    };

    useEffect(() => {
        // Initial proactive message
        if (messages.length === 0) {
            setIsTyping(true);
            setTimeout(() => {
                setMessages([{
                    text: `Hola${userData?.name ? ` ${userData.name}` : ''}, soy tu guía. Hoy veo que tu calma está en nivel '${userData?.calm || 'medio'}'. ¿Cómo puedo ayudarte a gestionar tu energía hoy?`,
                    sender: 'coach',
                    time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
                }]);
                setIsTyping(false);
            }, 1000);
        }
    }, []);

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
        }
    }, [messages, isTyping]);

    return (
        <Card padding="md" style={{ display: 'flex', flexDirection: 'column', height: '350px', border: '1px solid #EEE' }}>
            <div style={{ borderBottom: '1px solid #F0F0F0', paddingBottom: '8px', marginBottom: '8px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div style={{ width: '10px', height: '10px', borderRadius: '50%', backgroundColor: '#4CAF50' }}></div>
                <h4 style={{ fontSize: '0.9rem', margin: 0 }}>Coach de Bienestar IA</h4>
            </div>

            <div ref={scrollRef} style={{ flex: 1, overflowY: 'auto', marginBottom: '12px', paddingRight: '4px' }}>
                {messages.map((msg, i) => (
                    <div key={i} style={{
                        marginBottom: '12px',
                        display: 'flex',
                        flexDirection: 'column',
                        alignItems: msg.sender === 'user' ? 'flex-end' : 'flex-start'
                    }}>
                        <div style={{
                            maxWidth: '85%',
                            padding: '10px 14px',
                            borderRadius: '16px',
                            backgroundColor: msg.sender === 'user' ? 'var(--primary)' : '#F5F5F5',
                            color: msg.sender === 'user' ? 'white' : 'var(--text-primary)',
                            fontSize: '0.9rem',
                            borderBottomRightRadius: msg.sender === 'user' ? '2px' : '16px',
                            borderBottomLeftRadius: msg.sender === 'coach' ? '2px' : '16px',
                        }}>
                            {msg.text}
                        </div>
                        <span style={{ fontSize: '0.65rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{msg.time}</span>
                    </div>
                ))}
                {isTyping && (
                    <div style={{ marginBottom: '12px', display: 'flex', gap: '4px' }}>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#CCC', animation: 'bounce 1s infinite 0.1s' }}></div>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#CCC', animation: 'bounce 1s infinite 0.2s' }}></div>
                        <div style={{ width: '6px', height: '6px', borderRadius: '50%', backgroundColor: '#CCC', animation: 'bounce 1s infinite 0.3s' }}></div>
                    </div>
                )}
            </div>

            <div style={{ display: 'flex', gap: '8px' }}>
                <input
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    onKeyPress={(e) => e.key === 'Enter' && handleSend()}
                    placeholder="Preguntar algo..."
                    style={{
                        flex: 1,
                        border: '1px solid #EEE',
                        borderRadius: '20px',
                        padding: '8px 16px',
                        fontSize: '0.9rem',
                        outline: 'none'
                    }}
                />
                <button
                    onClick={handleSend}
                    style={{
                        backgroundColor: 'var(--primary)',
                        color: 'white',
                        border: 'none',
                        borderRadius: '50%',
                        width: '36px',
                        height: '36px',
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'center',
                        cursor: 'pointer'
                    }}
                >
                    ↑
                </button>
            </div>

            <style>{`
                @keyframes bounce {
                    0%, 100% { transform: translateY(0); }
                    50% { transform: translateY(-5px); }
                }
            `}</style>
        </Card>
    );
};

export default CoachChat;
