import { useEffect, useRef, useState } from 'react';
import { motion } from 'framer-motion';

export default function HeroSection() {
  const [scrollY, setScrollY] = useState(0);
  const [typed, setTyped] = useState('');
  const fullText = 'KANPUR KI GARAMI KO HARANA HAI.';
  const heroRef = useRef<HTMLDivElement>(null);

  // Parallax
  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY);
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Typewriter effect
  useEffect(() => {
    let i = 0;
    const interval = setInterval(() => {
      if (i <= fullText.length) {
        setTyped(fullText.slice(0, i));
        i++;
      } else {
        clearInterval(interval);
      }
    }, 60);
    return () => clearInterval(interval);
  }, []);

  const scrollToNext = () => {
    const el = document.getElementById('mission');
    if (el) el.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section ref={heroRef} className="relative min-h-screen flex flex-col overflow-hidden" id="hero">
      {/* Split Background */}
      <div className="absolute inset-0 flex">
        {/* Hot Side */}
        <div className="w-1/2 relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(/images/hero-hot.jpg)`,
              transform: `translateY(${scrollY * 0.3}px)`,
              filter: 'brightness(0.7) saturate(1.4)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-r from-orange-950/60 via-orange-900/40 to-transparent" />
          {/* Heat shimmer */}
          <div className="absolute inset-0 overflow-hidden pointer-events-none">
            {[...Array(5)].map((_, i) => (
              <div
                key={i}
                className="absolute w-full"
                style={{
                  top: `${20 + i * 15}%`,
                  height: '60px',
                  background: `linear-gradient(180deg, transparent, rgba(251,191,36,0.06), transparent)`,
                  animation: `heat-shimmer ${1.5 + i * 0.3}s ease-in-out infinite`,
                  animationDelay: `${i * 0.2}s`,
                }}
              />
            ))}
          </div>
          {/* Temperature badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.5, duration: 0.6 }}
            className="absolute top-8 left-6 glass-dark rounded-2xl px-4 py-3 text-center"
          >
            <div className="text-4xl font-black text-orange-400">45°C</div>
            <div className="text-orange-300 text-xs font-medium mt-0.5">Kanpur May-June</div>
          </motion.div>
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 1.8 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center"
          >
            <div className="text-orange-300 text-xs font-bold tracking-widest uppercase bg-orange-950/50 backdrop-blur px-3 py-1.5 rounded-full border border-orange-700/40">
              🔥 Bina Ped — Tandoor Wali Garmi
            </div>
          </motion.div>
        </div>

        {/* Green Side */}
        <div className="w-1/2 relative overflow-hidden">
          <div
            className="absolute inset-0 bg-cover bg-center"
            style={{
              backgroundImage: `url(/images/hero-green.jpg)`,
              transform: `translateY(${scrollY * 0.3}px)`,
              filter: 'brightness(0.75) saturate(1.3)',
            }}
          />
          <div className="absolute inset-0 bg-gradient-to-l from-green-950/50 via-green-900/30 to-transparent" />
          {/* Temp badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1.7, duration: 0.6 }}
            className="absolute top-8 right-6 glass-green rounded-2xl px-4 py-3 text-center"
          >
            <div className="text-4xl font-black text-green-400">30°C</div>
            <div className="text-green-300 text-xs font-medium mt-0.5">Ped Lagao Ke Baad</div>
          </motion.div>
          {/* Label */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 2.0 }}
            className="absolute bottom-24 left-1/2 -translate-x-1/2 text-center"
          >
            <div className="text-green-300 text-xs font-bold tracking-widest uppercase bg-green-950/50 backdrop-blur px-3 py-1.5 rounded-full border border-green-700/40">
              🌿 Hariyali — Thandi Rahat
            </div>
          </motion.div>
        </div>

        {/* Center Gradient Divider */}
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-24 bg-gradient-to-r from-orange-900/20 via-transparent to-green-900/20 pointer-events-none z-10" />
        <div className="absolute inset-y-0 left-1/2 -translate-x-1/2 w-1 bg-gradient-to-b from-transparent via-white/20 to-transparent z-10" />
      </div>

      {/* Dark Overlay */}
      <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-black/40 to-[#0a1f0e] pointer-events-none" />

      {/* Hero Content */}
      <div className="relative z-20 flex flex-col items-center justify-center min-h-screen text-center px-4 pb-24">
        {/* Logo badge */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.3 }}
          className="mb-8 flex items-center gap-2 glass-dark rounded-full px-5 py-2.5"
        >
          <span className="text-xl">🌿</span>
          <span className="text-green-300 font-semibold text-sm tracking-widest uppercase">KANVANA Foundation</span>
          <span className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
        </motion.div>

        {/* Main Headline — Typewriter */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.5, delay: 0.6 }}
          className="mb-4"
        >
          <h1
            className="font-black text-white leading-tight drop-shadow-2xl"
            style={{
              fontFamily: 'Playfair Display, serif',
              fontSize: 'clamp(2rem, 6vw, 5rem)',
              lineHeight: 1.1,
            }}
          >
            <span className="gradient-text-heat">{typed}</span>
            {typed.length < fullText.length && <span className="typed-cursor" />}
          </h1>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.5, duration: 0.8 }}
          className="text-green-300 font-bold tracking-wide mb-6"
          style={{
            fontFamily: 'Space Grotesk, sans-serif',
            fontSize: 'clamp(1.2rem, 3.5vw, 2.2rem)',
          }}
        >
          🌱 "Ped Lagao, Garmi Bhagao."
        </motion.h2>

        {/* Subheading */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 2.8, duration: 0.8 }}
          className="text-green-100/80 max-w-2xl mx-auto mb-4 leading-relaxed"
          style={{ fontSize: 'clamp(0.9rem, 2vw, 1.15rem)' }}
        >
          Aaj sadke tap rahi hain, kal bachche isi dharti par saans lenge.
          <br />
          <span className="text-green-300 font-semibold">Har ped sirf ek paudha nahi, future ka AC hai.</span>
        </motion.p>

        {/* Kanpuriya Line */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 3.1, duration: 0.7 }}
          className="glass-dark rounded-2xl px-6 py-4 max-w-xl mx-auto mb-8 border border-yellow-600/20"
        >
          <p className="text-yellow-200/90 text-sm sm:text-base italic leading-relaxed">
            "Bhaiya socho… bina ped ke May-June me Kanpur <span className="text-orange-400 font-bold">tandoor ban jaata hai</span>.
            Aur jahan ped hote hain na, wahi hawa bhi <span className="text-green-400 font-bold">thandi lagti hai</span>." 🌬️
          </p>
        </motion.div>

        {/* CTA Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 3.4, duration: 0.8 }}
          className="flex flex-wrap gap-4 justify-center"
        >
          <motion.button
            whileHover={{ scale: 1.07, boxShadow: '0 0 30px rgba(74,222,128,0.4)' }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('volunteer')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-primary text-base px-8 py-4 shadow-xl"
          >
            🌿 Join Us
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('volunteer')?.scrollIntoView({ behavior: 'smooth' })}
            className="btn-outline text-base px-8 py-4"
          >
            🙋 Become a Volunteer
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => document.getElementById('green-heroes')?.scrollIntoView({ behavior: 'smooth' })}
            className="glass text-green-300 border border-green-500/30 rounded-full text-base px-8 py-4 font-semibold hover:bg-green-900/30 transition-all"
          >
            📸 Upload Plantation Photo
          </motion.button>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.button
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 4, duration: 0.8 }}
        onClick={scrollToNext}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 text-green-400 cursor-pointer"
      >
        <span className="text-xs font-medium tracking-widest uppercase">Scroll to Explore</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.5 }}
          className="w-6 h-10 border-2 border-green-500/50 rounded-full flex items-start justify-center pt-2"
        >
          <div className="w-1.5 h-3 bg-green-400 rounded-full" />
        </motion.div>
      </motion.button>
    </section>
  );
}
