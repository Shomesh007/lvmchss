import Navbar from './components/Navbar';
import LeadershipDesk from './components/LeadershipDesk';
import WallOfExcellence from './components/WallOfExcellence';
import Ecosystem from './components/Ecosystem';
import Facilities from './components/Facilities';
import Testimonials from './components/Testimonials';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen flex flex-col">
      <Navbar />
      <main className="flex-grow">
        <LeadershipDesk />
        <WallOfExcellence />
        <Ecosystem />
        <Facilities />
        <Testimonials />
      </main>
      <Footer />
    </div>
  );
}
