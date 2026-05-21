import { useState, useCallback } from 'react';
import { useInView } from 'react-intersection-observer';
import { motion, AnimatePresence } from 'framer-motion';
import { useDropzone } from 'react-dropzone';
import toast, { Toaster } from 'react-hot-toast';

interface HeroPhoto {
  id: string;
  name: string;
  location: string;
  message: string;
  imageUrl: string;
  timestamp: Date;
}

const sampleHeroes: HeroPhoto[] = [
  {
    id: '1',
    name: 'Priya Sharma',
    location: 'Nankari, Kanpur',
    message: 'Aaj meine apne ghar ke bahar 3 ped lagaye! Bahut achha laga. 🌿',
    imageUrl: 'https://images.pexels.com/photos/7656732/pexels-photo-7656732.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    timestamp: new Date('2024-03-15'),
  },
  {
    id: '2',
    name: 'Rahul Verma',
    location: 'Civil Lines, Kanpur',
    message: 'School ke bachcho ke saath plantation drive — future ke liye ek kadam! 🌳',
    imageUrl: 'https://images.pexels.com/photos/28662952/pexels-photo-28662952.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    timestamp: new Date('2024-03-20'),
  },
  {
    id: '3',
    name: 'Sunita Devi',
    location: 'Kidwai Nagar, Kanpur',
    message: 'Hamare mohalle mein 10 ped lage aaj! Garmi se thodi rahat milegi. ❤️',
    imageUrl: 'https://images.pexels.com/photos/28662969/pexels-photo-28662969.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=400&w=400',
    timestamp: new Date('2024-04-01'),
  },
];

