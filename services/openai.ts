import { Exercise } from '../types';

export const suggestExerciseName = async (prompt: string): Promise<string[]> => {
  try {
    const response = await fetch('http://localhost:3001/api/suggest-exercise', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ prompt }),
    });

    if (!response.ok) {
      throw new Error('Failed to get suggestions');
    }

    const data = await response.json();
    return data.suggestions.split(',').map((s: string) => s.trim());
  } catch (error) {
    console.error('Error fetching suggestions:', error);
    return [];
  }
};

export const getExerciseInstructions = async (exercise: Exercise): Promise<string> => {
  try {
    const response = await fetch('http://localhost:3001/api/exercise-instructions', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ exercise }),
    });

    if (!response.ok) {
      throw new Error('Failed to get instructions');
    }

    const data = await response.json();
    return data.instructions;
  } catch (error) {
    console.error('Error fetching instructions:', error);
    return 'Failed to get instructions. Please try again later.';
  }
};
