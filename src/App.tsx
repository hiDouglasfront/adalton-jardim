import { Header } from "./components/Header";
import { Hero } from "./components/Hero";
import { CallToAction } from "./components/CallToAction";
import { Gallery } from "./components/Gallery";
import { Clients } from "./components/Clients";
import { Values } from "./components/Values";
import { Contact } from "./components/Contact";
import { Footer } from "./components/Footer";
import { WhatsAppButton } from "./components/WhatsAppButton";

export default function App() {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 transition-colors">
      <Header />
      <Hero />
      <CallToAction />
      <Gallery />
      <Clients />
      <Values />
      <Contact />
      <Footer />
      <WhatsAppButton />
    </div>
  );
}