export default function GreenHeroesSection() {
  const { ref, inView } = useInView({ threshold: 0.1, triggerOnce: true });
  const [heroes, setHeroes] = useState<HeroPhoto[]>(sampleHeroes);
  const [showForm, setShowForm] = useState(false);
  const [preview, setPreview] = useState<string | null>(null);
  const [formData, setFormData] = useState({ name: '', location: '', message: '' });
  const [selectedHero, setSelectedHero] = useState<HeroPhoto | null>(null);

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setPreview(reader.result as string);
      reader.readAsDataURL(file);
    }
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: { 'image/*': [] },
    maxFiles: 1,
    maxSize: 5 * 1024 * 1024,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!preview || !formData.name || !formData.location) {
      toast.error('Please fill all fields and upload a photo!');
      return;
    }
    const newHero: HeroPhoto = {
      id: Date.now().toString(),
      name: formData.name,
      location: formData.location,
      message: formData.message || 'Ped lagao, garmi bhagao! 🌿',
      imageUrl: preview,
      timestamp: new Date(),
    };
    setHeroes(prev => [newHero, ...prev]);
    setShowForm(false);
    setPreview(null);
    setFormData({ name: '', location: '', message: '' });
    toast.success('🌱 You are now a KANVANA Green Hero! Thank you!', {
      duration: 4000,
      style: {
        background: '#14532d',
        color: '#bbf7d0',
        border: '1px solid #4ade80',
        fontFamily: 'Space Grotesk, sans-serif',
      },
    });
  };

  return (
    <section id="green-heroes" className="py-24 px-4 bg-[#0a1f0e] relative overflow-hidden">
      <Toaster position="top-center" />

      <div className="absolute top-0 left-0 right-0 h-px bg-gradient-to-r from-transparent via-green-500/50 to-transparent" />

      <div className="max-w-6xl mx-auto" ref={ref}>
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex justify-center mb-6"
        >
          <span className="text-green-400 text-xs font-bold tracking-widest uppercase bg-green-900/30 border border-green-700/30 px-5 py-2 rounded-full">
            📸 Community
          </span>
        </motion.div>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, delay: 0.1 }}
          className="text-center font-black text-white mb-4"
          style={{ fontFamily: 'Playfair Display, serif', fontSize: 'clamp(2rem, 5vw, 3.5rem)' }}
        >
          🏆 <span className="gradient-text">KANVANA Green Heroes</span>
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.2 }}
          className="text-center text-green-100/60 max-w-xl mx-auto mb-12"
        >
          Jo log ped lagate hain, woh heroes hain. Apni plantation photo share karo aur is green wall ka hissa bano!
        </motion.p>

        {/* Upload CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.7, delay: 0.3 }}
          className="flex justify-center mb-12"
        >
          <motion.button
            whileHover={{ scale: 1.05, boxShadow: '0 0 30px rgba(74,222,128,0.4)' }}
            whileTap={{ scale: 0.97 }}
            onClick={() => setShowForm(!showForm)}
            className="btn-primary px-8 py-4 text-base"
          >
            {showForm ? '✕ Cancel' : '📸 Share Your Plantation Photo'}
          </motion.button>
        </motion.div>

        {/* Upload Form */}
        <AnimatePresence>
          {showForm && (
            <motion.div
              initial={{ opacity: 0, height: 0, y: -20 }}
              animate={{ opacity: 1, height: 'auto', y: 0 }}
              exit={{ opacity: 0, height: 0, y: -20 }}
              transition={{ duration: 0.5 }}
              className="overflow-hidden mb-12"
            >
              <div className="glass rounded-3xl p-8 max-w-2xl mx-auto border border-green-500/20">
                <h3 className="text-white font-bold text-xl mb-6 text-center" style={{ fontFamily: 'Space Grotesk' }}>
                  🌱 Share Your Green Story
                </h3>

                {/* Dropzone */}
                <div
                  {...getRootProps()}
                  className={`upload-zone p-8 text-center mb-6 cursor-pointer ${isDragActive ? 'drag-over' : ''}`}
                >
                  <input {...getInputProps()} />
                  {preview ? (
                    <div className="relative">
                      <img src={preview} alt="Preview" className="w-full h-48 object-cover rounded-xl" />
                      <div className="absolute inset-0 bg-black/30 rounded-xl flex items-center justify-center">
                        <span className="text-white font-medium">Click to change photo</span>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="text-5xl mb-3">📸</div>
                      <p className="text-green-400 font-medium mb-1">
                        {isDragActive ? 'Drop your photo here!' : 'Drag & drop your plantation photo'}
                      </p>
                      <p className="text-green-300/50 text-sm">or click to browse • Max 5MB</p>
                    </>
                  )}
                </div>

                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="text-green-300 text-sm font-medium mb-1 block">Your Name *</label>
                    <input
                      type="text"
                      placeholder="Aapka naam..."
                      value={formData.name}
                      onChange={(e) => setFormData(p => ({ ...p, name: e.target.value }))}
                      className="w-full bg-green-950/30 border border-green-700/30 rounded-xl px-4 py-3 text-white placeholder-green-600 focus:outline-none focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-green-300 text-sm font-medium mb-1 block">Location *</label>
                    <input
                      type="text"
                      placeholder="Aapka mohalla / sheher..."
                      value={formData.location}
                      onChange={(e) => setFormData(p => ({ ...p, location: e.target.value }))}
                      className="w-full bg-green-950/30 border border-green-700/30 rounded-xl px-4 py-3 text-white placeholder-green-600 focus:outline-none focus:border-green-500 transition-colors"
                      required
                    />
                  </div>
                  <div>
                    <label className="text-green-300 text-sm font-medium mb-1 block">Your Message (optional)</label>
                    <textarea
                      placeholder="Kuch likho is green journey ke baare mein..."
                      value={formData.message}
                      onChange={(e) => setFormData(p => ({ ...p, message: e.target.value }))}
                      rows={3}
                      className="w-full bg-green-950/30 border border-green-700/30 rounded-xl px-4 py-3 text-white placeholder-green-600 focus:outline-none focus:border-green-500 transition-colors resize-none"
                    />
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    type="submit"
                    className="w-full btn-primary py-4 text-base"
                  >
                    🌟 Share & Become a Green Hero
                  </motion.button>
                </form>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Gallery Wall */}
        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          {heroes.map((hero, i) => (
            <motion.div
              key={hero.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: i * 0.1 }}
              whileHover={{ scale: 1.02, y: -4 }}
              onClick={() => setSelectedHero(hero)}
              className="break-inside-avoid glass rounded-2xl overflow-hidden border border-green-500/15 cursor-pointer card-hover mb-6"
            >
              <div className="relative overflow-hidden">
                <img
                  src={hero.imageUrl}
                  alt={`${hero.name} plantation`}
                  className="w-full h-52 object-cover hover:scale-105 transition-transform duration-500"
                  loading="lazy"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
                <div className="absolute top-3 right-3">
                  <span className="bg-green-600/90 backdrop-blur text-white text-xs px-3 py-1 rounded-full font-medium">
                    🌱 Green Hero
                  </span>
                </div>
              </div>
              <div className="p-5">
                <div className="flex items-start gap-3 mb-3">
                  <div className="w-9 h-9 rounded-full bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center text-sm font-bold text-white shrink-0">
                    {hero.name.charAt(0)}
                  </div>
                  <div>
                    <p className="text-white font-bold text-sm">{hero.name}</p>
                    <p className="text-green-400 text-xs">📍 {hero.location}</p>
                  </div>
                </div>
                <p className="text-green-100/70 text-sm leading-relaxed italic">"{hero.message}"</p>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Hero Modal */}
        <AnimatePresence>
          {selectedHero && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setSelectedHero(null)}
              className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4"
            >
              <motion.div
                initial={{ scale: 0.9, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.9, opacity: 0 }}
                onClick={(e) => e.stopPropagation()}
                className="glass-dark rounded-3xl overflow-hidden max-w-lg w-full border border-green-500/20"
              >
                <img
                  src={selectedHero.imageUrl}
                  alt={selectedHero.name}
                  className="w-full h-72 object-cover"
                />
                <div className="p-6">
                  <div className="flex items-center gap-3 mb-4">
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-green-400 to-green-700 flex items-center justify-center text-xl font-bold text-white">
                      {selectedHero.name.charAt(0)}
                    </div>
                    <div>
                      <p className="text-white font-bold">{selectedHero.name}</p>
                      <p className="text-green-400 text-sm">📍 {selectedHero.location}</p>
                    </div>
                    <span className="ml-auto bg-green-600/20 text-green-400 text-xs px-3 py-1 rounded-full border border-green-500/30">
                      🏆 Green Hero
                    </span>
                  </div>
                  <p className="text-green-100/80 italic">"{selectedHero.message}"</p>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
