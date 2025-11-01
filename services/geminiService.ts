import { GoogleGenAI, Type } from "@google/genai";
import { Goal, Exercise, MealLog } from '../types';

const API_KEY = process.env.API_KEY;
if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

const exerciseSchema = {
  type: Type.OBJECT,
  properties: {
    name: { type: Type.STRING },
    description: { type: Type.STRING },
    instructions: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
    muscle_focus: {
      type: Type.ARRAY,
      items: { type: Type.STRING },
    },
  },
  required: ['name', 'description', 'instructions', 'muscle_focus'],
};

export const geminiService = {
  generateDailyChallenge: async (goals: Goal[]): Promise<{ title: string; description: string }> => {
    const prompt = `Based on these user goals: ${JSON.stringify(goals)}, generate a single, simple, and motivational daily fitness challenge. Respond in JSON format with "title" and "description" fields. The challenge should be achievable in one day. Be creative and encouraging. For example: a 15-minute HIIT workout, walk 5000 steps, or try a new healthy recipe.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              title: { type: Type.STRING },
              description: { type: Type.STRING },
            },
            required: ['title', 'description'],
          },
        },
      });
      return JSON.parse(response.text);
    } catch (error) {
      console.error("Error generating daily challenge:", error);
      return { title: "Hydration Hero", description: "Drink 8 glasses of water today to stay energized and hydrated!" };
    }
  },

  generateExercises: async (
    category: string,
    location: string,
    equipment: string
  ): Promise<Exercise[]> => {
    const prompt = `Generate a list of 5 exercises for the muscle group "${category}", suitable for training at "${location}" with the following equipment: "${equipment}". For each exercise, provide a name, description, step-by-step instructions, and primary muscle focus. Respond with a JSON array of objects.`;

    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.ARRAY,
            items: exerciseSchema,
          },
        },
      });
      const exercisesData = JSON.parse(response.text);
      return exercisesData;
    } catch (error) {
      console.error("Error generating exercises:", error);
      return [];
    }
  },

  analyzeMeal: async (mealDescription: string): Promise<Omit<MealLog, 'id' | 'description' | 'date'>> => {
    const prompt = `Analyze the nutritional content of this meal: "${mealDescription}". Provide estimated calories, protein (g), carbs (g), and fats (g). Also, give one brief, positive feedback or a helpful tip about the meal. Respond in JSON format with fields: "calories", "protein", "carbs", "fats", and "feedback".`;
    try {
      const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
        config: {
          responseMimeType: 'application/json',
          responseSchema: {
            type: Type.OBJECT,
            properties: {
              calories: { type: Type.NUMBER },
              protein: { type: Type.NUMBER },
              carbs: { type: Type.NUMBER },
              fats: { type: Type.NUMBER },
              feedback: { type: Type.STRING },
            },
            required: ['calories', 'protein', 'carbs', 'fats', 'feedback'],
          },
        },
      });
      return JSON.parse(response.text);
    } catch (error) {
      console.error("Error analyzing meal:", error);
      return {
        calories: 0,
        protein: 0,
        carbs: 0,
        fats: 0,
        feedback: "Could not analyze meal. Please try again.",
      };
    }
  },
};