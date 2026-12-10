import { BrowserRouter, Route, Routes } from 'react-router-dom';
import { MainLayout } from './layouts/MainLayout';
import { HomePage } from './pages/HomePage';
import { AboutPage } from './pages/AboutPage';
import { HistoryPage } from './pages/HistoryPage';
import { LeadershipPage } from './pages/LeadershipPage';
import { AlumniPage } from './pages/AlumniPage';
import { CadetsPage } from './pages/CadetsPage';
import { TrainingPage } from './pages/TrainingPage';
import { CampsPage } from './pages/CampsPage';
import { ActivitiesPage } from './pages/ActivitiesPage';
import { AchievementsPage } from './pages/AchievementsPage';
import { GalleryPage } from './pages/GalleryPage';
import { ReportsPage } from './pages/ReportsPage';
import { ContactPage } from './pages/ContactPage';
import { NotFoundPage } from './pages/NotFoundPage';

export function App() {
  return (
    <BrowserRouter>
      <MainLayout>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/history" element={<HistoryPage />} />
          <Route path="/leadership" element={<LeadershipPage />} />
          <Route path="/alumni" element={<AlumniPage />} />
          <Route path="/cadets" element={<CadetsPage />} />
          <Route path="/training" element={<TrainingPage />} />
          <Route path="/camps" element={<CampsPage />} />
          <Route path="/activities" element={<ActivitiesPage />} />
          <Route path="/achievements" element={<AchievementsPage />} />
          <Route path="/gallery" element={<GalleryPage />} />
          <Route path="/reports" element={<ReportsPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="*" element={<NotFoundPage />} />
        </Routes>
      </MainLayout>
    </BrowserRouter>
  );
}

export default App;
