import React, { useEffect } from 'react';
import { BrowserRouter, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { GlobalNav } from './components/GlobalNav';
import { AppleFooter } from './components/AppleFooter';
import { HomePage } from './pages/HomePage';
import { StorePage } from './pages/StorePage';
import { ProductFamilyPage } from './pages/ProductFamilyPage';
import { SupportPage } from './pages/SupportPage';
import { I18nProvider } from './i18n/I18nProvider';
import { BagProvider } from './store/BagContext';

const ScrollAndTitleSync: React.FC = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    const titles: Record<string, string> = {
      '/': 'Apple',
      '/store': 'Apple Store Online - Apple',
      '/mac': 'Mac - Apple',
      '/ipad': 'iPad - Apple',
      '/iphone': 'iPhone - Apple',
      '/watch': 'Apple Watch - Apple',
      '/apple-vision-pro': 'Apple Vision Pro - Apple',
      '/airpods': 'AirPods - Apple',
      '/home': 'Home - Apple',
      '/entertainment': 'Entertainment - Apple',
      '/accessories': 'Accessories - Apple',
      '/support': 'Official Apple Support',
    };
    document.title = titles[pathname] ?? 'Apple';
  }, [pathname]);
  return null;
};

export const App: React.FC = () => {
  return (
    <I18nProvider>
      <BagProvider>
        <BrowserRouter>
          <ScrollAndTitleSync />
          <div className="flex min-h-screen flex-col">
            <GlobalNav />
            <main className="flex-1">
              <Routes>
                <Route path="/" element={<HomePage />} />
                <Route path="/store" element={<StorePage />} />
                <Route path="/us/shop/goto/store" element={<Navigate to="/store" replace />} />
                <Route path="/mac" element={<ProductFamilyPage familyKey="mac" />} />
                <Route path="/ipad" element={<ProductFamilyPage familyKey="ipad" />} />
                <Route path="/iphone" element={<ProductFamilyPage familyKey="iphone" />} />
                <Route path="/watch" element={<ProductFamilyPage familyKey="watch" />} />
                <Route path="/apple-vision-pro" element={<ProductFamilyPage familyKey="vision" />} />
                <Route path="/airpods" element={<ProductFamilyPage familyKey="airpods" />} />
                <Route path="/home" element={<ProductFamilyPage familyKey="home" />} />
                <Route path="/entertainment" element={<ProductFamilyPage familyKey="entertainment" />} />
                <Route path="/accessories" element={<StorePage isAccessories />} />
                <Route path="/support" element={<SupportPage />} />
                <Route path="*" element={<Navigate to="/" replace />} />
              </Routes>
            </main>
            <AppleFooter />
          </div>
        </BrowserRouter>
      </BagProvider>
    </I18nProvider>
  );
};

export default App;
