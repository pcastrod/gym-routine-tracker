
import React from 'react';
import { HashRouter, Routes, Route, Navigate } from 'react-router-dom';
import { RoutineProvider } from './context/RoutineContext';
import RoutineList from './pages/RoutineList';
import WorkoutView from './pages/WorkoutView';
import RoutineEditor from './pages/RoutineEditor';

const App: React.FC = () => {
  return (
    <RoutineProvider>
      <div id="app-container" className="max-w-lg mx-auto w-full h-screen flex flex-col text-white pt-[env(safe-area-inset-top)] pb-[env(safe-area-inset-bottom)]">
        <HashRouter>
          <Routes>
            <Route path="/" element={<RoutineList />} />
            <Route path="/workout/:routineId" element={<WorkoutView />} />
            <Route path="/edit/:routineId" element={<RoutineEditor />} />
            <Route path="/new-routine" element={<RoutineEditor />} />
            <Route path="*" element={<Navigate to="/" />} />
          </Routes>
        </HashRouter>
      </div>
    </RoutineProvider>
  );
};

export default App;