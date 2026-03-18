import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';

// Layouts
import Layout from './components/Layout';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import DashboardPage from './pages/DashboardPage';
import UploadNotesPage from './pages/UploadNotesPage';
import AISummaryPage from './pages/AISummaryPage';
import QuizGeneratorPage from './pages/QuizGeneratorPage';
import ProgressTrackerPage from './pages/ProgressTrackerPage';

function App() {
  return (
    <Router>
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/register" element={<RegisterPage />} />

        {/* Protected Dashboard Routes */}
        <Route path="/dashboard" element={<Layout />}>
          <Route index element={<DashboardPage />} />
          <Route path="upload" element={<UploadNotesPage />} />
          <Route path="summary" element={<AISummaryPage />} />
          <Route path="quiz" element={<QuizGeneratorPage />} />
          <Route path="progress" element={<ProgressTrackerPage />} />
        </Route>
      </Routes>
    </Router>
  );
}

export default App;
