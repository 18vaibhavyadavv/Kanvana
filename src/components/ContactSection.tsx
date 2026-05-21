import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';

export default function ContactSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="contact" className="py-24 px-4 bg-[#0a1f0e] relative overflow-hidden">
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/40 to-transparent" />
        <div className="absolute -left-40 top-20 w-96 h-96 rounded-full bg-green-900/15 blur-3xl" />
        <div className="absolute -right-40 bottom-20 w-80 h-80 rounded-full bg-green-800/15 blur-3xl" />
      </div>

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex justify-center mb-6"
        >
          <span className="text-green-400 text-xs font-bold tracking-widest uppercase bg-green-900/30 border border-green-700/30 px-5 py-2 rounded-full">
            📍 Contact Us
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center font-black text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Humse <span className="gradient-text">Judho</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center text-green-100/60 max-w-xl mx-auto mb-16"
        >
          If you want to be a part of this green mission, contact us anytime.
          Hum hamesha available hain — kisi bhi channel se reach karo.
        </motion.p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Contact Info */}
          <motion.div
            initial={{ opacity: 0, x: -60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.3 }}
            className="space-y-6"
          >
            {/* Address Card */}
            <div className="glass rounded-2xl p-7 border border-green-500/20 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-green-900/50 flex items-center justify-center text-2xl shrink-0">
                  📍
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1" style={{ fontFamily: 'Space Grotesk' }}>Office Address</h4>
                  <p className="text-green-100/70 leading-relaxed text-sm">
                    Nankari, IIT Kanpur<br />
                    Kanpur – 208016<br />
                    Uttar Pradesh, India
                  </p>
                </div>
              </div>
            </div>

            {/* Email Card */}
            <div className="glass rounded-2xl p-7 border border-green-500/20 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-blue-900/50 flex items-center justify-center text-2xl shrink-0">
                  📧
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1" style={{ fontFamily: 'Space Grotesk' }}>Email Us</h4>
                  <a
                    href="mailto:chaudharryy0018@gmail.com"
                    className="text-green-400 hover:text-green-300 transition-colors font-medium text-sm break-all"
                  >
                    chaudharryy0018@gmail.com
                  </a>
                  <p className="text-green-100/50 text-xs mt-1">We reply within 24-48 hours</p>
                </div>
              </div>
            </div>

            {/* WhatsApp Card */}
            <div className="glass rounded-2xl p-7 border border-green-500/20 card-hover">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 rounded-2xl bg-[#25D366]/20 flex items-center justify-center text-2xl shrink-0">
                  💬
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1" style={{ fontFamily: 'Space Grotesk' }}>WhatsApp</h4>
                  <p className="text-green-100/60 text-sm mb-3">
                    Seedha message karo — plantation drives, volunteering, ya koi bhi sawaal.
                  </p>
                  <a
                    href="https://wa.me/919999999999?text=Hello%20KANVANA%20Foundation%2C%20I%20want%20to%20join%20the%20green%20mission!"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 bg-[#25D366] text-white px-5 py-2.5 rounded-full text-sm font-semibold hover:bg-[#1db954] transition-colors"
                  >
                    <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
                    </svg>
                    Chat on WhatsApp
                  </a>
                </div>
              </div>
            </div>

            {/* Social */}
            <div className="glass rounded-2xl p-7 border border-green-500/20">
              <h4 className="text-white font-bold mb-4" style={{ fontFamily: 'Space Grotesk' }}>Follow & Share</h4>
              <div className="flex flex-wrap gap-3">
                {[
                  { name: 'Instagram', color: 'from-purple-600 to-pink-600', icon: '📸' },
                  { name: 'Facebook', color: 'from-blue-700 to-blue-500', icon: '👥' },
                  { name: 'Twitter/X', color: 'from-gray-700 to-gray-500', icon: '🐦' },
                  { name: 'YouTube', color: 'from-red-700 to-red-500', icon: '▶️' },
                ].map(s => (
                  <motion.button
                    key={s.name}
                    whileHover={{ scale: 1.08, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                    className={`flex items-center gap-2 bg-gradient-to-r ${s.color} text-white px-4 py-2 rounded-full text-xs font-semibold`}
                  >
                    <span>{s.icon}</span> {s.name}
                  </motion.button>
                ))}
              </div>
              <p className="text-green-100/40 text-xs mt-3">Social profiles coming soon! Tag us when you plant a tree. 🌿</p>
            </div>
          </motion.div>

          {/* Map Placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 60 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, delay: 0.4 }}
            className="space-y-6"
          >
            {/* Map */}
            <div className="map-placeholder rounded-3xl overflow-hidden h-80 relative border border-green-500/20">
              {/* Embed an actual iframe for IIT Kanpur area */}
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3570.9399891780174!2d80.23026007626476!3d26.519207576933337!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x399c4770b127c46d%3A0x1778302a9fbe7b41!2sIIT%20Kanpur!5e0!3m2!1sen!2sin!4v1700000000000!5m2!1sen!2sin"
                width="100%"
                height="100%"
                style={{ border: 0, filter: 'invert(90%) hue-rotate(145deg) saturate(0.8) brightness(0.9)' }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="KANVANA Foundation Location — IIT Kanpur, Nankari"
              />
              <div className="absolute top-4 left-4 glass-dark rounded-xl px-4 py-2 z-10">
                <p className="text-white text-xs font-bold">📍 KANVANA Foundation</p>
                <p className="text-green-400 text-xs">Nankari, IIT Kanpur</p>
              </div>
            </div>

            {/* Quote */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ delay: 0.7, duration: 0.7 }}
              className="glass-green rounded-2xl p-8 border border-green-500/20 text-center"
            >
              <div className="text-5xl mb-4">🌿</div>
              <h4 className="text-white font-black text-xl mb-3" style={{ fontFamily: 'Playfair Display, serif' }}>
                "Is hare bhare safar mein aapka swagat hai."
              </h4>
              <p className="text-green-100/60 text-sm leading-relaxed">
                Kanpur ki garmi ko hum milke haraayenge — ped lagaake, paani deeke, dekhbhaal karke.
                Aaj hi judh jao KANVANA ke saath. 🌱
              </p>
            </motion.div>

            {/* Initiative Metrics - Honest Coming Soon */}
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Trees Planted', icon: '🌳' },
                { label: 'Volunteers', icon: '🙋' },
                { label: 'Areas Covered', icon: '🗺️' },
              ].map(m => (
                <motion.div
                  key={m.label}
                  whileHover={{ scale: 1.05, y: -3 }}
                  className="glass rounded-2xl p-4 text-center border border-green-500/15"
                >
                  <div className="text-2xl mb-1">{m.icon}</div>
                  <div className="shimmer rounded-lg h-5 mb-1.5" />
                  <p className="text-green-400 text-xs font-semibold">Coming Soon</p>
                  <p className="text-green-100/40 text-xs">{m.label}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
