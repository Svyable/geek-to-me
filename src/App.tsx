import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { HashRouter, Routes, Route } from "react-router-dom";
import { I18nProvider } from "@/i18n/I18nContext";
import { ClipboardTrayProvider } from "@/components/ClipboardTray";
import Index from "./pages/Index";
import LabPage from "./pages/LabPage";
import MathAtlasPage from "./pages/MathAtlasPage";
import UniversePage from "./pages/UniversePage";
import FormalLibraryPage from "./pages/FormalLibraryPage";
import InvestigationsPage from "./pages/InvestigationsPage";
import FrontierPage from "./pages/FrontierPage";
import MathHistoryPage from "./pages/MathHistoryPage";
import MathLibraryPage from "./pages/MathLibraryPage";
import AlphabetPage from "./pages/AlphabetPage";
import LetterPage from "./pages/LetterPage";
import SymbolsPage from "./pages/SymbolsPage";
import SymbolPage from "./pages/SymbolPage";
import LatinPage from "./pages/LatinPage";
import LatinDetailPage from "./pages/LatinDetailPage";
import NotFound from "./pages/NotFound";
import QuizPage from "./pages/QuizPage";
import TimelinePage from "./pages/TimelinePage";
import KeyboardPage from "./pages/KeyboardPage";
import MirrorBadge from "@/components/MirrorBadge";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <I18nProvider>
      <TooltipProvider>
        <ClipboardTrayProvider>
          <Toaster />
          <Sonner />
          <HashRouter>
            <MirrorBadge />
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/alphabet" element={<AlphabetPage />} />
              <Route path="/letter/:slug" element={<LetterPage />} />
              <Route path="/symbols" element={<SymbolsPage />} />
              <Route path="/symbol/:slug" element={<SymbolPage />} />
              <Route path="/latin" element={<LatinPage />} />
              <Route path="/latin/:slug" element={<LatinDetailPage />} />
              <Route path="/lab" element={<LabPage />} />
              <Route path="/library" element={<MathLibraryPage />} />
              <Route path="/universe" element={<UniversePage />} />
              <Route path="/formal-library" element={<FormalLibraryPage />} />
              <Route path="/investigations" element={<InvestigationsPage />} />
              <Route path="/frontier" element={<FrontierPage />} />
              <Route path="/atlas" element={<MathAtlasPage />} />
              <Route path="/math-history" element={<MathHistoryPage />} />
              <Route path="/atlas/:id" element={<MathAtlasPage />} />
              <Route path="/quiz" element={<QuizPage />} />
              <Route path="/timeline" element={<TimelinePage />} />
              <Route path="/keyboard" element={<KeyboardPage />} />
              <Route path="*" element={<NotFound />} />
            </Routes>
          </HashRouter>
        </ClipboardTrayProvider>
      </TooltipProvider>
    </I18nProvider>
  </QueryClientProvider>
);

export default App;
