import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const pillars = [
  { icon: '🌳', title: 'Tree Plantation', desc: 'Har gali, har mohalla mein ped lagana hamari pehli zimmedari hai.', color: 'from-green-900/60 to-green-800/40', border: 'border-green-500/30' },
  { icon: '🌡️', title: 'Heat Reduction', desc: 'Trees naturally lower surrounding temperatures — har ek ped ek natural AC hai.', color: 'from-orange-900/40 to-orange-800/20', border: 'border-orange-500/30' },
  { icon: '💨', title: 'Air Quality', desc: 'Hawa ko saaf karna, oxygen badhana — ped karte hain yeh kaam silently.', color: 'from-blue-900/40 to-blue-800/20', border: 'border-blue-500/30' },
  { icon: '🗺️', title: 'Greener UP', desc: 'Kanpur se shuru karke pura Uttar Pradesh hariyali ki chadar odh le — yahi sapna hai.', color: 'from-emerald-900/60 to-emerald-800/40', border: 'border-emerald-500/30' },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.15 } },
};

const item = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.7, ease: 'easeOut' as const } },
};

export default function MissionSection() {
  const { ref, inView } = useInView({ threshold: 0.15, triggerOnce: true });

  return (
    <section id="mission" ref={ref} className="py-24 px-4 relative overflow-hidden bg-[#0a1f0e]">
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5 pointer-events-none">
        <div className="absolute inset-0" style={{
          backgroundImage: `radial-gradient(circle at 20% 50%, #15803d 0%, transparent 50%), radial-gradient(circle at 80% 20%, #166534 0%, transparent 50%)`,
        }} />
      </div>

      <div className="max-w-6xl mx-auto">
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <span className="text-green-400 text-xs font-bold tracking-widest uppercase bg-green-900/30 border border-green-700/30 px-5 py-2 rounded-full">
            🌿 Our Mission
          </span>
        </motion.div>

        {/* Heading */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center font-black text-white mb-6"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Ek Mission, Ek Irada —
          <br />
          <span className="gradient-text">Kanpur Ko Thanda Karna.</span>
        </motion.h2>

        {/* Mission Statement */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.25 }}
          className="max-w-3xl mx-auto text-center mb-16"
        >
          <p className="text-green-100/70 leading-relaxed text-lg">
            KANVANA is a Kanpur-based environmental initiative working to{' '}
            <span className="text-green-400 font-semibold">plant trees</span>,{' '}
            <span className="text-orange-400 font-semibold">reduce heat</span>,{' '}
            <span className="text-blue-400 font-semibold">improve air quality</span>, and build a{' '}
            <span className="text-emerald-400 font-semibold">greener future for India</span>.
          </p>
        </motion.div>

        {/* Pillar Cards */}
        <motion.div
          variants={container}
          initial="hidden"
          animate={inView ? 'visible' : 'hidden'}
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6"
        >
          {pillars.map((p) => (
            <motion.div
              key={p.title}
              variants={item}
              whileHover={{ y: -10, scale: 1.03 }}
              className={`glass rounded-2xl p-6 bg-gradient-to-br ${p.color} border ${p.border} card-hover`}
            >
              <div className="text-5xl mb-4">{p.icon}</div>
              <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'Space Grotesk' }}>
                {p.title}
              </h3>
              <p className="text-green-100/60 text-sm leading-relaxed">{p.desc}</p>
            </motion.div>
          ))}
        </motion.div>

        {/* Plantation Image */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 1, delay: 0.5 }}
          className="mt-20 relative rounded-3xl overflow-hidden"
        >
          <img
            src="/images/plantation-drive.jpg"
            alt="Community plantation drive"
            className="w-full h-72 sm:h-96 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#0a1f0e] via-transparent to-transparent" />
          <div className="absolute bottom-8 left-8 right-8">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.9, duration: 0.7 }}
              className="glass-dark rounded-2xl px-6 py-4 inline-block"
            >
              <p className="text-white font-bold text-lg" style={{ fontFamily: 'Space Grotesk' }}>
                "Ped lagana shuruaat hai…
              </p>
              <p className="text-green-400 font-bold text-lg">
                unki dekhbhaal asli zimmedari hai." 🌱
              </p>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
