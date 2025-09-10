import React, { useState, useMemo, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoutines } from '../context/RoutineContext';
import ExerciseCard from '../components/ExerciseCard';
import useLocalStorage from '../hooks/useLocalStorage';
import { ArrowLeftIcon, ResetIcon } from '../components/icons';
import InstructionsModal from '../components/InstructionsModal';
import { getExerciseInstructions } from '../services/openai';
import { Exercise } from '../types';

const WorkoutView: React.FC = () => {
  const { routineId } = useParams<{ routineId: string }>();
  const { getRoutineById } = useRoutines();
  const navigate = useNavigate();
  const routine = getRoutineById(routineId!);

  const [currentIndex, setCurrentIndex] = useState(0);
  const [direction, setDirection] = useState(0); // 1 for next, -1 for prev

  const [instructionsModalOpen, setInstructionsModalOpen] = useState(false);
  const [instructions, setInstructions] = useState('');
  const [loadingInstructions, setLoadingInstructions] = useState(false);

  const initialCompletedSets = useMemo(() => {
    if (!routine) return [];
    return new Array(routine.exercises.length).fill(0).map(() => new Array(3).fill(false));
  }, [routine]);

  const [completedSets, setCompletedSets] = useLocalStorage<boolean[][]>(`completedSets-${routineId}`, initialCompletedSets);
  
  useEffect(() => {
    // Reset completed sets if routine structure changes
    if (routine && completedSets.length !== routine.exercises.length) {
        setCompletedSets(initialCompletedSets);
    }
  }, [routine, completedSets, setCompletedSets, initialCompletedSets]);


  if (!routine) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-4">
        <h2 className="text-2xl font-bold text-red-500">Routine not found!</h2>
        <p className="text-gray-400 mt-2">The requested routine does not exist.</p>
        <button onClick={() => navigate('/')} className="mt-6 bg-green-500 hover:bg-green-600 text-white font-bold py-2 px-6 rounded-lg">
          Go to Home
        </button>
      </div>
    );
  }

  const { exercises } = routine;

  const handleNavigate = (newDirection: number) => {
    const newIndex = currentIndex + newDirection;
    if (newIndex >= 0 && newIndex < exercises.length) {
      setDirection(newDirection);
      setCurrentIndex(newIndex);
    }
  };

  const handleSetToggle = (exerciseIndex: number, setIndex: number) => {
    // FIX: Use an immutable update pattern to ensure React re-renders.
    setCompletedSets(prevSets =>
      prevSets.map((exerciseSets, exIndex) => {
        if (exIndex === exerciseIndex) {
          // Create a new array for the specific exercise's sets
          const newExerciseSets = [...exerciseSets];
          // Toggle the value
          newExerciseSets[setIndex] = !newExerciseSets[setIndex];
          return newExerciseSets;
        }
        // Return the original array for all other exercises
        return exerciseSets;
      })
    );
  };

  const handleResetProgress = () => {
    if (window.confirm('Are you sure you want to reset your progress for this routine?')) {
      setCompletedSets(initialCompletedSets);
    }
  };

  const handleFetchInstructions = async (exercise: Exercise) => {
    setInstructionsModalOpen(true);
    setLoadingInstructions(true);
    const fetchedInstructions = await getExerciseInstructions(exercise);
    setInstructions(fetchedInstructions);
    setLoadingInstructions(false);
  };
  
  const progress = useMemo(() => {
      const totalSets = exercises.reduce((acc, ex) => {
        return acc + (ex.serie1 && ex.serie1 !== '0' ? 1 : 0) + (ex.serie2 && ex.serie2 !== '0' ? 1 : 0) + (ex.serie3 && ex.serie3 !== '0' ? 1 : 0);
      }, 0);
      const completedCount = completedSets.flat().filter(Boolean).length;
      return totalSets > 0 ? Math.round((completedCount / totalSets) * 100) : 0;
  }, [completedSets, exercises]);
  

  return (
    <div className="flex flex-col h-full p-2">
      <header className="w-full mb-4 px-2">
        <div className="flex items-center mb-2">
           <button onClick={() => navigate('/')} className="mr-2 p-1 text-gray-400 hover:text-white">
                <ArrowLeftIcon className="w-6 h-6" />
           </button>
           <h1 className="text-xl font-bold text-green-400 truncate">{routine.name}</h1>
           <button onClick={handleResetProgress} className="ml-2 p-1 text-gray-400 hover:text-white flex items-center justify-center">
                <ResetIcon className="w-5 h-5" />
           </button>
           <span className="text-sm font-medium text-gray-400 ml-auto">{progress}%</span>
        </div>
        <div className="w-full bg-gray-700 rounded-full h-2.5">
          <div className="bg-gradient-to-r from-green-400 to-emerald-500 h-2.5 rounded-full transition-all duration-500" style={{ width: `${progress}%` }}></div>
        </div>
      </header>

      <main className="flex-grow relative overflow-hidden">
        {exercises.map((ex, index) => (
          <ExerciseCard
            key={ex.id}
            exercise={ex}
            isCompleted={completedSets[index]}
            onToggleSet={(setIndex) => handleSetToggle(index, setIndex)}
            onFetchInstructions={handleFetchInstructions}
            isActive={index === currentIndex}
            direction={direction}
            index={index}
            currentIndex={currentIndex}
          />
        ))}
      </main>

      <footer className="w-full pt-4">
        <div className="flex justify-between items-center">
          <button onClick={() => handleNavigate(-1)} disabled={currentIndex === 0} className="bg-gray-700 hover:bg-gray-600 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-md disabled:active:scale-100">
            Anterior
          </button>
          <span className="font-medium">{currentIndex + 1} / {exercises.length}</span>
          <button onClick={() => handleNavigate(1)} disabled={currentIndex === exercises.length - 1} className="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-md disabled:active:scale-100">
            Siguiente
          </button>
        </div>
      </footer>

      {instructionsModalOpen && (
        <InstructionsModal
          instructions={instructions}
          onClose={() => setInstructionsModalOpen(false)}
          loading={loadingInstructions}
        />
      )}
    </div>
  );
};

export default WorkoutView;
