import { ArrowUpRight } from 'lucide-react';

const students = [
  {
    name: "Ananya Sharma",
    badge: "99.2%",
    role: "Class of 2024",
    achievement: "Board Merit Excellence Award",
    image: "https://images.unsplash.com/photo-1544717297-fa15f3f96437?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Karthik Raja",
    badge: "STEM",
    role: "Innovation Lead",
    achievement: "National Robotics Global Finalist",
    image: "https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Meera Krishnan",
    badge: "LEADER",
    role: "Student President",
    achievement: "State Level Arts & Music Laureate",
    image: "https://images.unsplash.com/photo-1594136905280-83361006b4ae?auto=format&fit=crop&q=80&w=400"
  },
  {
    name: "Arjun Varma",
    badge: "ARTS",
    role: "Senior Fellow",
    achievement: "National Design Competition Winner",
    image: "https://images.unsplash.com/photo-1590650213165-c1fef80648c4?auto=format&fit=crop&q=80&w=400"
  }
];

export default function WallOfExcellence() {
  return (
    <section className="relative py-24 overflow-hidden bg-background-light">
      {/* Background Decorative Elements */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 -right-24 w-80 h-80 bg-accent/5 rounded-full blur-3xl"></div>
        <div className="absolute right-0 top-1/2 -translate-y-1/2 opacity-[0.03] select-none">
          <span className="vertical-text text-[15rem] font-black tracking-tighter leading-none">TOPPERS</span>
        </div>
      </div>

      <div className="relative z-10 px-6 lg:px-20 mb-16">
        <div className="max-w-4xl">
          <div className="relative mb-12 rounded-3xl overflow-hidden border border-primary/20 aspect-[21/9] shadow-2xl">
            <img
              src="/indian_students_group_vanguard_1771774375489.png"
              alt="The Vanguard Students"
              className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-background-light/80 to-transparent"></div>
          </div>
          <div className="flex items-center gap-4 mb-4">
            <div className="h-px w-12 bg-primary"></div>
            <span className="text-primary font-bold tracking-[0.3em] uppercase text-xs">The Wall of Excellence</span>
          </div>
          <h2 className="text-5xl lg:text-7xl font-bold text-dark-brown leading-[1.1] mb-6">
            The Vanguard of <br /> Excellence
          </h2>
          <p className="text-lg text-dark-brown/70 max-w-xl leading-relaxed">
            Honoring the visionaries and high achievers who embody our commitment to architectural thinking and global impact.
          </p>
        </div>
      </div>

      {/* Horizontal Scroll Area */}
      <div className="relative py-12 flex overflow-hidden">
        <div className="flex animate-infinite-scroll whitespace-nowrap gap-12 px-6">
          {[...students, ...students].map((student, idx) => (
            <div key={idx} className="flex-none w-[320px] group">
              <div className="glass-card p-6 rounded-xl hover:scale-105 transition-all duration-500 cursor-pointer shadow-xl shadow-primary/5">
                <div className="relative mb-6 overflow-hidden aspect-square bg-primary/10 rounded-[2rem]">
                  <img
                    src={student.image}
                    alt={student.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-primary/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between items-start">
                    <h3 className="text-xl font-bold text-dark-brown whitespace-normal">{student.name}</h3>
                    <span className="text-xs font-bold px-2 py-1 bg-primary text-white rounded">{student.badge}</span>
                  </div>
                  <p className="text-sm font-medium text-primary uppercase tracking-widest">{student.role}</p>
                  <p className="text-sm text-dark-brown/60 font-medium whitespace-normal">{student.achievement}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
        {/* Gradient overlays for side fading */}
        <div className="absolute top-0 left-0 h-full w-32 bg-gradient-to-r from-background-light to-transparent z-10"></div>
        <div className="absolute top-0 right-0 h-full w-32 bg-gradient-to-l from-background-light to-transparent z-10"></div>
      </div>

      {/* Bottom Stats Section */}
      <div className="px-6 lg:px-20 py-16 grid grid-cols-2 md:grid-cols-4 gap-8">
        {[
          { label: "Ivy League Admits", value: "120+" },
          { label: "Patents Filed", value: "15" },
          { label: "Graduate Success", value: "98%" },
          { label: "Global Awards", value: "42" }
        ].map((stat, idx) => (
          <div key={idx} className="border-l-2 border-primary/20 pl-6">
            <p className="text-3xl font-bold text-dark-brown">{stat.value}</p>
            <p className="text-xs font-bold uppercase tracking-widest text-primary mt-1">{stat.label}</p>
          </div>
        ))}
      </div>

      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-50%); }
        }
        .animate-infinite-scroll {
          animation: scroll 40s linear infinite;
        }
        .animate-infinite-scroll:hover {
          animation-play-state: paused;
        }
      `}</style>
    </section>
  );
}
