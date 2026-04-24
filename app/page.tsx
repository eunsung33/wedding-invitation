import HeroSection from "./components/HeroSection";
import GreetingSection from "./components/GreetingSection";
import CountdownTimer from "./components/CountdownTimer";
import GallerySection from "./components/GallerySection";
import MapSection from "./components/MapSection";
import AccountSection from "./components/AccountSection";

export default function Home() {
  return (
    <main
      className="max-w-sm mx-auto min-h-screen"
      style={{ backgroundColor: "white", boxShadow: "0 0 40px rgba(0,0,0,0.06)" }}
    >
      <HeroSection />
      <GreetingSection />
      <CountdownTimer />
      <GallerySection />
      <MapSection />
      <AccountSection />
    </main>
  );
}
