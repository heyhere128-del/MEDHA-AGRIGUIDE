import { Routes, Route } from 'react-router-dom';
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import DashboardPage from './pages/DashboardPage';
import CropSelectionPage from './pages/CropSelectionPage';
import AssistantPage from './pages/AssistantPage';
import JournalPage from './pages/JournalPage';

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<LandingPage />} />
      <Route path="/login" element={<LoginPage />} />
      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>
          <Route path="/dashboard" element={<DashboardPage />} />
          <Route path="/crops" element={<CropSelectionPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/journal" element={<JournalPage />} />
        </Route>
      </Route>
    </Routes>
  );
}
