import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";

// 交易管理
import OrdersPage from "./pages/transactions/OrdersPage";
import RefundsPage from "./pages/transactions/RefundsPage";
import RefundReviewPage from "./pages/transactions/RefundReviewPage";

// 收银管理
import CheckoutConfigPage from "./pages/checkout/CheckoutConfigPage";
import QrCodesPage from "./pages/checkout/QrCodesPage";
import MiniProgramsPage from "./pages/checkout/MiniProgramsPage";
import OtherChannelsPage from "./pages/checkout/OtherChannelsPage";
import PaymentMethodsPage from "./pages/checkout/PaymentMethodsPage";
import RoutingChannelsPage from "./pages/checkout/RoutingChannelsPage";

// 资金渠道管理
import ChannelListPage from "./pages/channels/ChannelListPage";
import RoutingPage from "./pages/channels/RoutingPage";
import CertificatesPage from "./pages/channels/CertificatesPage";
import ChannelLogsPage from "./pages/channels/ChannelLogsPage";

// 账务与清结算
import AccountsPage from "./pages/settlement/AccountsPage";
import AccountTransactionsPage from "./pages/settlement/AccountTransactionsPage";
import ReconciliationPage from "./pages/settlement/ReconciliationPage";
import ErrorsPage from "./pages/settlement/ErrorsPage";
import SplitPage from "./pages/settlement/SplitPage";
import SettlePage from "./pages/settlement/SettlePage";
import BalancePage from "./pages/settlement/BalancePage";
import ReportsPage from "./pages/settlement/ReportsPage";

// 支付产品与合约
import TemplatesPage from "./pages/products/TemplatesPage";
import ContractsPage from "./pages/products/ContractsPage";
import BillingPage from "./pages/products/BillingPage";

// 客户管理
import MerchantsPage from "./pages/customers/MerchantsPage";
import CardsPage from "./pages/customers/CardsPage";

// 权限管理
import RolesPage from "./pages/permissions/RolesPage";

// 风控系统
import AntiFraudPage from "./pages/risk/AntiFraudPage";
import ReviewCenterPage from "./pages/risk/ReviewCenterPage";
import AmlPage from "./pages/risk/AmlPage";
import RegulatoryReportingPage from "./pages/risk/RegulatoryReportingPage";

// 系统运营
import WorkflowPage from "./pages/operations/WorkflowPage";
import DashboardPage from "./pages/operations/DashboardPage";
import AlertsPage from "./pages/operations/AlertsPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />

          {/* 交易管理 */}
          <Route path="/transactions/orders" element={<OrdersPage />} />
          <Route path="/transactions/refunds" element={<RefundsPage />} />
          <Route path="/transactions/refund-review" element={<RefundReviewPage />} />

          {/* 收银管理 */}
          <Route path="/checkout/config" element={<CheckoutConfigPage />} />
          <Route path="/checkout/qr-codes" element={<QrCodesPage />} />
          <Route path="/checkout/mini-programs" element={<MiniProgramsPage />} />
          <Route path="/checkout/other-channels" element={<OtherChannelsPage />} />
          <Route path="/checkout/payment-methods" element={<PaymentMethodsPage />} />
          <Route path="/checkout/routing-channels" element={<RoutingChannelsPage />} />

          {/* 资金渠道管理 */}
          <Route path="/channels/list" element={<ChannelListPage />} />
          <Route path="/channels/routing" element={<RoutingPage />} />
          <Route path="/channels/certificates" element={<CertificatesPage />} />
          <Route path="/channels/logs" element={<ChannelLogsPage />} />

          {/* 账务与清结算 */}
          <Route path="/settlement/accounts" element={<AccountsPage />} />
          <Route path="/settlement/transactions" element={<AccountTransactionsPage />} />
          <Route path="/settlement/reconciliation" element={<ReconciliationPage />} />
          <Route path="/settlement/errors" element={<ErrorsPage />} />
          <Route path="/settlement/split" element={<SplitPage />} />
          <Route path="/settlement/settle" element={<SettlePage />} />
          <Route path="/settlement/balance" element={<BalancePage />} />
          <Route path="/settlement/reports" element={<ReportsPage />} />

          {/* 支付产品与合约 */}
          <Route path="/products/templates" element={<TemplatesPage />} />
          <Route path="/products/contracts" element={<ContractsPage />} />
          <Route path="/products/billing" element={<BillingPage />} />

          {/* 客户管理 */}
          <Route path="/customers/merchants" element={<MerchantsPage />} />
          <Route path="/customers/cards" element={<CardsPage />} />

          {/* 权限管理 */}
          <Route path="/permissions/roles" element={<RolesPage />} />

          {/* 风控系统 */}
          <Route path="/risk/anti-fraud" element={<AntiFraudPage />} />
          <Route path="/risk/review-center" element={<ReviewCenterPage />} />
          <Route path="/risk/aml" element={<AmlPage />} />
          <Route path="/risk/regulatory-reporting" element={<RegulatoryReportingPage />} />

          {/* 系统运营 */}
          <Route path="/operations/workflow" element={<WorkflowPage />} />
          <Route path="/operations/dashboard" element={<DashboardPage />} />
          <Route path="/operations/alerts" element={<AlertsPage />} />

          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
