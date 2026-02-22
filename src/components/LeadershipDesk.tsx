import { Quote, Rocket, Users } from 'lucide-react';

export default function LeadershipDesk() {
  return (
    <section className="relative z-10 max-w-7xl mx-auto px-6 py-12 lg:py-20 overflow-hidden">
      {/* Organic Background Elements */}
      <div className="fixed inset-0 pointer-events-none overflow-hidden -z-10">
        <div className="organic-blob absolute -top-20 -left-20 w-[500px] h-[500px] bg-primary rounded-full"></div>
        <div className="organic-blob absolute top-1/2 -right-20 w-[600px] h-[600px] bg-primary/40 rounded-full"></div>
        <div className="organic-blob absolute -bottom-40 left-1/3 w-[700px] h-[700px] bg-primary/20 rounded-full"></div>
      </div>

      {/* Hero Title Section */}
      <div className="mb-24 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <span className="text-primary font-bold tracking-[0.4em] uppercase text-xs mb-4 block">Executive Command Center</span>
          <h2 className="text-5xl md:text-7xl font-bold leading-[0.9] tracking-tighter">
            Architects of <br />
            <span className="text-primary italic">Tomorrow.</span>
          </h2>
        </div>
        <div className="glass-card p-6 rounded-2xl max-w-sm border-l-4 border-l-primary">
          <p className="text-sm leading-relaxed opacity-80">
            At LVM CHSS, leadership is not a position, but a perspective. We navigate the intersection of tradition and digital transformation.
          </p>
        </div>
      </div>

      {/* Asymmetrical Grid System */}
      <div className="relative space-y-32 lg:space-y-0">
        {/* Section 1: The President */}
        <div className="relative lg:grid lg:grid-cols-12 gap-8 items-center">
          <div className="lg:col-span-5 relative z-20">
            <div className="relative group">
              <div className="absolute -inset-4 bg-primary/5 rounded-[2rem] blur-xl group-hover:bg-primary/10 transition-colors"></div>
              <div className="relative rounded-[2rem] overflow-hidden border border-white/50 aspect-[4/5] shadow-2xl">
                <img
                  src="/school_president_portrait_1771774332046.png"
                  alt="President"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute bottom-0 left-0 right-0 p-8 bg-gradient-to-t from-background-dark/80 to-transparent">
                  <h3 className="text-white text-3xl font-bold">Mr. Ranson Thomas Arokiaraj</h3>
                  <p className="text-primary font-medium tracking-widest uppercase text-xs mt-1">President & Visionary Founder</p>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-7 mt-12 lg:mt-0 lg:pl-12">
            <div className="relative">
              <Quote className="w-16 h-16 text-primary/20 absolute -top-8 -left-8 select-none" />
              <blockquote className="text-2xl md:text-4xl font-light leading-snug tracking-tight mb-8">
                "Education, the <span className="font-bold border-b-2 border-primary/30">backbone</span> of societal advancement and familial prosperity, ignites progress's flames, nurturing global goodness from its roots."
              </blockquote>
            </div>
            <div className="space-y-6 glass-card p-8 rounded-3xl">
              <div className="flex items-center gap-4 mb-4">
                <div className="h-px flex-1 bg-primary/20"></div>
                <span className="text-[10px] font-bold uppercase tracking-widest opacity-50 text-primary">Founder's Note</span>
              </div>
              <p className="text-lg leading-relaxed opacity-80">
                For over two decades, the journey of LVM CHSS has been defined by a relentless pursuit of imparting knowledge that transcends textbooks. Our mission is to build a foundation where every student becomes a beacon of progress.
              </p>
              <div className="flex gap-4 pt-4">
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-primary">20+</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">Years Excellence</span>
                </div>
                <div className="w-px h-10 bg-primary/20"></div>
                <div className="flex flex-col">
                  <span className="text-2xl font-bold text-primary">Global</span>
                  <span className="text-[10px] uppercase font-bold tracking-widest opacity-60">Perspective</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Central Legacy Node */}
        <div className="hidden lg:flex justify-center my-12">
          <div className="w-px h-32 bg-gradient-to-b from-primary/50 to-transparent relative">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 glass-card p-4 rounded-full border border-primary/30 rotate-45">
              <div className="-rotate-45 text-primary">
                <div className="w-6 h-6 border-2 border-primary rounded-full flex items-center justify-center">
                  <div className="w-2 h-2 bg-primary rounded-full"></div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Section 2: The Principal */}
        <div className="relative lg:grid lg:grid-cols-12 gap-8 items-center pt-24 lg:pt-0">
          <div className="lg:col-span-7 order-2 lg:order-1 lg:pr-12">
            <div className="mb-8">
              <h3 className="text-4xl font-bold mb-2">Dr. Joy Josephine</h3>
              <p className="text-primary font-medium tracking-widest uppercase text-xs">Principal & Academic Lead</p>
            </div>
            <div className="space-y-8">
              <div className="glass-card p-10 rounded-[3rem] border-r-4 border-primary/20 relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-32 h-32 bg-primary/5 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-700"></div>
                <p className="text-xl leading-relaxed relative z-10 italic opacity-90">
                  "Our focus lies in preparing children for a future that hasn't been written yet. We emphasize <span className="text-primary font-bold">21st-century skills</span> and, more importantly, <span className="underline decoration-primary/30 underline-offset-4">emotional intelligence</span>."
                </p>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center hover:bg-primary/5 transition-colors cursor-default">
                  <Psychology className="text-primary mb-3 w-8 h-8" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">EQ Focus</span>
                </div>
                <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center hover:bg-primary/5 transition-colors cursor-default">
                  <Rocket className="text-primary mb-3 w-8 h-8" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Future Ready</span>
                </div>
                <div className="glass-card p-6 rounded-2xl flex flex-col items-center text-center hover:bg-primary/5 transition-colors cursor-default">
                  <Users className="text-primary mb-3 w-8 h-8" />
                  <span className="text-[10px] font-bold uppercase tracking-widest">Collaboration</span>
                </div>
              </div>
            </div>
          </div>
          <div className="lg:col-span-5 order-1 lg:order-2">
            <div className="relative group">
              <div className="relative rounded-[3rem] overflow-hidden border border-white/50 aspect-square shadow-2xl">
                <img
                  src="/school_principal_portrait_1771774348130.png"
                  alt="Principal"
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

function Psychology({ className }: { className?: string }) {
  return (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className={className}>
      <path d="M12 2a10 10 0 1 0 10 10 4 4 0 0 1-4 4 8 8 0 1 1-8-8 4 4 0 0 1 4-4Z" />
      <circle cx="12" cy="12" r="3" />
    </svg>
  );
}
