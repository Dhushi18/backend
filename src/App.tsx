import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import SignIn from "./pages/SignIn";
import SignUp from "./pages/SignUp";
import DashboardLayout from "./components/DashboardLayout";
import Overview from "./pages/dashboard/Overview";
import SmartTasks from "./pages/dashboard/SmartTasks";
import CalendarScheduling from "./pages/dashboard/CalendarScheduling";
import EmailIntelligence from "./pages/dashboard/EmailIntelligence";
import Reminders from "./pages/dashboard/Reminders";
import WorkflowAutomation from "./pages/dashboard/WorkflowAutomation";
import AIAssistant from "./pages/dashboard/AIAssistant";
import Insights from "./pages/dashboard/Insights";
import Settings from "./pages/dashboard/Settings";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/signin" replace />} />
          <Route path="/signin" element={<SignIn />} />
          <Route path="/signup" element={<SignUp />} />
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<Overview />} />
            <Route path="tasks" element={<SmartTasks />} />
            <Route path="calendar" element={<CalendarScheduling />} />
            <Route path="email" element={<EmailIntelligence />} />
            <Route path="reminders" element={<Reminders />} />
            <Route path="automation" element={<WorkflowAutomation />} />
            <Route path="assistant" element={<AIAssistant />} />
            <Route path="insights" element={<Insights />} />
            <Route path="settings" element={<Settings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
