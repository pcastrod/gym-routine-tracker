
import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRoutines } from '../context/RoutineContext';
import { EditIcon, PlusIcon, TrashIcon } from '../components/icons';

const RoutineList: React.FC = () => {
  const { routines, deleteRoutine } = useRoutines();
  const navigate = useNavigate();

  const handleStartWorkout = (id: string) => {
    navigate(`/workout/${id}`);
  };
  
  const handleEditRoutine = (id: string) => {
    navigate(`/edit/${id}`);
  };

  const handleCreateRoutine = () => {
    navigate('/new-routine');
  };

  const handleDelete = (id: string, name: string) => {
    if (window.confirm(`Are you sure you want to delete the routine "${name}"?`)) {
      deleteRoutine(id);
    }
  }

  return (
    <div className="p-4 flex flex-col h-full">
      <header className="mb-6">
        <h1 className="text-3xl font-bold text-green-400">Gym Routines</h1>
        <p className="text-gray-400">Select a routine to start or create a new one.</p>
      </header>
      
      <main className="flex-grow overflow-y-auto space-y-4 pb-4">
        {routines.map(routine => (
          <div key={routine.id} className="bg-gray-800 rounded-lg p-4 flex flex-col space-y-4 shadow-lg shadow-black/20">
            <div>
                <h2 className="text-xl font-semibold">{routine.name}</h2>
                <p className="text-sm text-gray-500">{routine.exercises.length} exercises</p>
            </div>
            <div className="flex justify-between items-center space-x-2">
                <div className="flex items-center space-x-2">
                    <button onClick={() => handleEditRoutine(routine.id)} className="p-2 bg-gray-700 hover:bg-gray-600 rounded-lg transition-colors"><EditIcon className="w-5 h-5"/></button>
                    <button onClick={() => handleDelete(routine.id, routine.name)} className="p-2 bg-red-800/50 hover:bg-red-800/80 rounded-lg transition-colors"><TrashIcon className="w-5 h-5"/></button>
                </div>
                <button onClick={() => handleStartWorkout(routine.id)} className="bg-gradient-to-br from-green-500 to-green-600 hover:from-green-600 hover:to-green-700 text-white font-bold py-2 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95">
                    Start
                </button>
            </div>
          </div>
        ))}
         {routines.length === 0 && (
          <div className="text-center py-10">
            <p className="text-gray-500">No routines found. Create one to get started!</p>
          </div>
        )}
      </main>

      <footer className="pt-4 border-t border-t-gray-800">
        <button onClick={handleCreateRoutine} className="w-full flex items-center justify-center bg-gradient-to-br from-blue-500 to-blue-600 hover:from-blue-600 hover:to-blue-700 text-white font-bold py-3 px-6 rounded-lg transition-all duration-200 shadow-md hover:shadow-lg active:scale-95">
            <PlusIcon className="w-6 h-6 mr-2" />
            Create New Routine
        </button>
      </footer>
    </div>
  );
};

export default RoutineList;