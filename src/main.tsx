import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import './index.css';
import LoginPage from './pages/LoginPage';
import PublicHomePage from './pages/PublicHomePage';
import { UaePassLoginPage, UaePassLinkChoicePage, UaePassExistingLoginPage, UpdateProfilePage } from './pages/UaePassPages';
import OtherAgentTypePage from './pages/OtherAgentTypePage';
import LandingPage from './pages/LandingPage';
import ImportPage from './pages/ImportPage';
import { RequireAuth } from './auth';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<PublicHomePage />} />
        <Route path="/login" element={<LoginPage />} />
        {/* Sign in with UAE PASS → link to an existing Dubai Trade account, or create one from UAE PASS data */}
        <Route path="/uaepass" element={<UaePassLoginPage />} />
        <Route path="/uaepass/link" element={<RequireAuth><UaePassLinkChoicePage /></RequireAuth>} />
        <Route path="/uaepass/existing" element={<RequireAuth><UaePassExistingLoginPage /></RequireAuth>} />
        <Route path="/uaepass/profile" element={<RequireAuth><UpdateProfilePage /></RequireAuth>} />
        <Route path="/customer-type" element={<Navigate to="/landing/trader" replace />} />
        <Route path="/other-agent-type" element={<RequireAuth><OtherAgentTypePage /></RequireAuth>} />
        <Route path="/landing/:agent/import" element={<RequireAuth><ImportPage /></RequireAuth>} />
        <Route path="/landing/:agent/assistant" element={<RequireAuth><LandingPage view="assistant" /></RequireAuth>} />
        <Route path="/landing/:agent" element={<RequireAuth><LandingPage /></RequireAuth>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
