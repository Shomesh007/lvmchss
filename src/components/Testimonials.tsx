import { Star, Quote, ExternalLink, Plus } from 'lucide-react';

const testimonials = [
  {
    name: "Latha R",
    role: "Verified Parent",
    text: "Excellent school environment with a focus on holistic growth and futuristic learning methods. The infrastructure supports creativity beyond the classroom.",
    rating: 4.5,
    image: "https://images.unsplash.com/photo-1590650115784-072ec7ed7f4d?auto=format&fit=crop&q=80&w=200",
    asymmetric: true
  },
  {
    name: "VISAGA M",
    role: "Community Member",
    text: "The faculty is dedicated and the student development programs are truly transformative. My child has found a new sense of confidence here.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1507152832244-10d45c7eda57?auto=format&fit=crop&q=80&w=200",
    asymmetric: true,
    offset: true
  },
  {
    name: "Saranya Ramarathinam",
    role: "Happy Parent",
    text: "A safe, welcoming community where every child feels valued and inspired to excel. The balance of academic rigor and emotional wellbeing is perfect.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&q=80&w=200",
    asymmetric: true
  },
  {
    name: "Free Fair",
    role: "Alumni Family",
    text: "Outstanding commitment to developing well-rounded individuals through innovative curriculum. The results we see in our children's curiosity are priceless.",
    rating: 5,
    image: "https://images.unsplash.com/photo-1544168190-79c17527004f?auto=format&fit=crop&q=80&w=200",
    asymmetric: true,
    large: true
  }
];

export default function Testimonials() {
  return (
    <section className="relative w-full max-w-[1440px] mx-auto px-6 py-12 lg:py-24 overflow-hidden">
      {/* Background Decorative Elements */}
      <div className="absolute top-0 right-0 -z-10 w-1/2 h-1/2 bg-primary/5 rounded-full blur-[120px]"></div>
      <div className="absolute bottom-0 left-0 -z-10 w-1/3 h-1/3 bg-accent/5 rounded-full blur-[100px]"></div>

      {/* Architectural Hero Section */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-24">
        <div className="lg:col-span-1 hidden lg:block">
          <p className="vertical-text text-primary/40 font-bold uppercase tracking-[0.4em] text-sm transform rotate-180">
            Testimonials & Proof
          </p>
        </div>
        <div className="lg:col-span-7">
          <h2 className="text-6xl md:text-8xl font-bold tracking-tighter leading-none text-dark-brown">
            Voices <span className="text-primary italic font-light">of the</span><br />Community
          </h2>
          <p className="mt-8 text-lg md:text-xl text-primary/80 max-w-xl leading-relaxed">
            Experience the impact of our futuristic educational environment through the words of our parents and students.
          </p>
        </div>
        <div className="lg:col-span-4 flex flex-col items-start lg:items-end">
          <div className="flex flex-col items-start lg:items-end gap-2 border-l-4 lg:border-l-0 lg:border-r-4 border-primary pl-6 lg:pl-0 lg:pr-6 py-2">
            <span className="text-6xl md:text-8xl font-bold text-primary leading-none tracking-tighter">4.5</span>
            <div className="flex gap-1 text-accent">
              {[1, 2, 3, 4].map(i => <Star key={i} className="w-5 h-5 fill-current" />)}
              <Star className="w-5 h-5" />
            </div>
            <p className="text-dark-brown/60 font-medium uppercase tracking-widest text-sm">111 Parent & Community Reviews</p>
            <a href="#" className="mt-4 flex items-center gap-2 px-6 py-2 bg-primary/10 text-primary font-bold rounded-full hover:bg-primary hover:text-white transition-all duration-300">
              {/* Removed View on Google button */}
            </a>
          </div>
        </div>
      </div>

      {/* Grid */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-8 relative items-start">
        {testimonials.map((t, idx) => (
          <div
            key={idx}
            className={`col-span-12 ${t.large ? 'md:col-span-7 lg:col-span-6' : t.offset ? 'md:col-span-5 lg:col-span-5 md:mt-24' : 'md:col-span-6 lg:col-span-4'} glass-card p-8 shadow-2xl relative group hover:-translate-y-2 transition-all duration-500`}
            style={{
              clipPath: 'polygon(0 0, 95% 0, 100% 5%, 100% 100%, 5% 100%, 0 95%)'
            }}
          >
            {idx === 0 && (
              <div className="absolute -top-4 -right-4 w-12 h-12 bg-primary flex items-center justify-center text-white shadow-lg z-30" style={{ clipPath: 'polygon(20% 0%, 100% 0%, 100% 80%, 80% 100%, 0% 100%, 0% 20%)' }}>
                <Quote className="w-6 h-6" />
              </div>
            )}
            <div className="flex items-center gap-4 mb-8">
              <div className="w-16 h-16 rounded-full bg-accent/20 border-2 border-accent/30 overflow-hidden">
                <img src={t.image} alt={t.name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
              </div>
              <div>
                <h4 className="text-xl font-bold text-dark-brown">{t.name}</h4>
                <div className="flex text-accent scale-75 -ml-4">
                  {[1, 2, 3, 4, 5].map(i => <Star key={i} className={`w-5 h-5 ${i <= t.rating ? 'fill-current' : ''}`} />)}
                </div>
              </div>
            </div>
            <p className={`leading-relaxed text-dark-brown/80 mb-8 italic ${t.large ? 'text-xl' : 'text-lg'}`}>
              "{t.text}"
            </p>
            <div className="flex justify-between items-center border-t border-primary/10 pt-6">
              <span className="text-sm font-semibold uppercase tracking-wider text-primary/60">{t.role}</span>
              <a href="#" className="text-primary text-sm font-bold flex items-center gap-1 hover:underline">
                Read More
              </a>
            </div>
          </div>
        ))}

        {/* Geometric Spacer */}
        <div className="hidden lg:block lg:col-span-2 relative h-full">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-32 h-32 border border-primary/20 rotate-45"></div>
          </div>
        </div>

        {/* Load More Button */}
        <div className="col-span-12 flex justify-center mt-8 mb-12">
          <button className="flex items-center gap-3 px-8 py-3 border-2 border-primary text-primary font-bold uppercase tracking-widest text-xs rounded-full hover:bg-primary hover:text-white transition-all duration-300 group">
            <span>Load More</span>
            <Plus className="w-5 h-5 group-hover:rotate-180 transition-transform duration-500" />
          </button>
        </div>
      </div>
    </section>
  );
}
