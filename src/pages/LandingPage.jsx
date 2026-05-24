import { Separator } from "@/components/ui/separator";
import AboutPage from "./AboutPage";
import AboutPortfolio from "./AboutPortfolio";
import HomePage from "./HomePage";
import GalleryPage from "./GalleryPage";
import Footer from "@/components/footer";

function LandingPage() {
  return (
    <div className="min-h-screen overflow-x-hidden">
      <HomePage />
      <Separator />
      <AboutPage />
      <Separator />
      {/* <AboutPortfolio />
      <Separator /> */}
      <GalleryPage />
      <Separator />
      <Footer />
    </div>
  );
}

export default LandingPage;
