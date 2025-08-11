import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Impact from "./components/Impact";
import Solutions from "./components/Solutions";
import Statistics from "./components/Statistics";
import RealWorldExamples from "./components/RealWorldExamples";
import Action from "./components/Action";
import Footer from "./components/Footer";
import "./index.css";

export default function App() {
  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <Hero />
        <Statistics />
        <RealWorldExamples />
        <Impact />
        <Solutions />
        <Action />
      </main>
      <Footer />
    </div>
  );
}
