import React, { useState, useEffect } from 'react';
import { Exercise } from '../types';
import { InfoIcon } from './icons';

interface ExerciseCardProps {
  exercise: Exercise;
  isCompleted: boolean[];
  onToggleSet: (setIndex: number) => void;
  onFetchInstructions: (exercise: Exercise) => void;
  isActive: boolean;
  direction: number;
  index: number;
  currentIndex: number;
}

const ExerciseCard: React.FC<ExerciseCardProps> = ({ exercise, isCompleted, onToggleSet, onFetchInstructions, isActive, index, currentIndex }) => {
    const [animationClass, setAnimationClass] = useState('opacity-0 transform translate-x-full');

    useEffect(() => {
        if (isActive) {
            setAnimationClass('opacity-100 transform translate-x-0');
        } else if (index < currentIndex) {
            setAnimationClass('opacity-0 transform -translate-x-full');
        } else { // index > currentIndex
            setAnimationClass('opacity-0 transform translate-x-full');
        }
    }, [isActive, currentIndex, index]);
    
  const series = [exercise.serie1, exercise.serie2, exercise.serie3];

  return (
    <div className={`absolute top-0 left-0 w-full h-full p-1 transition-all duration-500 ease-out ${animationClass}`}>
        <div className="bg-gray-800 rounded-xl flex flex-col h-full p-3 shadow-2xl shadow-black/30">
            <div className="flex-shrink-0 relative">
                <img
                src={exercise.mediaUrl || `https://placehold.co/600x400/374151/FFFFFF?text=${encodeURIComponent(exercise.ejercicio)}`}
                alt={exercise.ejercicio}
                className="rounded-lg w-full h-48 object-cover bg-gray-700"
                />
                <button onClick={() => onFetchInstructions(exercise)} className="absolute top-2 right-2 bg-black/50 backdrop-blur-sm p-2 rounded-full text-white hover:bg-black/75 transition-colors">
                    <InfoIcon className="w-6 h-6" />
                </button>
            </div>
            <h2 className="flex-shrink-0 text-xl font-bold my-3 truncate">{exercise.orden}. {exercise.ejercicio}</h2>
            
            <div className="flex-grow flex flex-col space-y-2 mb-3">
                {series.map((reps, i) => {
                if (!reps || reps === '0') return null;
                const id = `ex${exercise.id}-serie${i}`;
                return (
                    // REWRITTEN CHECKBOX LOGIC AND STRUCTURE
                    // The label now wraps everything to make the whole area clickable.
                    // The input is the FIRST child, making it a "peer" for subsequent siblings.
                    <label key={id} htmlFor={id} className="flex items-center justify-between bg-gray-700 p-3 rounded-lg cursor-pointer w-full">
                        <input
                            type="checkbox"
                            id={id}
                            className="hidden peer" // The `peer` class is essential.
                            checked={isCompleted[i] || false} // Ensure checked is always a boolean
                            onChange={() => onToggleSet(i)}
                        />
                        {/* These elements are now SIBLINGS of the input, so `peer-checked` works. */}
                        <div className="w-7 h-7 border-2 border-gray-500 rounded-md mr-4 flex-shrink-0 grid place-items-center peer-checked:bg-green-500 peer-checked:border-green-500 transition-colors">
                            <svg className="w-5 h-5 text-white fill-current opacity-0 peer-checked:opacity-100 transition-opacity" viewBox="0 0 24 24">
                                <path d="M20.285 2l-11.285 11.567-5.286-5.011-3.714 3.716 9 8.728 15-15.285z" />
                            </svg>
                        </div>
                        <span className="font-semibold text-lg peer-checked:line-through peer-checked:text-gray-500 transition-colors">Serie {i + 1}:</span>
                        <span className="ml-auto font-bold text-xl text-green-400">{reps} reps</span>
                    </label>
                );
                })}
            </div>

            <div className="flex-shrink-0 mt-auto bg-gray-700 p-3 rounded-lg flex flex-col justify-center">
                <h3 className="font-semibold text-gray-400 mb-1 text-sm">Notas:</h3>
                <p className="text-base">{exercise.nota1 || 'N/A'}</p>
                <p className="text-base">{exercise.nota2 || ''}</p>
            </div>
        </div>
    </div>
  );
};

export default ExerciseCard;