import { motion } from 'motion/react';
import { db } from '../lib/firebase';
import { collection, query, orderBy, getDocs } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { ExternalLink, Github, ZoomIn } from 'lucide-react';

export default function Projects() {
  const [projects, setProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const q = query(collection(db, 'projects'), orderBy('order', 'asc'));
        const querySnapshot = await getDocs(q);
        setProjects(querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (error) {
        console.error("Error:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-16"
      >
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Portfolio Gallery</h1>
        <p className="text-slate-400 text-lg">A collection of web and mobile application prototypes.</p>
      </motion.div>

      {loading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {[1, 2, 3, 4].map(i => (
            <div key={i} className="h-[400px] bg-slate-900 border border-slate-800 rounded-3xl animate-pulse" />
          ))}
        </div>
      ) : projects.length > 0 ? (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project, idx) => (
            <motion.div
              layout
              key={project.id}
              initial={{ opacity: 0, y: 30, rotateX: 10 }}
              whileInView={{ opacity: 1, y: 0, rotateX: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1, duration: 0.8 }}
              whileHover={{ y: -10 }}
              className="group relative bg-slate-900 border border-white/5 rounded-[2.5rem] overflow-hidden shadow-2xl hover:border-brand-cyan/30 transition-all duration-500 perspective-1000"
            >
              <div className="relative aspect-[16/10] overflow-hidden">
                <div className="absolute inset-0 bg-brand-deep/20 group-hover:bg-transparent transition-all z-10" />
                <img 
                  src={project.imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000'} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-slate-950/80 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center gap-6 z-20">
                  {project.liveLink && (
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.liveLink} 
                      target="_blank" 
                      className="p-4 bg-brand-cyan rounded-2xl text-slate-950 hover:bg-brand-teal transition-all shadow-xl"
                    >
                      <ExternalLink size={24} />
                    </motion.a>
                  )}
                  {project.githubLink && (
                    <motion.a 
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      href={project.githubLink} 
                      target="_blank" 
                      className="p-4 glass-card rounded-2xl text-white hover:bg-white/10 transition-all border border-white/20"
                    >
                      <Github size={24} />
                    </motion.a>
                  )}
                </div>
              </div>
              
              <div className="p-10">
                <div className="flex justify-between items-start mb-6">
                  <h3 className="text-3xl font-black tracking-tight group-hover:text-brand-teal transition-colors text-white">{project.title}</h3>
                </div>
                <p className="text-slate-400 leading-relaxed mb-8 font-light line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-2">
                  {project.techStack?.map((tech: string) => (
                    <span key={tech} className="px-3 py-1 bg-brand-deep/30 text-brand-cyan rounded-lg text-[10px] font-black tracking-widest border border-white/5 uppercase">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="py-32 text-center border-2 border-dashed border-brand-muted/30 bg-brand-deep/5 rounded-3xl">
          <p className="text-slate-500 mb-6">Explore demo projects like NexEarn, GlowWallet, and more.</p>
          <a href="/admin" className="px-6 py-3 bg-brand-deep/10 text-brand-teal rounded-full border border-brand-teal/20 hover:bg-brand-deep/20">
            Click to Populate Database
          </a>
        </div>
      )}
    </div>
  );
}
