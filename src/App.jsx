import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import Dashboard from './components/Dashboard';
import DayView from './components/DayView';
import About from './components/About';

function App() {
  return (
    <BrowserRouter>
      <div style={{ minHeight: '100vh', paddingBottom: 'var(--space-xxl)' }}>
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/day/:dayId" element={<DayView />} />
          <Route path="/about" element={<About />} />
        </Routes>
      </div>
    </BrowserRouter>
  );
}

export default App;
