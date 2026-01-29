/**
 * Insight Engine v1
 * Generates human-readable insights based on trends and correlations.
 */

export const generateDailyInsight = (metrics) => {
    // Simulated logic for detecting trends
    const { sleep, stress, calm } = metrics;

    if (sleep.quality === 'high' && calm.trend === 'up') {
        return {
            text: "Tu consistencia de sueño está potenciando tu calma mental. Es un gran día para misiones de Dirección profunda.",
            action: "Misión: Enfoque Sostenido"
        };
    }

    if (stress.level === 'high') {
        return {
            text: "Hemos detectado una ligera elevación en tu respuesta al estrés. Una micro-regulación de respiración podría ayudarte ahora.",
            action: "Misión: Pausa de Rescate"
        };
    }

    return {
        text: "Tu sistema nervioso está equilibrado. Mantener la consistencia es tu mejor entrenamiento hoy.",
        action: "Misión: Consolidación"
    };
};

export const correlateMetrics = (metricA, metricB) => {
    // Simple correlation simulator (no clinical diagnosis)
    const correlations = [
        "Cuando duermes más de 8h, tu rumiación disminuye un 15%.",
        "Tus sesiones de EEG son un 20% más calmadas después de una misión de regulación.",
        "Los días con caminata matutina muestran un HRV más estable."
    ];
    return correlations[Math.floor(Math.random() * correlations.length)];
};
