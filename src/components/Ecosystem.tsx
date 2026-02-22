import { Rocket, Eye, History, ArrowRight } from 'lucide-react';

export default function Ecosystem() {
  return (
    <section className="relative min-h-screen w-full flex items-center justify-center py-20 px-6 lg:px-20 overflow-hidden bg-background-light">
      {/* Background Organic Shapes */}
      <div className="absolute top-[-10%] left-[-5%] w-96 h-96 bg-primary/10 rounded-full blur-[80px] -z-10"></div>
      <div className="absolute bottom-[-10%] right-[-5%] w-[500px] h-[500px] bg-primary/5 rounded-full blur-[80px] -z-10"></div>
      
      <div className="relative z-10 w-full max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Column: About & History */}
          <div className="lg:col-span-5 flex flex-col gap-8">
            <div className="space-y-2">
              <span className="text-primary font-bold tracking-[0.3em] text-xs uppercase">Est. 2001</span>
              <h2 className="text-5xl lg:text-7xl font-bold leading-[0.9] tracking-tighter text-slate-900">
                The GSES <br /> <span className="text-primary">Ecosystem</span>
              </h2>
              <p className="text-primary/70 text-lg font-medium tracking-wide pt-4 italic">
                "Embarking on a journey..."
              </p>
            </div>
            <div className="glass-card p-8 rounded-xl relative overflow-hidden group">
              <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:opacity-20 transition-opacity">
                <History className="w-16 h-16" />
              </div>
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <span className="w-8 h-[2px] bg-primary"></span>
                  About GSES
                </h3>
                <p className="leading-relaxed text-slate-700 mb-6">
                  Founded on <span className="text-primary font-bold">June 1st, 2001</span>, by Dr. Victoria Vincent, GSES has evolved from a nurturing kindergarten into a premier <span className="text-primary font-bold uppercase tracking-tighter">Class XII</span> institution. A legacy of excellence spanning over two decades of educational innovation.
                </p>
                <div className="flex items-center gap-6 mt-8">
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-primary">22+</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Years of Legacy</span>
                  </div>
                  <div className="w-[1px] h-10 bg-primary/20"></div>
                  <div className="flex flex-col">
                    <span className="text-3xl font-bold text-primary">XII</span>
                    <span className="text-[10px] uppercase tracking-widest opacity-60 font-bold">Academic Scope</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Center Column: Futuristic Mission & Vision */}
          <div className="lg:col-span-4 flex flex-col gap-6 lg:mt-24">
            {/* Mission Node */}
            <div className="relative group">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-orange-400 rounded-xl blur opacity-20 group-hover:opacity-40 transition"></div>
              <div className="relative glass-card p-6 rounded-xl flex items-start gap-4">
                <div className="bg-primary text-white p-3 rounded-lg">
                  <Rocket className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Pillar 01</span>
                  <h4 className="text-lg font-bold mb-1">Our Mission</h4>
                  <p className="text-sm text-slate-600 leading-snug">To cultivate innovative minds through a futuristic pedagogical approach that embraces global standards.</p>
                </div>
              </div>
            </div>
            {/* Vision Node */}
            <div className="relative group lg:ml-8">
              <div className="absolute -inset-0.5 bg-gradient-to-r from-primary to-orange-400 rounded-xl blur opacity-10 group-hover:opacity-30 transition"></div>
              <div className="relative glass-card p-6 rounded-xl flex items-start gap-4">
                <div className="bg-primary/10 text-primary p-3 rounded-lg border border-primary/20">
                  <Eye className="w-6 h-6" />
                </div>
                <div>
                  <span className="text-[10px] font-black text-primary/50 uppercase tracking-[0.2em]">Pillar 02</span>
                  <h4 className="text-lg font-bold mb-1">Our Vision</h4>
                  <p className="text-sm text-slate-600 leading-snug">To lead as a global vanguard of academic and character excellence, shaping the architects of tomorrow.</p>
                </div>
              </div>
            </div>
            {/* Decorative Graphic */}
            <div className="hidden lg:block relative h-40 mt-4 overflow-hidden rounded-xl">
              <div className="absolute inset-0 bg-primary/5 border border-dashed border-primary/20 rounded-xl"></div>
              <img 
                src="https://picsum.photos/seed/ecosystem/800/400" 
                alt="Ecosystem" 
                className="w-full h-full object-cover opacity-20 grayscale hover:grayscale-0 transition duration-700"
                referrerPolicy="no-referrer"
              />
            </div>
          </div>

          {/* Right Column: Vertical Pulse Feed */}
          <div className="lg:col-span-3 flex flex-col h-full">
            <div className="flex items-center justify-between mb-6 border-b border-primary/10 pb-4">
              <h5 className="text-sm font-black uppercase tracking-[0.3em]">News & Updates</h5>
              <div className="flex gap-1">
                <span className="w-2 h-2 rounded-full bg-orange-500 animate-pulse"></span>
              </div>
            </div>
            <div className="flex flex-col gap-4 overflow-y-auto max-h-[600px] pr-2 custom-scrollbar">
              {[
                {
                  tag: "Admission Active",
                  date: "Oct 2023",
                  title: "Vijayadashami Admission Open",
                  desc: "Enroll your child for the upcoming academic session. Limited seats available.",
                  active: true
                },
                {
                  tag: "Upcoming",
                  date: "Nov 2023",
                  title: "Annual Sports Day 2023",
                  desc: "A celebration of athleticism and team spirit. Join us for the grand finale."
                },
                {
                  tag: "Achievement",
                  date: "Aug 2023",
                  title: "100% CBSE Results",
                  desc: "Maintaining our record of excellence with another year of perfect results.",
                  accent: "orange"
                },
                {
                  tag: "Honors",
                  date: "Aug 2023",
                  title: "10th & 12th Toppers Gallery",
                  desc: "Felicitation of our high achievers and future leaders."
                }
              ].map((news, idx) => (
                <div 
                  key={idx} 
                  className={`p-4 rounded border-l-2 group cursor-pointer transition ${
                    news.active ? 'bg-primary/5 border-primary' : 
                    news.accent === 'orange' ? 'bg-orange-400/5 border-orange-400' : 
                    'border-slate-200 hover:border-primary'
                  }`}
                >
                  <div className="flex justify-between items-start mb-2">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${
                      news.active ? 'text-primary bg-primary/10' : 
                      news.accent === 'orange' ? 'text-orange-600 bg-orange-400/20' : 
                      'text-slate-500 bg-slate-100'
                    }`}>
                      {news.tag}
                    </span>
                    <span className="text-[10px] text-slate-400">{news.date}</span>
                  </div>
                  <h6 className="text-sm font-bold group-hover:text-primary transition">{news.title}</h6>
                  <p className="text-xs text-slate-500 mt-1">{news.desc}</p>
                </div>
              ))}
            </div>
            <button className="mt-8 group flex items-center gap-2 text-primary font-bold text-xs uppercase tracking-widest">
              View All News 
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
