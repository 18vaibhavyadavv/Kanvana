import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const withoutTrees = [
  { icon: '🌡️', label: '45°C heat', sub: 'Garmi jo jala de' },
  { icon: '🌪️', label: 'Dhool & Dust', sub: 'Har taraf andheri' },
  { icon: '💨', label: 'Garam Hawa', sub: 'Looo chalti hai' },
  { icon: '☁️', label: 'Pollution', sub: 'Saans lena mushkil' },
  { icon: '🚫', label: 'No Shade', sub: 'Koi chhanv nahi' },
];

const withTrees = [
  { icon: '❄️', label: 'Cooler Temperature', sub: 'Prakritik thandi hawa' },
  { icon: '🌬️', label: 'Better Oxygen', sub: 'Saaf saans, swasth jeevan' },
  { icon: '☂️', label: 'Shade & Comfort', sub: 'Sukoon ki chhanv' },
  { icon: '✨', label: 'Cleaner Air', sub: 'Pollution free mahaul' },
  { icon: '🌈', label: 'Better Future', sub: 'Aane wali peeda ke liye' },
];

export default function CompareSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="compare" className="py-24 px-4 bg-gradient-to-b from-[#0a1f0e] to-[#060f09] relative overflow-hidden">
      {/* Heatwave line top */}
      <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-orange-600 via-yellow-400 to-green-500" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <span className="text-yellow-400 text-xs font-bold tracking-widest uppercase bg-yellow-900/20 border border-yellow-700/30 px-5 py-2 rounded-full">
            ⚖️ The Difference
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center font-black text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Ped Hote Hain Toh Kya Hota Hai?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center text-green-100/60 max-w-xl mx-auto mb-16"
        >
          Yeh sirf data nahi — Kanpur ki roads par roz ka anubhav hai.
        </motion.p>

        {/* Compare Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-0">
          {/* WITHOUT TREES */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:pr-8"
          >
            <div className="heat-card rounded-3xl p-8 h-full">
              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-red-900/50 flex items-center justify-center text-2xl shadow-lg">
                  🔥
                </div>
                <div>
                  <h3 className="text-red-400 font-black text-xl" style={{ fontFamily: 'Space Grotesk' }}>
                    WITHOUT TREES
                  </h3>
                  <p className="text-red-300/60 text-sm">Kanpur ki aaj ki haqeeqat</p>
                </div>
              </div>

              <div className="space-y-4">
                {withoutTrees.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: -30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-red-950/30 border border-red-900/30 group hover:bg-red-950/50 transition-all"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
                    <div>
                      <div className="text-red-300 font-bold">{item.label}</div>
                      <div className="text-red-400/60 text-sm">{item.sub}</div>
                    </div>
                    <div className="ml-auto w-2 h-2 rounded-full bg-red-500 animate-pulse" />
                  </motion.div>
                ))}
              </div>

              {/* Hot visual */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.9 }}
                className="mt-6 rounded-2xl overflow-hidden h-40"
              >
                <img
                  src="/images/kanpur-heat.jpg"
                  alt="Kanpur heat"
                  className="w-full h-full object-cover"
                  style={{ filter: 'saturate(1.5) brightness(0.8)' }}
                />
                <div className="relative -mt-40 h-40 bg-gradient-to-t from-red-950/80 to-transparent flex items-end p-4">
                  <span className="text-orange-300 text-xs font-bold">☀️ May-June Kanpur — 45°C+</span>
                </div>
              </motion.div>
            </div>
          </motion.div>

          {/* Divider */}
          <motion.div
            initial={{ opacity: 0, scaleY: 0 }}
            animate={inView ? { opacity: 1, scaleY: 1 } : {}}
            transition={{ duration: 0.8, delay: 0.5 }}
            className="hidden lg:flex items-center justify-center relative"
          >
            <div className="absolute inset-y-0 left-1/2 w-px bg-gradient-to-b from-orange-500 via-yellow-300 to-green-500" />
            <div className="glass-dark rounded-full w-16 h-16 flex items-center justify-center z-10 border border-white/10 shadow-xl">
              <span className="text-2xl">⚡</span>
            </div>
          </motion.div>

          {/* WITH TREES */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="lg:pl-8"
          >
            <div className="green-card rounded-3xl p-8 h-full">
              {/* Header */}
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-green-900/50 flex items-center justify-center text-2xl shadow-lg">
                  🌳
                </div>
                <div>
                  <h3 className="text-green-400 font-black text-xl" style={{ fontFamily: 'Space Grotesk' }}>
                    WITH TREES
                  </h3>
                  <p className="text-green-300/60 text-sm">Kanpur ka kal ka sapna</p>
                </div>
              </div>

              <div className="space-y-4">
                {withTrees.map((item, i) => (
                  <motion.div
                    key={item.label}
                    initial={{ opacity: 0, x: 30 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ duration: 0.6, delay: 0.4 + i * 0.1 }}
                    className="flex items-center gap-4 p-4 rounded-2xl bg-green-950/30 border border-green-900/30 group hover:bg-green-950/50 transition-all"
                  >
                    <span className="text-2xl group-hover:scale-110 transition-transform">{item.icon}</span>
                    <div>
                      <div className="text-green-300 font-bold">{item.label}</div>
                      <div className="text-green-400/60 text-sm">{item.sub}</div>
                    </div>
                    <div className="ml-auto w-2 h-2 rounded-full bg-green-400 animate-pulse" />
                  </motion.div>
                ))}
              </div>

              {/* Green visual */}
              <motion.div
                initial={{ opacity: 0 }}
                animate={inView ? { opacity: 1 } : {}}
                transition={{ delay: 0.9 }}
                className="mt-6 rounded-2xl overflow-hidden h-40"
              >
                <img
                  src="https://images.pexels.com/photos/16081096/pexels-photo-16081096.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=700"
                  alt="Green tree-lined road"
                  className="w-full h-full object-cover"
                  style={{ filter: 'saturate(1.2) brightness(0.85)' }}
                />
                <div className="relative -mt-40 h-40 bg-gradient-to-t from-green-950/80 to-transparent flex items-end p-4">
                  <span className="text-green-300 text-xs font-bold">🌿 Hariyali ke baad — Thandi Rahat</span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Community Motivation */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="mt-16 grid grid-cols-1 sm:grid-cols-3 gap-6"
        >
          {[
            { icon: '🏡', text: 'Har ghar ek ped.' },
            { icon: '🛤️', text: 'Har gali me hariyali.' },
            { icon: '🧑', text: 'Har insaan nature ka zimmedar.' },
          ].map((item) => (
            <motion.div
              key={item.text}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass rounded-2xl p-6 text-center border border-green-500/20 cursor-default"
            >
              <div className="text-4xl mb-3">{item.icon}</div>
              <p className="text-white font-bold text-lg" style={{ fontFamily: 'Space Grotesk' }}>
                {item.text}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
