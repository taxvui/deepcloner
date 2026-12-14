import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { AppShell } from './components/layout/AppShell';
import { HomePage } from './pages/Home/HomePage';
import { ProjectsPage } from './pages/Projects/ProjectsPage';
import { TemplatesPage } from './pages/Templates/TemplatesPage';
import { AvatarsPage } from './pages/Avatars/AvatarsPage';
import { VoicesPage } from './pages/Voices/VoicesPage';
import { BrandHubPage } from './pages/BrandHub/BrandHubPage';
import { UploadsPage } from './pages/Uploads/UploadsPage';
import { AppLibraryPage, IntegrationsPage, PublishingPage } from './pages/Integrations/IntegrationsPage';
import { AIStudioPage } from './pages/AIStudio/AIStudioPage';

const RouteTitleSync: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    if (pathname.startsWith('/projects')) document.title = 'HeyGen - Projects';
    else if (pathname.startsWith('/avatar/voices') || pathname.startsWith('/voices')) document.title = 'HeyGen - Voices';
    else if (pathname.startsWith('/avatar')) document.title = 'HeyGen - Avatar';
    else if (pathname.startsWith('/brand')) document.title = 'HeyGen - Brand';
    else if (pathname.startsWith('/publish')) document.title = 'HeyGen - Publishing';
    else if (pathname.startsWith('/apps') || pathname.startsWith('/integrations')) document.title = 'HeyGen - Apps';
    else if (pathname.startsWith('/create-v4') || pathname.startsWith('/studio'))
      document.title = 'HeyGen - AI Spokesperson Video Creator';
    else document.title = 'HeyGen - Home';
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <BrowserRouter>
      <RouteTitleSync />
      <Routes>
        {/* Full-screen AI Studio Video Editor Routes */}
        <Route path="/create-v4/draft" element={<AIStudioPage />} />
        <Route path="/studio" element={<AIStudioPage />} />

        {/* AppShell Routes */}
        <Route path="/" element={<Navigate to="/home" replace />} />
        <Route
          path="/home"
          element={
            <AppShell>
              <HomePage />
            </AppShell>
          }
        />
        <Route
          path="/projects"
          element={
            <AppShell>
              <ProjectsPage />
            </AppShell>
          }
        />
        <Route
          path="/projects/assets"
          element={
            <AppShell>
              <UploadsPage />
            </AppShell>
          }
        />
        <Route path="/uploads" element={<Navigate to="/projects/assets" replace />} />

        <Route
          path="/avatar/templates"
          element={
            <AppShell>
              <TemplatesPage />
            </AppShell>
          }
        />
        <Route path="/templates" element={<Navigate to="/avatar/templates" replace />} />
        <Route path="/avatar" element={<Navigate to="/avatar/my-avatars" replace />} />

        <Route
          path="/avatar/my-avatars"
          element={
            <AppShell>
              <AvatarsPage />
            </AppShell>
          }
        />
        <Route
          path="/avatar/my-avatars/:avatarId"
          element={
            <AppShell>
              <AvatarsPage />
            </AppShell>
          }
        />
        <Route path="/avatars" element={<Navigate to="/avatar/my-avatars" replace />} />

        <Route
          path="/avatar/voices"
          element={
            <AppShell>
              <VoicesPage />
            </AppShell>
          }
        />
        <Route path="/voices" element={<Navigate to="/avatar/voices" replace />} />

        <Route
          path="/brand"
          element={
            <AppShell>
              <BrandHubPage />
            </AppShell>
          }
        />
        <Route
          path="/publish"
          element={
            <AppShell>
              <PublishingPage />
            </AppShell>
          }
        />
        <Route
          path="/apps"
          element={
            <AppShell>
              <AppLibraryPage />
            </AppShell>
          }
        />
        <Route
          path="/apps/integrations"
          element={
            <AppShell>
              <IntegrationsPage />
            </AppShell>
          }
        />
        <Route path="/integrations" element={<Navigate to="/apps/integrations" replace />} />

        <Route path="*" element={<Navigate to="/home" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
