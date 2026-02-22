import { School, Instagram, Linkedin, Youtube, MapPin, Phone, Calendar, ArrowUpRight } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="relative w-full pt-16 pb-8 px-6 lg:px-20 overflow-hidden bg-background-light">
      {/* Architectural Background Typography */}
      <div className="absolute top-5 left-[-5%] lg:left-0 opacity-[0.02] flex flex-col pointer-events-none select-none">
        <span className="text-[12rem] lg:text-[20rem] font-bold leading-[0.8] tracking-tighter uppercase">LORD</span>
        <span className="text-[12rem] lg:text-[20rem] font-bold leading-[0.8] tracking-tighter ml-20 lg:ml-40 uppercase">VENKATESWARA</span>
      </div>
      <div className="absolute bottom-10 right-[-10%] opacity-[0.02] pointer-events-none select-none">
        <span className="text-[20rem] lg:text-[35rem] font-bold leading-[0.8] tracking-tighter">LVM CHSS</span>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-4 items-start">
          {/* Branding Cluster */}
          <div className="lg:col-span-4 flex flex-col gap-4 transform lg:-translate-y-2">
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 bg-primary rounded-lg flex items-center justify-center text-white shadow-lg shadow-primary/20">
                <School className="w-8 h-8" />
              </div>
              <h2 className="text-3xl font-bold tracking-tight">LVM CHSS<span className="text-primary">.</span></h2>
            </div>
            <p className="text-sm leading-relaxed max-w-xs text-dark-brown">
              Empowering minds through innovation and tradition since 2004. Lord Venkateswara Matric Hr. Sec. School is a beacon of holistic learning in the heart of Tamil Nadu.
            </p>
            {/* Social Card */}
            <div className="glass-card p-4 rounded-xl inline-flex gap-4 shadow-sm w-fit mt-4">
              <a href="#" className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300">
                <Instagram className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300">
                <Linkedin className="w-5 h-5" />
              </a>
              <a href="#" className="w-10 h-10 rounded-lg bg-primary/10 hover:bg-primary hover:text-white flex items-center justify-center transition-all duration-300">
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Navigation Clusters */}
          <div className="lg:col-span-2 flex flex-col gap-6 lg:mt-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Discover</h3>
            <ul className="flex flex-col gap-4 text-sm font-medium">
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">Admission Process <ArrowUpRight className="w-3 h-3" /></a></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">Academic Calendar <ArrowUpRight className="w-3 h-3" /></a></li>
            </ul>
          </div>
          <div className="lg:col-span-2 flex flex-col gap-6 lg:mt-4">
            <h3 className="text-xs font-bold uppercase tracking-[0.2em] text-primary">Resources</h3>
            <ul className="flex flex-col gap-4 text-sm font-medium">
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">Student Life <ArrowUpRight className="w-3 h-3" /></a></li>
              <li><a href="#" className="hover:text-primary transition-colors flex items-center gap-2">Contact Support <ArrowUpRight className="w-3 h-3" /></a></li>
            </ul>
          </div>

          {/* Contact Card */}
          <div className="lg:col-span-4 lg:mt-0">
            <div className="glass-card p-6 rounded-xl shadow-md relative overflow-hidden group">
              <div className="absolute -top-10 -right-10 w-32 h-32 bg-accent/10 rounded-full blur-3xl group-hover:bg-accent/20 transition-all duration-500"></div>
              <h3 className="text-lg font-bold mb-4 flex items-center gap-2">
                <div className="w-2 h-2 rounded-full bg-primary"></div>
                Connect With Us
              </h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <MapPin className="text-accent w-5 h-5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-bold mb-1">Our Campus</p>
                    <p className="leading-relaxed text-dark-brown">T. Kallupatti, Madurai District,<br />Tamil Nadu - 625702, India</p>
                  </div>
                </div>
                <div className="flex gap-4">
                  <Phone className="text-accent w-5 h-5 flex-shrink-0" />
                  <div className="text-sm">
                    <p className="font-bold mb-1">General Inquiries</p>
                    <p className="text-dark-brown">04549 293 915</p>
                  </div>
                </div>
                <button className="w-full py-3 bg-primary text-white rounded-lg font-bold text-xs tracking-wide hover:bg-primary/90 transition-all shadow-md shadow-primary/10 flex items-center justify-center gap-2">
                  BOOK A CAMPUS TOUR
                  <Calendar className="w-4 h-4" />
                </button>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Policy Bar */}
        <div className="relative z-10 max-w-7xl mx-auto mt-12 pt-6 border-t border-primary/10">
          <div className="flex flex-col md:flex-row justify-between items-center gap-6">
            <div className="text-xs flex items-center gap-1 text-dark-brown">
              <span>© 2026 Lord Venkateswara Matric Hr. Sec. School.</span>
              <span className="hidden md:inline">Architecting futures since 2004.</span>
            </div>
            <div className="flex gap-8 text-xs font-bold uppercase tracking-widest opacity-60">
              <a href="#" className="hover:text-primary transition-colors">Privacy Policy</a>
              <a href="#" className="hover:text-primary transition-colors">Terms of Service</a>
              <a href="#" className="hover:text-primary transition-colors">Cookie Policy</a>
            </div>
          </div>
        </div>
      </div>
      {/* Decorative Floating Element */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[120px] pointer-events-none -z-10"></div>
    </footer>
  );
}
