import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const stats = [
  { icon: '🌳', value: 'Growing', label: 'Tree Plantation' },
  { icon: '🌿', value: 'Active', label: 'Green Mission' },
  { icon: '💚', value: 'Community', label: 'Driven Movement' },
  { icon: '🏙️', value: 'Kanpur', label: 'Based Initiative' },
];

export default function CommunityBanner() {
  const { ref, inView } = useInView({ threshold: 0.2, triggerOnce: true });

  return (
    <section
      className="relative py-20 px-4 overflow-hidden"
      style={{
        background: 'linear-gradient(135deg, #052e16 0%, #14532d 50%, #052e16 100%)',
      }}
    >
      {/* Parallax bg */}
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url(https://images.pexels.com/photos/34485198/pexels-photo-34485198.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=600&w=1200)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          backgroundAttachment: 'fixed',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-[#052e16]/90 via-[#14532d]/70 to-[#052e16]/90" />

      {/* Decorative elements */}
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400/60 to-transparent" />
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-400/60 to-transparent" />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Center Headline */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9 }}
          className="text-center mb-14"
        >
          <div className="text-5xl mb-4">🌏</div>
          <h2
            className="font-black text-white mb-4"
            style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(1.8rem, 5vw, 3.5rem)' }}
          >
            Ek Ped — <span className="gradient-text">Ek Badlav.</span>
          </h2>
          <p className="text-green-200/70 max-w-xl mx-auto text-lg">
            KANVANA ke saath lakhs logon ki soch ek ho rahi hai —
            Kanpur ko thanda karo, UP ko hara bhara karo, Bharat ka bhavishya banao.
          </p>
        </motion.div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-14">
          {stats.map((stat, i) => (
            <motion.div
              key={stat.label}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: i * 0.12 }}
              whileHover={{ scale: 1.05, y: -5 }}
              className="glass-dark rounded-2xl p-6 text-center border border-green-500/20"
            >
              <div className="text-4xl mb-3">{stat.icon}</div>
              <div className="text-green-400 font-black text-2xl mb-1" style={{ fontFamily: 'Space Grotesk' }}>
                {stat.value}
              </div>
              <div className="text-green-200/60 text-sm">{stat.label}</div>
            </motion.div>
          ))}
        </div>

        {/* Community Motivation Lines */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.5 }}
          className="glass-dark rounded-3xl p-8 border border-green-500/20 mb-10"
        >
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 text-center">
            {[
              { emoji: '🏡', text: '"Har ghar ek ped."', sub: 'Apne ghar ke bahar lagao' },
              { emoji: '🛤️', text: '"Har gali me hariyali."', sub: 'Community plantation karo' },
              { emoji: '🧑', text: '"Har insaan nature ka zimmedar."', sub: 'Responsibility lo aaj se' },
            ].map(item => (
              <div key={item.text} className="py-4 border-b sm:border-b-0 sm:border-r border-green-900/50 last:border-0">
                <div className="text-4xl mb-3">{item.emoji}</div>
                <p className="text-white font-bold text-lg mb-1" style={{ fontFamily: 'Space Grotesk' }}>
                  {item.text}
                </p>
                <p className="text-green-400/70 text-sm">{item.sub}</p>
              </div>
            ))}
          </div>
        </motion.div>

        {/* Emotion Line */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.7 }}
          className="text-center"
        >
          <div className="quote-line inline-block text-left px-8 py-4 glass rounded-xl">
            <p className="text-green-300/90 italic text-sm sm:text-base leading-relaxed">
              🌿 "Badi success tab nahi milegi jab hum famous ho jayenge —
              <br />
              <strong className="text-green-300">balki tab milegi jab Kanpur ki garmi thodi si kam ho jayegi."</strong>
            </p>
            <p className="text-green-600 text-xs mt-2">— KANVANA Foundation</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
