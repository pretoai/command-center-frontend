
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import DataSourcesPage from "./pages/DataSourcesPage";
import CollectionJobsPage from "./pages/CollectionJobsPage";
import DataValidationPage from "./pages/DataValidationPage";
import MetricConfigurationPage from "./pages/MetricConfigurationPage";
import CityManagementPage from "./pages/CityManagementPage";
import SystemSettingsPage from "./pages/SystemSettingsPage";
import DataExplorerPage from "./pages/DataExplorerPage";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/data-sources" element={<DataSourcesPage />} />
          <Route path="/collection-jobs" element={<CollectionJobsPage />} />
          <Route path="/data-validation" element={<DataValidationPage />} />
          <Route path="/metrics" element={<MetricConfigurationPage />} />
          <Route path="/cities" element={<CityManagementPage />} />
          <Route path="/data-explorer" element={<DataExplorerPage />} />
          <Route path="/settings" element={<SystemSettingsPage />} />
          {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
