import "./App.css";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import { Suspense, lazy, useEffect, useState } from "react";

import Page from "./Page";
import BlogDetailPage from "./BlogDetailPage";
import ChatUI from "./LLMChatPage";

import GlowHeader from "./components/GlowHeader";
import Footer from "./components/FooterComponent";

const ThreeDComponent = lazy(() => import("./components/ThreeDComponent"));

const LoadingSpinner = () => (
  <div className="fixed inset-0 flex items-center justify-center z-50">
    <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white"></div>
  </div>
);

function AppContent() {
  const [rightPanel, setRightPanel] = useState<"about" | null>(null);
  const [isClosing, setIsClosing] = useState(false);

  const location = useLocation();
  const [vantaKey, setVantaKey] = useState(0);

  useEffect(() => {
    setVantaKey(prev => prev + 1);
  }, [location.pathname]);

  return (
    <div className="relative min-h-screen w-full overflow-hidden flex flex-col">
      
      <Suspense fallback={<LoadingSpinner />}>
        <ThreeDComponent vantaKey={vantaKey} />
      </Suspense>

      <GlowHeader
        onClick={() => {
          setRightPanel("about");
          setIsClosing(false);
        }}
      />

      <Routes>
        <Route
          path="/"
          element={
            <Page
              rightPanel={rightPanel}
              setRightPanel={setRightPanel}
              isClosing={isClosing}
              setIsClosing={setIsClosing}
            />
          }
        />
        <Route path="/gelişme/:id" element={<BlogDetailPage />} />
        <Route path="/tarat" element={<ChatUI />} />
      </Routes>

      <Footer />
    </div>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}
