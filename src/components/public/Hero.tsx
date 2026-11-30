import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';

const Hero = () => {
  const navigate = useNavigate();

  return (
    <section className="relative h-screen min-h-[700px] flex flex-col justify-center overflow-hidden bg-[#1a3622]">
      {/* Background Video with Fast Poster Fallback */}
      <div className="absolute inset-0 w-full h-full bg-[#1a3622]">
        <div className="absolute inset-0 bg-black/40 z-10"></div>
        <video
          autoPlay
          loop
          muted
          playsInline
          poster="https://images.unsplash.com/photo-1547970810-dc1eac3ac11c?auto=format&fit=crop&w=1920&q=80"
          className="w-full h-full object-cover"
        >
          <source src={`${import.meta.env.BASE_URL}12.mp4`} type="video/mp4" />
          Your browser does not support the video tag.
        </video>
      </div>

      {/* Hero Content */}
      <div className="relative z-20 container mx-auto px-4 md:px-8 mt-16 sm:mt-24">
        <motion.div 
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2 }}
          className="max-w-3xl"
        >
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-[#facc15] font-bold text-xs uppercase tracking-wider mb-4">
            <i className="fa-solid fa-compass"></i>
            <span>JP Lanka Tours • Island-Wide Travel Experience</span>
          </div>

          <h1 className="text-white drop-shadow-lg font-black mb-4 flex flex-col">
            <span className="text-3xl md:text-5xl lg:text-6xl tracking-tight text-gray-100">Your Adventure</span>
            <span className="text-5xl md:text-7xl lg:text-8xl tracking-tight text-white mt-1">Starts Here</span>
          </h1>
          <p className="text-base md:text-xl text-white mb-8 font-medium drop-shadow-md max-w-xl leading-relaxed">
            Book your transport, island tours and return journey —<br className="hidden md:block" /> all in one place.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center gap-4">
            <button 
              onClick={() => navigate('/book')}
              className="bg-[#c89b3c] hover:bg-amber-warm text-[#2b2b2b] font-black text-xs sm:text-sm uppercase tracking-wide px-8 py-4 rounded-full transition-all w-full sm:w-auto text-center shadow-xl hover:scale-105 active:scale-95"
            >
              BOOK YOUR JOURNEY
            </button>
            <button 
              onClick={() => navigate('/packages')}
              className="bg-transparent hover:bg-white/10 border-2 border-white text-white font-black text-xs sm:text-sm uppercase tracking-wide px-8 py-4 rounded-full transition-all w-full sm:w-auto text-center backdrop-blur-xs hover:scale-105 active:scale-95"
            >
              EXPLORE PACKAGES
            </button>
          </div>
        </motion.div>
      </div>

      {/* Subtle Trust Indicators at the bottom */}
      <div className="relative z-20 container mx-auto px-4 md:px-8 mt-auto mb-8 hidden sm:block">
        <motion.div 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 0.8 }}
          className="flex flex-wrap items-center justify-start gap-8 text-white/90 font-medium text-xs backdrop-blur-xs"
        >
          <div className="flex items-center gap-2">
            <i className="fas fa-shield-halved text-[#facc15] text-lg"></i>
            <span>Secure & Verified Booking</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-star text-[#facc15] text-lg"></i>
            <span>5-Star Rated Chauffeurs</span>
          </div>
          <div className="flex items-center gap-2">
            <i className="fas fa-leaf text-[#facc15] text-lg"></i>
            <span>Unforgettable Island Experiences</span>
          </div>
        </motion.div>
      </div>
    </section>
  );
};

export default Hero;
