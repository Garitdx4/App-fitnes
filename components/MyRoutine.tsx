import React, { useState } from 'react';
import { WorkoutDay } from '../types';

const routineData: WorkoutDay[] = [
    {
        day: 1,
        title: "DÍA 1: EMPUJE PESADO",
        muscleGroups: "PECHO, HOMBRO, TRÍCEPS",
        exercises: [
            { name: "Aperturas en Polea (Cable Flys)", sets: "3", reps: "12-15", notes: "Fácil/Rápido. Siente el estiramiento.", focus: "Pecho General (Aislamiento)" },
            { name: "Elevaciones Laterales (Mancuernas)", sets: "4", reps: "12-15", notes: "Aislamiento. No uses impulso.", focus: "Hombro Medial" },
            { name: "Extensión de Tríceps (Polea Cuerda)", sets: "4", reps: "12-15", notes: "Aislamiento. Estira bien la cuerda.", focus: "Tríceps (Larga)" },
            { name: "Press Inclinado (Mancuernas)", sets: "4", reps: "8-12", notes: "Fuerte. Controla la bajada (3 seg.).", focus: "PECHO SUPERIOR (Prioridad)" },
            { name: "Press Militar (Barra o Máquina)", sets: "4", reps: "6-10", notes: "Pesado/Base. Sube el peso cada serie (Pirámide).", focus: "Hombro Anterior (Fuerza)" },
            { name: "Fondos en Paralelas", sets: "3", reps: "Al Fallo / 6-10 (con peso)", notes: "Pesado. Haz el máximo de repeticiones posibles.", focus: "Tríceps y Pecho (Compuesto)" }
        ]
    },
    {
        day: 2,
        title: "DÍA 2: TIRÓN COMPLETO",
        muscleGroups: "ESPALDA, BÍCEPS, ANTEBRAZO",
        exercises: [
            { name: "Pullover (Mancuerna o Cable)", sets: "3", reps: "12-15", notes: "Fácil/Estiramiento. Siente el dorsal.", focus: "Dorsal Ancho (Estiramiento)" },
            { name: "Curl Predicador (Máquina o Barra Z)", sets: "4", reps: "8-10", notes: "Aislamiento. Cero impulso.", focus: "Bíceps (Pico)" },
            { name: "Curl de Muñeca (con Barra)", sets: "3", reps: "15-20", notes: "Aislamiento/Rápido. Lento y controlado.", focus: "Antebrazo (Flexores)" },
            { name: "Remo Sentado (Polea, Agarre V)", sets: "3", reps: "10-12", notes: "Contracción. Aprieta los omóplatos 1 seg.", focus: "Espalda Media" },
            { name: "Jalón al Pecho (Agarre Neutro)", sets: "4", reps: "8-12", notes: "Fuerte. Concéntrate en bajar los codos.", focus: "Espalda Ancha (Grosor)" },
            { name: "Remo con Barra (Pendlay Row)", sets: "4", reps: "8-10", notes: "Pesado/Compuesto. Mantén la espalda recta.", focus: "Espalda General (Fuerza)" },
            { name: "Curl con Barra Recta", sets: "3", reps: "8-12", notes: "Pesado. No balancees el cuerpo.", focus: "Bíceps (Volumen/Fuerza)" }
        ]
    },
    {
        day: 3,
        title: "DÍA 3: PIERNA ÉPICA",
        muscleGroups: "CUÁDRICEPS, GLÚTEOS, FEMORALES, GEMELOS",
        exercises: [
            { name: "Extensión de Cuádriceps (1 Pierna)", sets: "3", reps: "15 por pierna", notes: "Fácil/Aislamiento. Controla la negativa.", focus: "Cuádriceps (Aislamiento)" },
            { name: "Curl Femoral Tumbado", sets: "3", reps: "10-15", notes: "Aislamiento. Siente la contracción.", focus: "Isquiotibiales" },
            { name: "Patada de Glúteo (en Polea)", sets: "3", reps: "12-15 por pierna", notes: "Aislamiento/Rápido. Contrae el glúteo.", focus: "Glúteo Mayor" },
            { name: "Zancadas Caminando (Mancuernas)", sets: "4", reps: "20 pasos (10/pierna)", notes: "Volumen. Paso largo para glúteo, paso corto para cuádriceps.", focus: "Glúteos y Cuádriceps (Intermedio)" },
            { name: "Peso Muerto Rumano", sets: "4", reps: "8-12", notes: "Fuerte. Busca el estiramiento profundo.", focus: "Femorales y Glúteos" },
            { name: "Sentadilla Libre (Profunda)", sets: "4", reps: "6-12", notes: "Pesado/Base. Esfuerzo máximo.", focus: "Cuádriceps y Glúteos (Fuerza)" },
            { name: "Prensa de 45 Grados", sets: "4", reps: "8-15", notes: "Pesado/Volumen. Foco en glúteos si pones los pies altos.", focus: "General Pierna (Volumen)" }
        ]
    },
    {
        day: 4,
        title: "DÍA 4: ACCESORIOS Y ABS",
        muscleGroups: "HOMBRO POSTERIOR, BRAZO, GEMELOS, TRAPECIO, CORE",
        exercises: [
            { name: "Face Pulls (Polea con Cuerda)", sets: "4", reps: "15-20", notes: "Fácil/Rápido. Tira hacia tu cara.", focus: "Hombro Posterior y Manguito" },
            { name: "Curl con Mancuernas (Alterno/Martillo)", sets: "3", reps: "12-15", notes: "Aislamiento. Gira la muñeca (si es alterno).", focus: "Bíceps y Braquial" },
            { name: "Jalones de Tríceps (Agarre V)", sets: "3", reps: "15-20", notes: "Volumen. Busca la congestión.", focus: "Tríceps (Aislamiento)" },
            { name: "Encogimientos (Mancuernas pesadas)", sets: "4", reps: "10-15", notes: "Fuerte. Aguanta 2 segundos arriba.", focus: "Trapecio" },
            { name: "Elevación de Gemelos de Pie", sets: "4", reps: "15-25", notes: "Pesado. Rest-Pause en todas las series.", focus: "Gemelos (Gastrocnemio)" },
            { name: "Elevaciones de Piernas Colgado", sets: "3", reps: "Al Fallo", notes: "Abdomen Fuerte. No uses inercia.", focus: "Abdomen (Bajo)" },
            { name: "Plancha Abdominal (con peso opcional)", sets: "3", reps: "60-90 seg.", notes: "Core. Contracción máxima del abdomen.", focus: "Estabilización" }
        ]
    },
    {
        day: 5,
        title: "DÍA 5: FUERZA SUPERIOR",
        muscleGroups: "PECHO, TRÍCEPS, BÍCEPS",
        exercises: [
            { name: "Cruce de Poleas (Ángulo Inclinado)", sets: "3", reps: "10-15", notes: "Fácil/Rápido. Foco total en la contracción.", focus: "PECHO SUPERIOR (Aislamiento)" },
            { name: "Press Francés (Barra Z o Mancuernas)", sets: "4", reps: "8-12", notes: "Estiramiento. No golpees la frente.", focus: "Tríceps (Larga/Estiramiento)" },
            { name: "Curl Concentrado (Mancuerna)", sets: "3", reps: "10-15", notes: "Aislamiento. Usa Negativas Lentas.", focus: "Bíceps (Definición)" },
            { name: "Press Banca Sentado en Máquina", sets: "4", reps: "8-12", notes: "Fuerte/Máquina. Última serie Rest-Pause.", focus: "Pecho (General)" },
            { name: "Press Cerrado en Banca Plana", sets: "3", reps: "8-12", notes: "Pesado. Agarre un poco más estrecho que hombros.", focus: "Tríceps (Fuerza)" },
            { name: "Súper Serie: Curl polea baja + Ext. polea alta", sets: "4", reps: "10 reps c/u", notes: "Finalizador. Descansa al terminar las 4 vueltas.", focus: "Bíceps y Tríceps (Volumen)" }
        ]
    }
];

