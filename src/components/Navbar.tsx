import { Search } from 'lucide-react';

export default function Navbar() {
  return (
    <header className="relative z-50 flex items-center justify-between px-6 py-6 lg:px-20 border-b border-primary/10 bg-background-light/80 backdrop-blur-md sticky top-0">
      <div className="flex items-center gap-10">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-primary flex items-center justify-center rounded-lg">
            <span className="text-background-light font-bold text-xl">V</span>
          </div>
          <h2 className="text-xl font-bold tracking-tight text-dark-brown">VANGUARD</h2>
        </div>
        <nav className="hidden md:flex items-center gap-8">
          <a href="#" className="text-sm font-semibold uppercase tracking-widest hover:text-primary transition-colors">Admissions</a>
          <a href="#" className="text-sm font-semibold uppercase tracking-widest hover:text-primary transition-colors">Academics</a>
          <a href="#" className="text-sm font-semibold uppercase tracking-widest hover:text-primary transition-colors">Innovation</a>
        </nav>
      </div>
      <div className="flex items-center gap-6">
        <button className="hidden lg:flex items-center gap-2 px-4 py-2 bg-primary/10 rounded-lg hover:bg-primary/20 transition-all">
          <Search className="text-primary w-5 h-5" />
          <span className="text-sm font-medium text-primary">Explorer</span>
        </button>
        <button className="px-6 py-2.5 bg-primary text-background-light rounded-lg font-bold text-sm tracking-wide shadow-lg shadow-primary/20 hover:scale-105 transition-transform">
          ENROLL NOW
        </button>
      </div>
    </header>
  );
}
