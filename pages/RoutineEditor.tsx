import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useRoutines } from '../context/RoutineContext';
import { Routine, Exercise } from '../types';
import { ArrowLeftIcon, EditIcon, PlusIcon, TrashIcon } from '../components/icons';
import ExerciseEditorModal from '../components/ExerciseEditorModal';

const RoutineEditor: React.FC = () => {
    const { routineId } = useParams<{ routineId?: string }>();
    const navigate = useNavigate();
    // FIX: Destructure `routines` here to avoid using it before declaration and remove redundant hook call.
    const { routines, getRoutineById, updateRoutine, addRoutine, addExercise, updateExercise, deleteExercise } = useRoutines();

    const [routine, setRoutine] = useState<Routine | null>(null);
    const [routineName, setRoutineName] = useState('');
    const [isModalOpen, setIsModalOpen] = useState(false);
    const [editingExercise, setEditingExercise] = useState<Exercise | null>(null);

    useEffect(() => {
        if (routineId) {
            const existingRoutine = getRoutineById(routineId);
            if (existingRoutine) {
                setRoutine(existingRoutine);
                setRoutineName(existingRoutine.name);
            } else {
                navigate('/');
            }
        } else {
            setRoutineName('New Routine');
        }
    }, [routineId, getRoutineById, navigate]);
    
    // This effect reacts to context changes and updates the local routine state
    useEffect(() => {
        if(routineId) {
            setRoutine(getRoutineById(routineId) || null);
        }
    }, [getRoutineById, routineId, routines]);


    const handleSave = () => {
        if (routine) { // Editing existing routine
            updateRoutine({ ...routine, name: routineName });
        } else { // Creating new routine
            const newRoutineId = addRoutine({ name: routineName });
            navigate(`/edit/${newRoutineId}`, { replace: true });
        }
    };
    
    const handleSaveExercise = (exercise: Omit<Exercise, 'id' | 'orden'> | Exercise) => {
        let currentRoutineId = routine ? routine.id : routineId;
        
        if (!currentRoutineId) {
             currentRoutineId = addRoutine({ name: routineName });
             navigate(`/edit/${currentRoutineId}`, { replace: true });
        }

        if ('id' in exercise) {
            updateExercise(currentRoutineId, exercise as Exercise);
        } else {
            addExercise(currentRoutineId, exercise);
        }
    };
    
    const handleDeleteExercise = (exerciseId: string) => {
        if (routine && window.confirm('Are you sure you want to delete this exercise?')) {
            deleteExercise(routine.id, exerciseId);
        }
    };
    
    const openModalForNew = () => {
        setEditingExercise(null);
        setIsModalOpen(true);
    };

    const openModalForEdit = (exercise: Exercise) => {
        setEditingExercise(exercise);
        setIsModalOpen(true);
    };
    
    return (
        <div className="flex flex-col h-full p-4">
            <header className="flex items-center mb-4">
                <button onClick={() => navigate('/')} className="mr-2 p-1 text-gray-400 hover:text-white">
                    <ArrowLeftIcon className="w-6 h-6" />
                </button>
                <h1 className="text-2xl font-bold text-green-400">{routineId ? 'Edit Routine' : 'Create Routine'}</h1>
            </header>

            <main className="flex-grow overflow-y-auto pb-4">
                <div className="mb-6">
                    <label htmlFor="routineName" className="block text-sm font-medium text-gray-400 mb-1">Routine Name</label>
                    <input
                        type="text"
                        id="routineName"
                        value={routineName}
                        onChange={(e) => setRoutineName(e.target.value)}
                        onBlur={handleSave}
                        className="w-full bg-gray-700 border border-gray-600 rounded-lg p-3 text-lg focus:ring-green-500 focus:border-green-500"
                    />
                </div>

                <div className="flex justify-between items-center mb-4">
                    <h2 className="text-xl font-semibold">Exercises</h2>
                    <button onClick={openModalForNew} className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"><PlusIcon className="w-6 h-6"/></button>
                </div>
                
                <div className="space-y-3">
                    {routine?.exercises.sort((a,b) => a.orden - b.orden).map(ex => (
                        <div key={ex.id} className="bg-gray-800 rounded-lg p-3 flex items-center justify-between shadow-lg shadow-black/20">
                            <div>
                                <p className="font-semibold text-base">{ex.orden}. {ex.ejercicio}</p>
                                <p className="text-sm text-gray-400">
                                    Sets: {[ex.serie1, ex.serie2, ex.serie3].filter(s => s && s !== '0').join(' / ')}
                                </p>
                            </div>
                            <div className="flex items-center space-x-2">
                                <button onClick={() => openModalForEdit(ex)} className="p-2 text-blue-400 hover:text-blue-300 transition-colors"><EditIcon className="w-5 h-5"/></button>
                                <button onClick={() => handleDeleteExercise(ex.id)} className="p-2 text-red-500 hover:text-red-400 transition-colors"><TrashIcon className="w-5 h-5"/></button>
                            </div>
                        </div>
                    ))}
                    {!routine?.exercises?.length && (
                        <div className="text-center py-10 text-gray-500 border-2 border-dashed border-gray-700 rounded-lg">
                            <p className="text-lg">No exercises yet.</p>
                            <p>Add one to get started!</p>
                        </div>
                    )}
                </div>
            </main>

            {isModalOpen && (
                <ExerciseEditorModal
                    exercise={editingExercise}
                    onClose={() => setIsModalOpen(false)}
                    onSave={handleSaveExercise}
                />
            )}
        </div>
    );
};

export default RoutineEditor;