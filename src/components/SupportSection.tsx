import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const supportOptions = [
  {
    icon: '🌱',
    title: 'Tree Saplings',
    desc: 'Donate healthy saplings of native trees — neem, peepal, bargad, aam.',
    color: 'from-green-900/60 to-green-800/30',
    border: 'border-green-500/30',
  },
  {
    icon: '🌿',
    title: 'Organic Fertilizer (Khaad)',
    desc: 'Natural compost aur khaad provide karo jo pedh ko tez badhne mein madad kare.',
    color: 'from-yellow-900/40 to-yellow-800/20',
    border: 'border-yellow-600/30',
  },
  {
    icon: '🛡️',
    title: 'Tree Protection Fencing',
    desc: 'Chhote pedh ko bachane ke liye fencing zaroori hai — tum donate kar sakte ho.',
    color: 'from-blue-900/40 to-blue-800/20',
    border: 'border-blue-500/30',
  },
  {
    icon: '💧',
    title: 'Water Support',
    desc: 'Plantation ke baad paani ki vyavastha karna — yeh sabse badi seva hai.',
    color: 'from-cyan-900/40 to-cyan-800/20',
    border: 'border-cyan-500/30',
  },
  {
    icon: '🙋',
    title: 'Volunteer Service',
    desc: 'Apna samay do — khudana, paani daalna, dekhbhaal karna. Yahi asli seva hai.',
    color: 'from-purple-900/40 to-purple-800/20',
    border: 'border-purple-500/30',
  },
];

const upcomingDrives = [
  { title: 'Monsoon Mega Plantation', location: 'IIT Kanpur Campus Area', date: 'July 2025', icon: '🌧️' },
  { title: 'School Green Drive', location: 'Kanpur City Schools', date: 'August 2025', icon: '🏫' },
  { title: 'Road-Side Tree Drive', location: 'GT Road, Kanpur', date: 'September 2025', icon: '🛤️' },
  { title: 'Village Green Mission', location: 'Rural UP District', date: 'October 2025', icon: '🏘️' },
];

export default function SupportSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: drivesRef, inView: drivesInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <>
      {/* Donation / Support */}
      <section id="support" className="py-24 px-4 bg-gradient-to-b from-[#060f09] to-[#0a1f0e] relative overflow-hidden">
        <div className="absolute -right-40 top-20 w-80 h-80 bg-green-900/20 rounded-full blur-3xl pointer-events-none" />

        <div className="max-w-6xl mx-auto" ref={ref}>
          {/* Tag */}
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className="flex justify-center mb-6"
          >
            <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase bg-yellow-900/20 border border-yellow-700/30 px-5 py-2 rounded-full">
              🤝 Support the Mission
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center font-black text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
          >
            Is Mission Mein{' '}
            <span className="gradient-text">Haath Batao</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-center text-green-100/60 max-w-2xl mx-auto mb-6"
          >
            If you want to support this mission, you can contribute in many ways.
            Koi bhi madad choti nahi hoti — ped lagao, bhavishya bachao.
          </motion.p>

          {/* Coming Soon Banner */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="glass rounded-2xl px-8 py-5 max-w-lg mx-auto text-center mb-16 border border-gold/20"
            style={{ borderColor: 'rgba(212,168,83,0.3)' }}
          >
            <div className="text-3xl mb-2">⏳</div>
            <p className="text-yellow-300 font-bold text-lg" style={{ fontFamily: 'Space Grotesk' }}>
              Online Donation — Coming Soon
            </p>
            <p className="text-green-100/50 text-sm mt-1">
              Abhi ke liye direct seedha humse contact karo. Aapki madad welcome hai.
            </p>
          </motion.div>

          {/* Support Options */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
            {supportOptions.map((opt, i) => (
              <motion.div
                key={opt.title}
                initial={{ opacity: 0, y: 40 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.1 + 0.3 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`glass rounded-2xl p-7 bg-gradient-to-br ${opt.color} border ${opt.border} card-hover`}
              >
                <div className="text-4xl mb-4">{opt.icon}</div>
                <h3 className="text-white font-bold text-lg mb-2" style={{ fontFamily: 'Space Grotesk' }}>
                  {opt.title}
                </h3>
                <p className="text-green-100/60 text-sm leading-relaxed">{opt.desc}</p>
              </motion.div>
            ))}

            {/* Extra wide card */}
            <motion.div
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: 0.8 }}
              className="sm:col-span-2 lg:col-span-3 glass rounded-2xl p-8 border border-green-500/20 text-center"
            >
              <div className="text-5xl mb-4">💚</div>
              <p className="text-white font-bold text-xl mb-2" style={{ fontFamily: 'Space Grotesk' }}>
                "Ped lagana shuruaat hai…
              </p>
              <p className="text-green-400 font-bold text-xl mb-3">
                unki dekhbhaal asli zimmedari hai."
              </p>
              <p className="text-green-100/60 max-w-xl mx-auto">
                Sirf ped lagaana kaafi nahi — unhe paani dena, fence lagana, unki dekhbhaal karna —
                yeh sab ek community effort hai. KANVANA ke saath judho.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Upcoming Drives */}
      <section ref={drivesRef} className="py-20 px-4 bg-[#0a1f0e]">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={drivesInView ? { opacity: 1, y: 0 } : {}}
            className="flex justify-center mb-6"
          >
            <span className="text-green-400 text-xs font-bold tracking-widest uppercase bg-green-900/30 border border-green-700/30 px-5 py-2 rounded-full">
              🗓️ Upcoming Plantation Drives
            </span>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            animate={drivesInView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-center font-black text-white mb-12"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 4vw, 3rem)' }}
          >
            Aage Kya Plan Hai?
          </motion.h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {upcomingDrives.map((drive, i) => (
              <motion.div
                key={drive.title}
                initial={{ opacity: 0, y: 40 }}
                animate={drivesInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.7, delay: i * 0.12 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 border border-green-500/15 relative overflow-hidden"
              >
                <div className="absolute top-3 right-3 shimmer rounded-full px-3 py-1">
                  <span className="text-green-400 text-xs font-bold">Coming Soon</span>
                </div>
                <div className="text-4xl mb-4">{drive.icon}</div>
                <h4 className="text-white font-bold mb-1" style={{ fontFamily: 'Space Grotesk' }}>
                  {drive.title}
                </h4>
                <p className="text-green-400 text-sm mb-1">📍 {drive.location}</p>
                <p className="text-green-300/50 text-xs">🗓️ {drive.date}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
