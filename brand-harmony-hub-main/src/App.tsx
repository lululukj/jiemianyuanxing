import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Layout from "@/components/Layout";
import NotFound from "./pages/NotFound.tsx";

import Applications from "@/pages/admission/Applications";
import InviteOnboarding from "@/pages/admission/InviteOnboarding";
import Grading from "@/pages/admission/Grading";
import Blacklist from "@/pages/admission/Blacklist";
import BrandInfo from "@/pages/archive/BrandInfo";
import Assets from "@/pages/archive/Assets";
import Changelog from "@/pages/archive/Changelog";
import MaterialReview from "@/pages/consistency/MaterialReview";
import Protection from "@/pages/consistency/Protection";
import Rules from "@/pages/consistency/Rules";
import Dashboard from "@/pages/data/Dashboard";
import Marketing from "@/pages/data/Marketing";
import Inventory from "@/pages/data/Inventory";
import Scorecard from "@/pages/performance/Scorecard";
import Alerts from "@/pages/performance/Alerts";
import Contracts from "@/pages/performance/Contracts";
import Contacts from "@/pages/collaboration/Contacts";
import Tasks from "@/pages/collaboration/Tasks";
import Billing from "@/pages/collaboration/Billing";
import Monitoring from "@/pages/protection/Monitoring";
import Channel from "@/pages/protection/Channel";
import Sentiment from "@/pages/protection/Sentiment";
import CrossBrand from "@/pages/CrossBrand";
import UsersPermissions from "@/pages/settings/UsersPermissions";
import SystemConfig from "@/pages/settings/SystemConfig";
import AuthorizationApplications from "@/pages/authorization/AuthorizationApplications";
import AuthorizationRules from "@/pages/authorization/AuthorizationRules";
import AuthorizedProducts from "@/pages/authorization/AuthorizedProducts";
import AuthorizationMonitoring from "@/pages/authorization/AuthorizationMonitoring";
import AuthorizationQuery from "@/pages/authorization/AuthorizationQuery";
import AuthorizationAgreements from "@/pages/authorization/AuthorizationAgreements";
import ContractManagement from "@/pages/contracts/ContractManagement";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Layout />}>
            <Route index element={<Navigate to="/admission/applications" replace />} />
            <Route path="admission/applications" element={<Applications />} />
            <Route path="admission/invite" element={<InviteOnboarding />} />
            <Route path="admission/grading" element={<Grading />} />
            <Route path="admission/blacklist" element={<Blacklist />} />
            <Route path="archive/info" element={<BrandInfo />} />
            <Route path="archive/assets" element={<Assets />} />
            <Route path="archive/changelog" element={<Changelog />} />
            <Route path="consistency/material-review" element={<MaterialReview />} />
            <Route path="consistency/protection" element={<Protection />} />
            <Route path="consistency/rules" element={<Rules />} />
            <Route path="authorization" element={<Navigate to="/authorization/applications" replace />} />
            <Route path="authorization/applications" element={<AuthorizationApplications />} />
            <Route path="authorization/agreements" element={<AuthorizationAgreements />} />
            <Route path="authorization/rules" element={<AuthorizationRules />} />
            <Route path="authorization/products" element={<AuthorizedProducts />} />
            <Route path="authorization/monitoring" element={<AuthorizationMonitoring />} />
            <Route path="authorization/query" element={<AuthorizationQuery />} />
            <Route path="contracts/management" element={<ContractManagement />} />
            <Route path="data/dashboard" element={<Dashboard />} />
            <Route path="data/marketing" element={<Marketing />} />
            <Route path="data/inventory" element={<Inventory />} />
            <Route path="performance/scorecard" element={<Scorecard />} />
            <Route path="performance/alerts" element={<Alerts />} />
            <Route path="performance/contracts" element={<Contracts />} />
            <Route path="collaboration/contacts" element={<Contacts />} />
            <Route path="collaboration/tasks" element={<Tasks />} />
            <Route path="collaboration/billing" element={<Billing />} />
            <Route path="protection/monitoring" element={<Monitoring />} />
            <Route path="protection/channel" element={<Channel />} />
            <Route path="protection/sentiment" element={<Sentiment />} />
            <Route path="cross-brand" element={<CrossBrand />} />
            <Route path="settings/users" element={<UsersPermissions />} />
            <Route path="settings/config" element={<SystemConfig />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
