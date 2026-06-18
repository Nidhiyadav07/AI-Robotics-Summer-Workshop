import Header from './components/Header';
import Hero from './components/Hero';
import WorkshopSpecs from './components/WorkshopSpecs';
import LearningOutcomes from './components/LearningOutcomes';
import FAQSection from './components/FAQSection';
import RegistrationForm from './components/RegistrationForm';
import Footer from './components/Footer';

function App() {
  return (
    <div className="min-h-screen bg-paper">
      <Header />
      <main>
        <Hero />
        <WorkshopSpecs />
        <LearningOutcomes />
        <FAQSection />
        <RegistrationForm />
      </main>
      <Footer />
    </div>
  );
}

export default App;
