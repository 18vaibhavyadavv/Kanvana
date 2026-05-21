import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const visionPoints = [
  {
    year: '2025',
    title: 'Kanpur Green Belt',
    desc: 'City ki main roads par systematic tree plantation shuru. Har ward mein ek green zone banana.',
    icon: '🌿',
  },
  {
    year: '2026',
    title: 'School Forest Program',
    desc: 'Har school mein ek mini jungle. Bachche nature ke saath hi badhen — yahi future hai.',
    icon: '🏫',
  },
  {
    year: '2027',
    title: 'Green Corridor UP',
    desc: 'Lucknow, Varanasi, Allahabad — poore UP mein KANVANA ka green network fail ho.',
    icon: '🗺️',
  },
  {
    year: '2030',
    title: 'Cool Kanpur Vision',
    desc: 'Kanpur ka average summer temperature naturally down ho jaye — yahi asli sapna hai.',
    icon: '❄️',
  },
];

export default function FutureVisionSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="vision" className="py-24 px-4 bg-[#060f09] relative overflow-hidden">
      {/* Decorative */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />
        <div className="absolute -left-40 bottom-20 w-96 h-96 rounded-full bg-green-900/15 blur-3xl" />
        <div className="absolute -right-40 top-20 w-80 h-80 rounded-full bg-emerald-900/10 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex justify-center mb-6"
        >
          <span className="text-emerald-400 text-xs font-bold tracking-widest uppercase bg-emerald-900/20 border border-emerald-700/30 px-5 py-2 rounded-full">
            🔭 Future Green Kanpur Vision
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center font-black text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Kal Ka Kanpur —
          <br />
          <span className="gradient-text">Hara, Thanda, Sundar.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center text-green-100/60 max-w-xl mx-auto mb-16"
        >
          Yeh sirf ek dream nahi — yeh ek plan hai. Aur is plan mein aapka naam bhi hona chahiye.
        </motion.p>

        {/* Vision Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.2 }}
          className="relative rounded-3xl overflow-hidden mb-20"
        >
          <img
            src="/images/green-vision.jpg"
            alt="Future Green Kanpur"
            className="w-full h-80 sm:h-96 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#060f09] via-[#060f09]/20 to-transparent" />
          <div className="absolute inset-0 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ delay: 0.6, duration: 0.8 }}
              className="glass-dark rounded-3xl px-10 py-6 text-center border border-green-500/20"
            >
              <p className="text-green-300 text-sm font-bold tracking-widest uppercase mb-2">Our Vision</p>
              <h3
                className="text-white font-black text-2xl sm:text-4xl mb-2"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                "Har Ped Ek Umeed Hai."
              </h3>
              <p className="text-green-200/70">KANVANA Foundation — Kanpur 🌿</p>
            </motion.div>
          </div>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Center Line */}
          <div className="hidden lg:block absolute left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-green-500/50 via-green-400/30 to-transparent" />

          <div className="space-y-12">
            {visionPoints.map((point, i) => (
              <motion.div
                key={point.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -60 : 60 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: i * 0.15 + 0.3 }}
                className={`flex flex-col lg:flex-row gap-8 items-center ${i % 2 !== 0 ? 'lg:flex-row-reverse' : ''}`}
              >
                <div className={`flex-1 ${i % 2 !== 0 ? 'lg:text-right' : ''}`}>
                  <div className={`glass rounded-2xl p-7 border border-green-500/20 card-hover ${i % 2 !== 0 ? 'lg:ml-8' : 'lg:mr-8'}`}>
                    <div className="flex items-center gap-3 mb-4">
                      <span className="text-3xl">{point.icon}</span>
                      <span className="text-green-400 font-black text-2xl">{point.year}</span>
                    </div>
                    <h4 className="text-white font-bold text-xl mb-2" style={{ fontFamily: 'Space Grotesk' }}>
                      {point.title}
                    </h4>
                    <p className="text-green-100/60 leading-relaxed">{point.desc}</p>
                  </div>
                </div>

                {/* Center Dot */}
                <div className="hidden lg:flex w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-700 items-center justify-center text-white font-bold text-sm shrink-0 shadow-lg shadow-green-900/50 z-10">
                  {i + 1}
                </div>

                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>

        {/* Bottom CTA */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.8 }}
          className="mt-20 text-center"
        >
          <div className="glass-green rounded-3xl p-10 border border-green-500/20 max-w-2xl mx-auto">
            <div className="text-6xl mb-6">🌏</div>
            <h3 className="text-white font-black text-2xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
              "KANVANA Foundation —
            </h3>
            <p className="text-green-400 font-bold text-xl mb-4">
              Kanpur se shuru, Bharat ko hara bhara banane ki soch." 🇮🇳
            </p>
            <p className="text-green-100/60">
              Ek sheher se shuru, ek sapna poore mulk ko hara bhara banana.
              Yeh mission aapke bina adhura hai.
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
