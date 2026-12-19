import { useEffect } from 'react';
import { BrowserRouter, Route, Routes, useLocation } from 'react-router-dom';
import { ThemeProvider } from './components/theme-provider';
import { AssistantPage } from './pages/assistant-page';
import { BenefitsPage } from './pages/benefits-page';
import { HomePage } from './pages/home-page';
import { LoginPage } from './pages/login-page';
import { MorePage } from './pages/more-page';
import { PaymentsPage } from './pages/payments-page';
import { ProductsPage } from './pages/products-page';
import { SignupPage } from './pages/signup-page';
import { TariffPage } from './pages/tariff-page';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

export default function App() {
  return (
    <ThemeProvider>
      <BrowserRouter>
        <ScrollToTop />
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/products" element={<ProductsPage />} />
          <Route path="/tariff" element={<TariffPage />} />
          <Route path="/assistant" element={<AssistantPage />} />
          <Route path="/payments" element={<PaymentsPage />} />
          <Route path="/benefits" element={<BenefitsPage />} />
          <Route path="/more" element={<MorePage />} />
          <Route path="/login" element={<LoginPage />} />
          <Route path="/signup" element={<SignupPage />} />
          <Route path="*" element={<HomePage />} />
        </Routes>
      </BrowserRouter>
    </ThemeProvider>
  );
}
