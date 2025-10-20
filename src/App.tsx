import { Hero } from "./components/Hero";
import { About } from "./components/About";
import { Membership } from "./components/Membership";
import { Roadmap } from "./components/Roadmap";
import { JoinSection } from "./components/JoinSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="w-full min-h-screen" style={{ scrollBehavior: 'smooth' }}>
      <Hero />
      <About />
      <Membership />
      <Roadmap />
      <JoinSection />
      <Footer />
    </div>
  );
}
