import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
  {
    q: 'Ped kyun lagaane chahiye? (Why should we plant trees?)',
    a: 'Ped hawa saaf karte hain, temperature kam karte hain, mitti bachate hain, oxygen dete hain aur ek complete ecosystem support karte hain. Kanpur jaise sheher mein jo extreme garmi aati hai, ped ek natural AC ka kaam karte hain bina bijli ke. Har ek ped ki zimmedaari hai ki hum lagayen aur unki dekhbhaal karein.',
    icon: '🌳',
  },
  {
    q: 'Main volunteer kaise ban sakta/sakti hoon? (How can I volunteer?)',
    a: 'Bahut aasaan hai! Upar Volunteer Registration Form bharo. Apna naam, phone number, city aur role select karo. KANVANA team aapse contact karegi aur agla plantation drive attend karne ka mauka milega. Koi experience ya qualification required nahi — bas ek willing dil chahiye!',
    icon: '🙋',
  },
  {
    q: 'Kya main saplings ya fencing donate kar sakta hoon? (Can I donate saplings or fencing?)',
    a: 'Bilkul! KANVANA mein hum saplings, khaad (organic fertilizer), tree protection fencing, aur paani ki vyavastha ke liye donations accept karte hain. Aap directly humse contact karke ya email pe message karke batao kya donate karna chahte ho. Har contribution — badi ya choti — maayine rakhti hai.',
    icon: '🌱',
  },
  {
    q: 'Kya schools ya local groups is mission mein shamil ho sakte hain?',
    a: 'Haan! Schools, colleges, resident welfare associations, youth groups — sab welcome hain. KANVANA ek community movement hai. Agar aapka school ya group ek mini plantation drive karwana chahta hai, humse contact karo — hum full support denge saplings se lekar awareness materials tak.',
    icon: '🏫',
  },
  {
    q: 'Plantation se garmi kaise kam hoti hai? (How does plantation reduce heat?)',
    a: 'Trees ek process called "evapotranspiration" ke through paani vapas atmosphere mein chhodte hain, jo aas-paas ki hawa ko naturally thanda karta hai. Dense canopy direct sunlight ko block karta hai. Ek mature tree naturally surrounding temperature mein significant difference la sakta hai. Is liye tree-lined roads hamesha thandi lagti hain.',
    icon: '🌡️',
  },
  {
    q: 'KANVANA Foundation officially registered hai?',
    a: 'KANVANA Foundation Kanpur se shuru hua ek grassroots environmental initiative hai. Hum transparency aur authenticity mein believe karte hain — isliye koi fake numbers ya claims nahi. Hamara kaam ground level par hai aur hum community ko sath lekar chalte hain. Registration process mein hain.',
    icon: '📋',
  },
];

export default function FAQSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [openIdx, setOpenIdx] = useState<number | null>(null);

  return (
    <section id="faq" className="py-24 px-4 bg-gradient-to-b from-[#0a1f0e] to-[#060f09] relative">
      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/30 to-transparent" />

      <div className="max-w-3xl mx-auto" ref={ref}>
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex justify-center mb-6"
        >
          <span className="text-green-400 text-xs font-bold tracking-widest uppercase bg-green-900/30 border border-green-700/30 px-5 py-2 rounded-full">
            ❓ FAQ
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center font-black text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3rem)' }}
        >
          Aapke Sawal, Hamare Jawab
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center text-green-100/60 mb-14"
        >
          Kuch aur poochna ho toh seedha WhatsApp ya email karo. Hum hamesha ready hain!
        </motion.p>

        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 + 0.2 }}
              className="faq-item"
            >
              <button
                onClick={() => setOpenIdx(openIdx === i ? null : i)}
                className="w-full flex items-center gap-4 py-5 text-left group"
              >
                <span className="text-2xl shrink-0">{faq.icon}</span>
                <span className="text-white font-semibold group-hover:text-green-300 transition-colors flex-1">
                  {faq.q}
                </span>
                <motion.span
                  animate={{ rotate: openIdx === i ? 45 : 0 }}
                  transition={{ duration: 0.3 }}
                  className="text-green-400 text-2xl font-light shrink-0"
                >
                  +
                </motion.span>
              </button>

              <AnimatePresence>
                {openIdx === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.4, ease: 'easeInOut' }}
                    className="overflow-hidden"
                  >
                    <div className="pb-5 pl-10 pr-4">
                      <p className="text-green-100/70 leading-relaxed">{faq.a}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>

        {/* Still have questions */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.8 }}
          className="mt-14 glass rounded-2xl p-8 text-center border border-green-500/20"
        >
          <div className="text-4xl mb-3">💬</div>
          <h4 className="text-white font-bold text-lg mb-2">Koi aur sawaal hai?</h4>
          <p className="text-green-100/60 mb-5">
            Seedha WhatsApp karo ya email bhejo. Hum 24-48 ghante mein reply karte hain.
          </p>
          <div className="flex flex-wrap gap-3 justify-center">
            <a
              href="https://wa.me/919999999999?text=Hello%20KANVANA%20Foundation"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 bg-[#25D366] text-white px-6 py-3 rounded-full font-semibold hover:bg-[#1db954] transition-colors text-sm"
            >
              <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413Z" />
              </svg>
              WhatsApp
            </a>
            <a
              href="mailto:chaudharryy0018@gmail.com"
              className="btn-outline text-sm px-6 py-3"
            >
              📧 Email Us
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
