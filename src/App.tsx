import Navbar from './components/Navbar';
import LeadershipDesk from './components/LeadershipDesk';
import WallOfExcellence from './components/WallOfExcellence';
import Ecosystem from './components/Ecosystem';
import Facilities from './components/Facilities';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';
import HeroVideo from './components/HeroVideo';
import './components/HeroVideo.css';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <HeroVideo />
      <main className="flex-grow">
        <Ecosystem />
        <LeadershipDesk />
        <WallOfExcellence />
        <Facilities />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
