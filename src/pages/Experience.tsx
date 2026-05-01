import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { Briefcase, Calendar, CheckCircle2 } from 'lucide-react';

export default function Experience() {
  const [experiences, setExperiences] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const q = query(collection(db, 'experience'), orderBy('order', 'asc'));
        const querySnapshot = await getDocs(q);
        setExperiences(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Work Experience</h1>
        <p className="text-slate-400 text-lg">A timeline of my professional journey and field expertise.</p>
      </motion.div>

      {loading ? (
        <div className="space-y-12">
          {[1, 2, 3].map(i => (
            <div key={i} className="h-40 bg-slate-900 border border-slate-800 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : experiences.length > 0 ? (
        <div className="relative border-l-2 border-slate-800 ml-4 md:ml-8 pl-8 md:pl-12 space-y-16">
          {experiences.map((exp, idx) => (
            <motion.div
              layout
              key={exp.id}
              initial={{ opacity: 0, x: -50, scale: 0.95 }}
              whileInView={{ opacity: 1, x: 0, scale: 1 }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              viewport={{ once: true }}
              className="relative"
            >
              <div className="absolute -left-[41px] md:-left-[57px] top-0 p-2 bg-brand-cyan rounded-full border-4 border-slate-950 text-slate-950 shadow-[0_0_20px_rgba(56,189,248,0.5)] z-10 transition-transform group-hover:scale-110">
                <Briefcase size={16} />
              </div>
              
              <div className="glass-card rounded-[2.5rem] p-10 border border-white/5 shadow-2xl hover:border-brand-cyan/20 transition-all duration-500 hover:translate-x-3 group relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-brand-cyan/5 blur-3xl rounded-full translate-x-16 -translate-y-16" />
                
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
                  <div>
                    <h3 className="text-3xl font-black text-white tracking-tighter mb-1">{exp.role}</h3>
                    <p className="text-brand-cyan font-black text-xs tracking-[0.2em] uppercase opacity-80">{exp.company}</p>
                  </div>
                  <div className="flex items-center gap-2 text-[10px] font-black text-slate-400 bg-white/5 px-5 py-2.5 rounded-full border border-white/5 tracking-widest uppercase">
                    <Calendar size={12} /> {exp.duration}
                  </div>
                </div>
                
                <ul className="space-y-4">
                  {exp.description?.map((point: string, pIdx: number) => (
                    <li key={pIdx} className="flex gap-4 text-slate-400 text-base leading-relaxed font-light">
                      <CheckCircle2 size={20} className="text-brand-teal shrink-0 mt-0.5 opacity-60" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-20 text-center bg-slate-900/30 rounded-3xl border border-slate-800">
          <p className="text-slate-500 italic mb-4 italic">No experience records found.</p>
          <p className="text-slate-400">Populate your history from Leopards Courier, CDA Polio Program, and more via Admin CMS.</p>
        </div>
      )}
    </div>
  );
}
