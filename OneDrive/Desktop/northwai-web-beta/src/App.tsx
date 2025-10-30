import { useState, useEffect } from "react";
import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import Maicompass from "./pages/Maicompass";
import MoreInfo from "./pages/MoreInfo";
import NotFound from "./pages/NotFound";
import { VideoLoadingScreen } from "./components/VideoLoadingScreen";
import { preloadVideos } from "./utils/videoPreloader";
import { VIDEO_SECTIONS } from "./constants/videos";

const queryClient = new QueryClient();

const App = () => {
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [isLoadingComplete, setIsLoadingComplete] = useState(false);
  const [showContent, setShowContent] = useState(false);

  useEffect(() => {
    const videoUrls = VIDEO_SECTIONS.map(section => section.videoSrc);
    
    preloadVideos(videoUrls, {
      onProgress: ({ percentage }) => {
        setLoadingProgress(percentage);
      },
    }).then(() => {
      setIsLoadingComplete(true);
      setTimeout(() => setShowContent(true), 600);
    });
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <VideoLoadingScreen 
          progress={loadingProgress} 
          isComplete={isLoadingComplete} 
        />
        {showContent && (
          <BrowserRouter>
            <Routes>
              <Route path="/" element={<Index />} />
              <Route path="/maicompass" element={<Maicompass />} />
              <Route path="/moreinfo" element={<MoreInfo />} />
              {/* ADD ALL CUSTOM ROUTES ABOVE THE CATCH-ALL "*" ROUTE */}
              <Route path="*" element={<NotFound />} />
            </Routes>
          </BrowserRouter>
        )}
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
