import Hero from '../components/Hero';
import About from '../components/About';
import WorkSection from '../components/WorkSection';
import Contact from '../components/Contact';
import Footer from '../components/Footer';
import Cursor from '../components/Cursor';
import PageTransition from '../components/PageTransition';

export default function Page() {
  return (
    <>
      <Cursor />
      <PageTransition />
      <Hero />
      <About />
      <WorkSection />
      <Contact />
      <Footer />
    </>
  );
}
