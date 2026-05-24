import { Route, Routes } from "react-router-dom";
import { ThemeProvider } from "./components/theme-provider";
import AboutPage from "./pages/AboutPage";
import LandingPage from "./pages/LandingPage";
import GalleryPage from "./pages/GalleryPage";
import CategoryPage from "./pages/CategoryPage";
import { ModeToggle } from "./components/mode-toggle";

function App() {
  return (
    <ThemeProvider defaultTheme="dark" storageKey="theme">
      {/* Theme Toggle */}
      <div className="fixed right-4 top-4 z-50 md:right-8 md:top-8">
        <ModeToggle />
      </div>
      
      <Routes>
        <Route path="/" element={<LandingPage />} />
        <Route path="/about" element={<AboutPage />} />
        <Route path="/gallery" element={<GalleryPage />} />

        {/* Dynamic Category Route */}
        <Route path="/gallery/:slug" element={<CategoryPage />} />
      </Routes>
    </ThemeProvider>
  );
}

export default App;
