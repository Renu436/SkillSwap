import Navbar from './components/Navbar';
import Hero from './components/Hero';
import HowItWorks from './components/HowItWorks';
import ExploreSkills from './components/ExploreSkills';
import ExchangeForm from './components/ExchangeForm';
import Community from './components/Community';
import Footer from './components/Footer';
import './App.css';

export default function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <HowItWorks />
        <ExploreSkills />
        <ExchangeForm />
        <Community />
      </main>
      <Footer />
    </>
  );
}
