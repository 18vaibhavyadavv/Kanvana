import { useState } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion } from 'framer-motion';
import toast, { Toaster } from 'react-hot-toast';

interface FormData {
  name: string;
  email: string;
  phone: string;
  city: string;
  role: string;
  message: string;
}

const roles = [
  'Tree Planting Volunteer',
  'Social Media Volunteer',
  'Event Organizer',
  'School/College Ambassador',
  'Tree Care Volunteer',
  'Donor / Supporter',
];

export default function JoinUsSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [form, setForm] = useState<FormData>({
    name: '', email: '', phone: '', city: '', role: '', message: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) => {
    setForm(p => ({ ...p, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone || !form.role) {
      toast.error('Please fill all required fields!');
      return;
    }
    setSubmitted(true);
    toast.success('🌱 Welcome to the KANVANA family! We will contact you soon.', {
      duration: 5000,
      style: {
        background: '#14532d',
        color: '#bbf7d0',
        border: '1px solid #4ade80',
        fontFamily: 'Space Grotesk, sans-serif',
      },
    });
  };

  return (
    <section id="volunteer" className="py-24 px-4 bg-gradient-to-b from-[#060f09] to-[#0a1f0e] relative overflow-hidden">
      <Toaster position="top-center" />

      {/* Background Image */}
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(/images/green-vision.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: 'blur(8px)',
        }}
      />
      <div className="absolute inset-0 bg-gradient-to-b from-[#060f09]/90 to-[#0a1f0e]" />

      <div className="max-w-6xl mx-auto relative z-10" ref={ref}>
        {/* Tag */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          className="flex justify-center mb-6"
        >
          <span className="text-green-400 text-xs font-bold tracking-widest uppercase bg-green-900/30 border border-green-700/30 px-5 py-2 rounded-full">
            🙋 Join the Movement
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center font-black text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          Sirf Dekhna Nahi…
          <br />
          <span className="gradient-text">Badlav Ka Hissa Bano.</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center text-green-100/60 max-w-xl mx-auto mb-12"
        >
          Volunteer bano, ped lagao, Kanpur ko thanda karo. Har haath, har kadam maayine rakhta hai.
        </motion.p>

        {/* Action Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <motion.a
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            href="#volunteer-form"
            className="btn-primary text-base px-8 py-4"
          >
            🌿 Volunteer With Us
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            className="btn-outline text-base px-8 py-4"
          >
            📞 Contact Us
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.07 }}
            whileTap={{ scale: 0.95 }}
            href="#support"
            className="glass text-green-300 border border-green-500/30 rounded-full text-base px-8 py-4 font-semibold hover:bg-green-900/30 transition-all"
          >
            🌱 Support Plantation Drive
          </motion.a>
        </motion.div>

        {/* Volunteer Registration Form */}
        <motion.div
          id="volunteer-form"
          initial={{ opacity: 0, y: 40 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.9, delay: 0.4 }}
          className="glass rounded-3xl p-8 max-w-2xl mx-auto border border-green-500/20"
        >
          {!submitted ? (
            <>
              <h3 className="text-white font-bold text-2xl text-center mb-8" style={{ fontFamily: 'Space Grotesk' }}>
                🌱 Volunteer Registration Form
              </h3>
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <div>
                    <label className="text-green-300 text-sm font-medium mb-1.5 block">Full Name *</label>
                    <input
                      type="text"
                      name="name"
                      value={form.name}
                      onChange={handleChange}
                      placeholder="Aapka poora naam..."
                      className="w-full bg-green-950/40 border border-green-700/30 rounded-xl px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-green-300 text-sm font-medium mb-1.5 block">Phone Number *</label>
                    <input
                      type="tel"
                      name="phone"
                      value={form.phone}
                      onChange={handleChange}
                      placeholder="+91 XXXXXXXXXX"
                      className="w-full bg-green-950/40 border border-green-700/30 rounded-xl px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-green-300 text-sm font-medium mb-1.5 block">Email</label>
                    <input
                      type="email"
                      name="email"
                      value={form.email}
                      onChange={handleChange}
                      placeholder="aapki@email.com"
                      className="w-full bg-green-950/40 border border-green-700/30 rounded-xl px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-500 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-green-300 text-sm font-medium mb-1.5 block">City / Mohalla</label>
                    <input
                      type="text"
                      name="city"
                      value={form.city}
                      onChange={handleChange}
                      placeholder="Kanpur / UP..."
                      className="w-full bg-green-950/40 border border-green-700/30 rounded-xl px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-500 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="text-green-300 text-sm font-medium mb-1.5 block">I Want to Volunteer As *</label>
                  <select
                    name="role"
                    value={form.role}
                    onChange={handleChange}
                    className="w-full bg-green-950/40 border border-green-700/30 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-green-500 transition-colors"
                    required
                  >
                    <option value="" className="bg-[#0a1f0e]">-- Apna role chuno --</option>
                    {roles.map(r => (
                      <option key={r} value={r} className="bg-[#0a1f0e]">{r}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="text-green-300 text-sm font-medium mb-1.5 block">Why do you want to join? (optional)</label>
                  <textarea
                    name="message"
                    value={form.message}
                    onChange={handleChange}
                    placeholder="Aap is mission mein kyun joinna chahte hain..."
                    rows={3}
                    className="w-full bg-green-950/40 border border-green-700/30 rounded-xl px-4 py-3 text-white placeholder-green-700 focus:outline-none focus:border-green-500 transition-colors resize-none"
                  />
                </div>

                <motion.button
                  whileHover={{ scale: 1.03 }}
                  whileTap={{ scale: 0.97 }}
                  type="submit"
                  className="w-full btn-primary py-4 text-lg font-bold"
                >
                  🌿 Register as Volunteer
                </motion.button>

                <p className="text-green-600 text-xs text-center">
                  By registering, you agree to join KANVANA's green mission with full commitment. 🌱
                </p>
              </form>
            </>
          ) : (
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              className="text-center py-12"
            >
              <div className="text-7xl mb-6">🌳</div>
              <h3 className="text-green-400 font-black text-3xl mb-4" style={{ fontFamily: 'Playfair Display, serif' }}>
                Welcome, Green Hero!
              </h3>
              <p className="text-white font-semibold text-lg mb-3">
                Thank you, {form.name}!
              </p>
              <p className="text-green-100/70 max-w-sm mx-auto mb-8">
                Aapka registration ho gaya hai. KANVANA team aapse jald hi contact karegi.
                Tab tak — <span className="text-green-400 font-semibold">apne aas paas ke logon ko bhi inspire karo.</span>
              </p>
              <motion.button
                whileHover={{ scale: 1.05 }}
                onClick={() => setSubmitted(false)}
                className="btn-outline"
              >
                Register Another Volunteer
              </motion.button>
            </motion.div>
          )}
        </motion.div>
      </div>
    </section>
  );
}