type WeightsState = {
    [dayTitle: string]: {
        [exerciseName: string]: string;
    };
};

export const MyRoutine: React.FC = () => {
    const [activeDay, setActiveDay] = useState<number | null>(1);
    const [weights, setWeights] = useState<WeightsState>({});

    const handleWeightChange = (dayTitle: string, exerciseName: string, value: string) => {
        setWeights(prev => ({
            ...prev,
            [dayTitle]: {
                ...prev[dayTitle],
                [exerciseName]: value
            }
        }));
    };

    return (
        <div className="space-y-6">
            <h1 className="text-3xl font-bold text-gray-800">My Workout Routine</h1>
            <div className="space-y-3">
                {routineData.map(day => (
                    <div key={day.day} className="bg-white rounded-xl shadow-md border border-gray-100 overflow-hidden">
                        <button
                            onClick={() => setActiveDay(activeDay === day.day ? null : day.day)}
                            className="w-full text-left p-4 flex justify-between items-center bg-gray-50 hover:bg-gray-100 focus:outline-none"
                        >
                            <div>
                                <h2 className="text-xl font-bold text-green-600">{day.title}</h2>
                                <p className="text-sm font-medium text-gray-500">{day.muscleGroups}</p>
                            </div>
                            <i className={`fas fa-chevron-down transition-transform duration-300 ${activeDay === day.day ? 'rotate-180' : ''}`}></i>
                        </button>
                        {activeDay === day.day && (
                            <div className="p-4 overflow-x-auto">
                                <table className="w-full min-w-[600px] text-sm text-left text-gray-600">
                                    <thead className="text-xs text-gray-700 uppercase bg-gray-100">
                                        <tr>
                                            <th scope="col" className="px-4 py-3">Ejercicio</th>
                                            <th scope="col" className="px-4 py-3 text-center">Series</th>
                                            <th scope="col" className="px-4 py-3 text-center">Reps</th>
                                            <th scope="col" className="px-4 py-3 w-32">Peso</th>
                                            <th scope="col" className="px-4 py-3">Notas</th>
                                        </tr>
                                    </thead>
                                    <tbody>
                                        {day.exercises.map(ex => (
                                            <tr key={ex.name} className="bg-white border-b hover:bg-gray-50">
                                                <td className="px-4 py-3 font-semibold text-gray-900">{ex.name}</td>
                                                <td className="px-4 py-3 text-center">{ex.sets}</td>
                                                <td className="px-4 py-3 text-center">{ex.reps}</td>
                                                <td className="px-4 py-3">
                                                    <input 
                                                        type="text"
                                                        placeholder="e.g., 50kg"
                                                        value={weights[day.title]?.[ex.name] || ''}
                                                        onChange={(e) => handleWeightChange(day.title, ex.name, e.target.value)}
                                                        className="w-full p-1.5 border border-gray-300 rounded-md focus:ring-1 focus:ring-green-500 focus:border-green-500 text-sm"
                                                    />
                                                </td>
                                                <td className="px-4 py-3 text-xs">{ex.notes}</td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        )}
                    </div>
                ))}
            </div>
        </div>
    );
};
