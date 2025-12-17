import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { ThemeProvider } from "next-themes";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Login from "./pages/Login";
import SpecialtiesIndex from "./pages/specialties/index";
import Cardiologia from "./pages/specialties/Cardiologia";
import Pediatria from "./pages/specialties/Pediatria";
import Neurologia from "./pages/specialties/Neurologia";
import Oncologia from "./pages/specialties/Oncologia";
import Gastroenterologia from "./pages/specialties/Gastroenterologia";
import Infectologia from "./pages/specialties/Infectologia";
import Endocrinologia from "./pages/specialties/Endocrinologia";

const queryClient = new QueryClient();

const App = () => (
  <ThemeProvider attribute="class" defaultTheme="light" enableSystem={false}>
    <QueryClientProvider client={queryClient}>
      <Router>
        <TooltipProvider>
          <Toaster />
          <Sonner />
          <Routes>
            <Route path="/" element={<Index />} />
            <Route path="/login" element={<Login />} />
            <Route path="/specialties" element={<SpecialtiesIndex />} />
            <Route path="/specialties/cardiologia" element={<Cardiologia />} />
            <Route path="/specialties/pediatria" element={<Pediatria />} />
            <Route path="/specialties/neurologia" element={<Neurologia />} />
            <Route path="/specialties/oncologia" element={<Oncologia />} />
            <Route path="/specialties/gastroenterologia" element={<Gastroenterologia />} />
            <Route path="/specialties/infectologia" element={<Infectologia />} />
            <Route path="/specialties/endocrinologia" element={<Endocrinologia />} />
          </Routes>
        </TooltipProvider>
      </Router>
    </QueryClientProvider>
  </ThemeProvider>
);

export default App;