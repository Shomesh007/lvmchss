import { Map, Calendar, Video } from 'lucide-react';

const facilities = [
  {
    id: "01",
    title: "Creative Education (AV)",
    desc: "Immersive spatial sound labs and digital canvas integration for the next generation of media artists.",
    image: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&q=80&w=800",
    loc: "LOC_STUDIO_ALPHA"
  },
  {
    id: "02",
    title: "Adaptive Classrooms",
    desc: "Dynamic hubs designed for fluid peer-to-peer cognitive exchange and collaborative discovery.",
    image: "/modern_school_classroom_india_1771774394268.png",
    overlay: true
  },
  {
    id: "03",
    title: "Infrastructure",
    desc: "Net-zero energy systems seamlessly integrated within the kinetic skin of our architectural ecosystem.",
    image: "https://images.unsplash.com/photo-1523050335456-c38466a18d71?auto=format&fit=crop&q=80&w=800",
    dark: true
  },
  {
    id: "04",
    title: "Research Labs",
    desc: "Cutting-edge facilities equipped for bio-engineering and advanced robotics synthesis.",
    image: "https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&q=80&w=800",
    gradient: true
  },
  {
    id: "05",
    title: "The Great Library",
    desc: "A silent atrium for deep focus, archival research, and seamless digital manuscript access.",
    image: "/indian_school_library_1771774421952.png"
  },
  {
    id: "06",
    title: "Sports & Games",
    desc: "High-performance athletic spaces utilizing biometric tracking and adaptive terrain for peak physical optimization.",
    image: "/indian_school_sports_ground_1771774440782.png",
    active: true
  }
];

export default function Facilities() {
  return (
    <section className="relative pt-32 pb-20 px-6 lg:px-20 min-h-screen bg-background-light overflow-hidden">
      {/* Large Background Typography */}
      <div className="fixed right-0 top-1/4 select-none pointer-events-none opacity-[0.02] z-0">
        <h1 className="text-[25vh] font-black uppercase vertical-text leading-none text-dark-brown">ARCHITECTURAL</h1>
      </div>
      <div className="fixed left-0 bottom-0 select-none pointer-events-none opacity-[0.02] z-0">
        <h1 className="text-[25vh] font-black uppercase leading-none text-dark-brown">ECOSYSTEM</h1>
      </div>

      {/* Section Header */}
      <div className="relative z-10 mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
        <div className="max-w-2xl">
          <div className="flex items-center gap-4 mb-4">
            <span className="h-px w-12 bg-primary"></span>
            <span className="text-primary font-bold tracking-[0.3em] text-xs uppercase">Facilities Phase 01</span>
          </div>
          <h2 className="text-5xl md:text-7xl font-black text-slate-900 uppercase tracking-tighter leading-[0.9]">
            Adaptive <br /> <span className="text-primary">Learning</span> Zones
          </h2>
          <p className="mt-8 text-lg text-slate-600 font-light max-w-lg leading-relaxed">
            A modular exploration of our adaptive learning environments and kinetic zones, designed to foster cognitive growth through spatial fluidity.
          </p>
        </div>
        <div className="flex flex-col items-end gap-4">
          <button className="flex items-center gap-3 px-6 py-4 border border-primary/20 rounded-xl hover:bg-primary/5 transition-colors group">
            <Map className="text-primary w-5 h-5" />
            <span className="text-xs font-bold uppercase tracking-widest">Download Campus Map</span>
          </button>
          <div className="text-[10px] text-primary/60 font-mono tracking-tighter">
            REF ID: 40.7128° N, 74.0060° W
          </div>
        </div>
      </div>

      {/* Masonry Grid */}
      <div className="relative z-10 columns-1 md:columns-2 lg:columns-3 gap-8 space-y-8">
        {facilities.map((item) => (
          <div key={item.id} className="break-inside-avoid">
            <div className={`rounded-2xl overflow-hidden flex flex-col border border-primary/10 transition-all duration-400 hover:-translate-y-2 hover:shadow-2xl hover:shadow-primary/10 ${item.dark ? 'bg-primary text-white' : 'bg-white'}`}>
              {item.image && (item.id === "02" || item.id === "05" || item.id === "06") && (
                <div className="relative w-full overflow-hidden aspect-video">
                  <img src={item.image} alt={item.title} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
                  {item.overlay && <div className="absolute inset-0 bg-primary/10 mix-blend-multiply"></div>}
                </div>
              )}

              <div className="p-8">
                {item.active && (
                  <div className="flex items-center gap-2 mb-2">
                    <div className="w-2 h-2 rounded-full bg-accent animate-pulse"></div>
                    <span className="text-[10px] font-bold tracking-widest uppercase text-primary">Kinetic Zone Active</span>
                  </div>
                )}
                <span className={`text-4xl font-black ${item.dark ? 'opacity-20' : 'opacity-10'}`}>{item.id}</span>
                <h3 className="text-2xl font-black uppercase mt-2 mb-4 tracking-tight">{item.title}</h3>
                <p className={`text-sm leading-relaxed mb-6 ${item.dark ? 'text-white/80' : 'text-dark-brown/70'}`}>{item.desc}</p>
                {!item.dark && <div className="h-px w-12 bg-primary/30"></div>}
              </div>

              {item.image && (item.id === "01" || item.id === "03" || item.id === "04") && (
                <div className={`relative w-full overflow-hidden ${item.id === "04" ? 'aspect-[3/4]' : 'aspect-video'} ${item.id === "03" ? 'px-4 pb-4' : ''}`}>
                  <img src={item.image} alt={item.title} className={`w-full h-full object-cover ${item.id === "03" ? 'rounded-xl' : ''}`} referrerPolicy="no-referrer" />
                  {item.loc && <div className="absolute bottom-4 right-4 bg-white/60 backdrop-blur-md px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest">{item.loc}</div>}
                  {item.gradient && <div className="absolute inset-0 bg-gradient-to-t from-background-light to-transparent opacity-40"></div>}
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

    </section>
  );
}
