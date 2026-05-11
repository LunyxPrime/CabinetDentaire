import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Route, Routes, Navigate } from "react-router-dom";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { Toaster } from "@/components/ui/toaster";
import { TooltipProvider } from "@/components/ui/tooltip";
import AppLayout from "./layouts/AppLayout";
import Dashboard from "./pages/Dashboard";
import PatientsList from "./pages/PatientsList";
import PatientNew from "./pages/PatientNew";
import PatientDetail from "./pages/PatientDetail";
import Soins from "./pages/Soins";
import OdfList from "./pages/OdfList";
import OdfDetail from "./pages/OdfDetail";
import Imagerie from "./pages/Imagerie";
import RendezVousPage from "./pages/RendezVousPage";
import Registre from "./pages/Registre";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Navigate to="/dashboard" replace />} /> {/* ← ajoute cette ligne */}
          <Route element={<AppLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/patients" element={<PatientsList />} />
            <Route path="/patients/nouveau" element={<PatientNew />} />
            <Route path="/patients/:id" element={<PatientDetail />} />
            <Route path="/soins" element={<Soins />} />
            <Route path="/odf" element={<OdfList />} />
            <Route path="/odf/:id" element={<OdfDetail />} />
            <Route path="/imagerie" element={<Imagerie />} />
            <Route path="/rendez-vous" element={<RendezVousPage />} />
            <Route path="/registre" element={<Registre />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
