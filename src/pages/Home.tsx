import Hero from '../components/Hero';
import TrustBar from '../components/TrustBar';
import Services from '../components/Services';
import Gallery from '../components/Gallery';
import Contact from '../components/Contact';

const Home = () => {
  return (
    <div className="bg-background">
      <Hero />
      <TrustBar />
      <Services />
      <Gallery />
      <Contact />
    </div>
  );
};

export default Home;
