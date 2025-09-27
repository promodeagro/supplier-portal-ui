import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { ThemeProvider } from '@/components/theme-provider';
import { Toaster } from '@/components/ui/toaster';
import { MainLayout } from '@/components/MainLayout';
import { Dashboard } from '@/components/Dashboard';
import { SupplierManagement } from '@/components/supplier/SupplierManagement';
import { PurchaseOrderManagement } from '@/components/supplier/PurchaseOrderManagement';
import { BillingManagement } from '@/components/supplier/BillingManagement';

function App() {
  return (
    <ThemeProvider defaultTheme="light" storageKey="supplier-portal-theme">
      <Router>
        <MainLayout>
          <Routes>
            <Route path="/" element={<Dashboard />} />
            <Route path="/suppliers" element={<SupplierManagement />} />
            <Route path="/purchase-orders" element={<PurchaseOrderManagement />} />
            <Route path="/billing" element={<BillingManagement />} />
          </Routes>
        </MainLayout>
        <Toaster />
      </Router>
    </ThemeProvider>
  );
}

export default App;
