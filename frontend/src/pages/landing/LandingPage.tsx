import { Navbar } from './sections/Navbar';
import { Hero } from './sections/Hero';
import { Problem } from './sections/Problem';
import { Features } from './sections/Features';
import { DashboardPreview } from './sections/DashboardPreview';
import { Benefits } from './sections/Benefits';
import { CallToAction } from './sections/CallToAction';
import { Footer } from './sections/Footer';

export function LandingPage() {
  return (
    <div className="min-h-screen bg-app">
      <Navbar />
      <Hero />
      <Problem />
      <Features />
      <DashboardPreview />
      <Benefits />
      <CallToAction />
      <Footer />
    </div>
  );
}
