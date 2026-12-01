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
import KnowledgeHubPage from './pages/journey/KnowledgeHubPage';
import TradePlusPage from './pages/journey/TradePlusPage';
import CreateDdoPage from './pages/journey/CreateDdoPage';
import CustomsSuccessPage from './pages/journey/CustomsSuccessPage';
import PaymentsListPage from './pages/journey/PaymentsListPage';
import MakePaymentPage from './pages/journey/MakePaymentPage';
import TradePayPage from './pages/journey/TradePayPage';
import PaymentSuccessPage from './pages/journey/PaymentSuccessPage';
import CargoWavesOrdersPage from './pages/journey/CargoWavesOrdersPage';
import CreateOrderPage from './pages/journey/CreateOrderPage';
import OrderSuccessPage from './pages/journey/OrderSuccessPage';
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
        {/* Classic import journey (Figma SW_Journey-flow) */}
        <Route path="/landing/:agent/knowledge-hub" element={<RequireAuth><KnowledgeHubPage /></RequireAuth>} />
        <Route path="/landing/:agent/trade-plus" element={<RequireAuth><TradePlusPage /></RequireAuth>} />
        <Route path="/landing/:agent/trade-plus/request" element={<RequireAuth><CreateDdoPage /></RequireAuth>} />
        <Route path="/landing/:agent/clearance/success" element={<RequireAuth><CustomsSuccessPage /></RequireAuth>} />
        <Route path="/landing/:agent/payments" element={<RequireAuth><PaymentsListPage /></RequireAuth>} />
        <Route path="/landing/:agent/payments/make" element={<RequireAuth><MakePaymentPage /></RequireAuth>} />
        <Route path="/landing/:agent/payments/pay" element={<RequireAuth><TradePayPage /></RequireAuth>} />
        <Route path="/landing/:agent/payments/success" element={<RequireAuth><PaymentSuccessPage /></RequireAuth>} />
        <Route path="/landing/:agent/cargo-waves" element={<RequireAuth><CargoWavesOrdersPage /></RequireAuth>} />
        <Route path="/landing/:agent/cargo-waves/create" element={<RequireAuth><CreateOrderPage /></RequireAuth>} />
        <Route path="/landing/:agent/cargo-waves/success" element={<RequireAuth><OrderSuccessPage /></RequireAuth>} />
        <Route path="/landing/:agent" element={<RequireAuth><LandingPage /></RequireAuth>} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  </React.StrictMode>
);
