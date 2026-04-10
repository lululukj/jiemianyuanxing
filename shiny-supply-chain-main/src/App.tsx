import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Outlet, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import { AppLayout } from "@/components/AppLayout";
import Index from "./pages/Index.tsx";
import Financing from "./pages/Financing.tsx";
import Receivables from "./pages/Receivables.tsx";
import Orders from "./pages/Orders.tsx";
import Credit from "./pages/Credit.tsx";
import Funds from "./pages/Funds.tsx";
import Transactions from "./pages/Transactions.tsx";
import Reports from "./pages/Reports.tsx";
import Enterprise from "./pages/Enterprise.tsx";
import EnterpriseApply from "./pages/EnterpriseApply.tsx";
import Users from "./pages/Users.tsx";
import Settings from "./pages/Settings.tsx";
import NotFound from "./pages/NotFound.tsx";

const queryClient = new QueryClient();

function MainLayout() {
  return (
    <AppLayout>
      <Outlet />
    </AppLayout>
  );
}

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/apply/enterprise" element={<EnterpriseApply />} />
          <Route element={<MainLayout />}>
            <Route path="/" element={<Index />} />
            <Route path="/financing" element={<Financing />} />
            <Route path="/receivables" element={<Receivables />} />
            <Route path="/orders" element={<Orders />} />
            <Route path="/credit" element={<Credit />} />
            <Route path="/funds" element={<Funds />} />
            <Route path="/transactions" element={<Transactions />} />
            <Route path="/reports" element={<Reports />} />
            <Route path="/enterprise" element={<Enterprise />} />
            <Route path="/users" element={<Users />} />
            <Route path="/settings" element={<Settings />} />
            <Route path="*" element={<NotFound />} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
