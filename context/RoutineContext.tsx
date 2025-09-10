
import React, { createContext, useContext, ReactNode } from 'react';
import { Routine, Exercise } from '../types';
import useLocalStorage from '../hooks/useLocalStorage';
import { INITIAL_ROUTINES } from '../constants';

interface RoutineContextType {
  routines: Routine[];
  getRoutineById: (id: string) => Routine | undefined;
  addRoutine: (routine: Omit<Routine, 'id' | 'exercises'>) => string;
  updateRoutine: (routine: Routine) => void;
  deleteRoutine: (id: string) => void;
  addExercise: (routineId: string, exercise: Omit<Exercise, 'id' | 'orden'>) => void;
  updateExercise: (routineId: string, exercise: Exercise) => void;
  deleteExercise: (routineId: string, exerciseId: string) => void;
}

const RoutineContext = createContext<RoutineContextType | undefined>(undefined);

export const RoutineProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [routines, setRoutines] = useLocalStorage<Routine[]>('routines', INITIAL_ROUTINES);

  const getRoutineById = (id: string) => routines.find(r => r.id === id);

  const addRoutine = (routineData: Omit<Routine, 'id' | 'exercises'>): string => {
    const newId = `routine-${Date.now()}`;
    const newRoutine: Routine = { ...routineData, id: newId, exercises: [] };
    setRoutines(prev => [...prev, newRoutine]);
    return newId;
  };

  const updateRoutine = (updatedRoutine: Routine) => {
    setRoutines(prev => prev.map(r => r.id === updatedRoutine.id ? updatedRoutine : r));
  };
  
  const deleteRoutine = (id: string) => {
    setRoutines(prev => prev.filter(r => r.id !== id));
  };

  const addExercise = (routineId: string, exerciseData: Omit<Exercise, 'id' | 'orden'>) => {
    setRoutines(prev => prev.map(r => {
      if (r.id === routineId) {
        const newExercise: Exercise = {
          ...exerciseData,
          id: `ex-${Date.now()}`,
          orden: r.exercises.length > 0 ? Math.max(...r.exercises.map(e => e.orden)) + 1 : 1,
        };
        return { ...r, exercises: [...r.exercises, newExercise] };
      }
      return r;
    }));
  };

  const updateExercise = (routineId: string, updatedExercise: Exercise) => {
    setRoutines(prev => prev.map(r => {
      if (r.id === routineId) {
        const exercises = r.exercises.map(e => e.id === updatedExercise.id ? updatedExercise : e);
        return { ...r, exercises };
      }
      return r;
    }));
  };

  const deleteExercise = (routineId: string, exerciseId: string) => {
    setRoutines(prev => prev.map(r => {
      if (r.id === routineId) {
        const exercises = r.exercises.filter(e => e.id !== exerciseId).map((ex, index) => ({...ex, orden: index + 1}));
        return { ...r, exercises };
      }
      return r;
    }));
  };

  const value = { routines, getRoutineById, addRoutine, updateRoutine, deleteRoutine, addExercise, updateExercise, deleteExercise };

  return <RoutineContext.Provider value={value}>{children}</RoutineContext.Provider>;
};

export const useRoutines = () => {
  const context = useContext(RoutineContext);
  if (context === undefined) {
    throw new Error('useRoutines must be used within a RoutineProvider');
  }
  return context;
};
