import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

const awareness = [
  {
    icon: '🌡️',
    stat: 'Temperature Control',
    desc: 'Ek mature tree aas-paas ka temperature naturally kam karne me madad karta hai.',
    color: 'text-orange-400',
  },
  {
    icon: '💨',
    stat: 'Air Purification',
    desc: 'Ped hawa ko saaf karte hain, mitti bachate hain aur garmi ko control karte hain.',
    color: 'text-blue-400',
  },
  {
    icon: '☀️',
    stat: 'Natural Cooling',
    desc: 'UP ki tez garmi sirf AC se nahi, greenery se kam hogi. Nature ka apna system hai.',
    color: 'text-yellow-400',
  },
  {
    icon: '🫁',
    stat: 'Oxygen & Life',
    desc: 'Ek ped roz apne aas-paas ke logon ko breathable oxygen provide karta hai.',
    color: 'text-green-400',
  },
  {
    icon: '🌧️',
    stat: 'Rain & Water',
    desc: 'Trees attract rain, recharge groundwater aur floods se bhi bachate hain.',
    color: 'text-cyan-400',
  },
  {
    icon: '🐦',
    stat: 'Biodiversity',
    desc: 'Ek tree lakhs insects, birds aur jeevaon ka ghar hota hai. Ecosystem bachao.',
    color: 'text-purple-400',
  },
];

const quotes = [
  '"Ped lagao — khud ke liye, apne bachchon ke liye, is dharti ke liye."',
  '"Nature ne hamein sab kuch diya, hum sirf ek ped laga ke kuch wapas kar sakte hain."',
  '"Kanpur ki har gali mein ped hoga, tab jaake garmi theek se bhagegi."',
  '"Jo insaan ek ped lagata hai, woh hazaar logon ko zindagi deta hai."',
];

export default function WhyTreesSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const { ref: quotesRef, inView: quotesInView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="why-trees" className="relative bg-[#060f09] py-24 px-4 overflow-hidden">
      {/* Decorative blob */}
      <div className="absolute -left-40 top-1/3 w-96 h-96 bg-green-900/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -right-40 bottom-1/4 w-96 h-96 bg-green-800/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <span className="text-green-400 text-xs font-bold tracking-widest uppercase bg-green-900/30 border border-green-700/30 px-5 py-2 rounded-full">
            🌳 Why Trees Matter
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center font-black text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Ped Kyun Zaroori Hai?
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center text-green-100/60 max-w-2xl mx-auto mb-16 text-lg"
        >
          Sirf paudhe nahi — yeh living machines hain jo humari zindagi bachate hain.
        </motion.p>

        {/* Awareness Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 mb-20">
          {awareness.map((item, i) => (
            <motion.div
              key={item.stat}
              initial={{ opacity: 0, y: 40 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ y: -8, scale: 1.02 }}
              className="glass rounded-2xl p-7 border border-white/5 card-hover group"
            >
              <div className="text-4xl mb-4 group-hover:scale-110 transition-transform duration-300">{item.icon}</div>
              <h3 className={`font-bold text-lg mb-2 ${item.color}`} style={{ fontFamily: 'Space Grotesk' }}>
                {item.stat}
              </h3>
              <p className="text-green-100/60 text-sm leading-relaxed">{item.desc}</p>
            </motion.div>
          ))}
        </div>

        {/* Full-width awareness */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={inView ? { opacity: 1, scale: 1 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="relative rounded-3xl overflow-hidden mb-20"
        >
          <img
            src="/images/sapling.jpg"
            alt="Tree sapling - hope for future"
            className="w-full h-80 object-cover"
            loading="lazy"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-[#060f09] via-[#060f09]/50 to-transparent" />
          <div className="absolute inset-0 flex items-center px-10">
            <div className="max-w-lg">
              <motion.p
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.7 }}
                className="text-green-300/80 text-sm font-semibold tracking-widest uppercase mb-3"
              >
                Heatwave Awareness
              </motion.p>
              <motion.h3
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 0.85 }}
                className="text-white font-black text-2xl sm:text-3xl mb-4"
                style={{ fontFamily: 'Playfair Display, serif' }}
              >
                UP Ki Garmi Sirf AC Se Nahi Jayegi.
              </motion.h3>
              <motion.p
                initial={{ opacity: 0, x: -40 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ duration: 0.8, delay: 1 }}
                className="text-green-100/70 leading-relaxed"
              >
                Har ghar ek AC khareed sakta hai — lekin wo sirf ek kamre ko thanda karta hai.
                Ek ped poori gali ko thanda karta hai, bina bijli ke, bina kharche ke.
                <span className="text-green-400 font-semibold"> Yeh asli smart technology hai.</span>
              </motion.p>
            </div>
          </div>
        </motion.div>

        {/* Eco Quotes Marquee */}
        <motion.div
          ref={quotesRef}
          initial={{ opacity: 0 }}
          animate={quotesInView ? { opacity: 1 } : {}}
          transition={{ duration: 0.8 }}
        >
          <div className="text-center mb-8">
            <span className="text-green-400 text-xs font-bold tracking-widest uppercase bg-green-900/30 border border-green-700/30 px-5 py-2 rounded-full">
              🌿 Eco Awareness Quotes
            </span>
          </div>
          <div className="overflow-hidden py-4">
            <div className="flex gap-6 marquee-track whitespace-nowrap">
              {[...quotes, ...quotes].map((q, i) => (
                <div
                  key={i}
                  className="inline-block glass-green rounded-2xl px-8 py-5 min-w-max border border-green-500/20"
                >
                  <p className="text-green-200 text-sm sm:text-base italic font-medium">{q}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
