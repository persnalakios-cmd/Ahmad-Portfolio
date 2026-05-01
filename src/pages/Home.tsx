import { motion } from 'motion/react';
import Typewriter from '../components/ui/Typewriter';
import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, query, orderBy, limit, getDocs } from 'firebase/firestore';
import { useEffect, useState } from 'react';
import { ArrowRight, Code, Database, Layout, Smartphone, Briefcase, Plus } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Home() {
  const [featuredProjects, setFeaturedProjects] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchData() {
      try {
        const q = query(collection(db, 'projects'), orderBy('order', 'asc'), limit(3));
        const querySnapshot = await getDocs(q);
        const projects = querySnapshot.docs.map(doc => ({ id: doc.id, ...doc.data() }));
        setFeaturedProjects(projects);
      } catch (error) {
        console.error("Error fetching projects:", error);
      } finally {
        setLoading(false);
      }
    }
    fetchData();
  }, []);

  return (
    <div className="space-y-32 pb-32">
      {/* Hero Section */}
      <section className="relative min-h-[90vh] flex items-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <div className="absolute top-1/4 -left-1/4 w-96 h-96 bg-brand-deep/30 rounded-full blur-[120px]" />
          <div className="absolute bottom-1/4 -right-1/4 w-96 h-96 bg-brand-muted/20 rounded-full blur-[120px]" />
        </div>

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 w-full">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              <h1 className="text-6xl md:text-8xl font-black tracking-tighter mb-6 leading-[0.9] text-white">
                AHMAD <br /> 
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-brand-cyan via-brand-teal to-blue-400">KHAN</span>
              </h1>
              <div className="text-xl md:text-2xl font-medium text-slate-400 mb-8 flex items-center gap-3">
                <span className="w-12 h-[1px] bg-brand-cyan" />
                <Typewriter words={['Full-Stack Developer', 'App Architect', 'Operations Lead', 'Professional Expert']} />
              </div>
              <p className="text-slate-400 text-lg max-w-xl mb-10 leading-relaxed font-light">
                Crafting high-performance digital experiences with <span className="text-brand-teal font-medium">Kodular</span>, 
                <span className="text-brand-cyan font-medium"> React</span>, and <span className="text-white font-medium"> Firebase</span>. 
                Bridging innovation with professional reliability.
              </p>
              <div className="flex flex-wrap gap-4">
                <Link to="/projects">
                  <motion.button
                    whileHover={{ scale: 1.05, translateY: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-5 bg-brand-cyan text-slate-950 rounded-2xl font-black flex items-center gap-2 transition-all shadow-[0_0_30px_rgba(56,189,248,0.2)] hover:shadow-[0_0_40px_rgba(56,189,248,0.4)]"
                  >
                    View Projects <ArrowRight size={20} />
                  </motion.button>
                </Link>
                <Link to="/contact">
                  <motion.button
                    whileHover={{ scale: 1.05, translateY: -5 }}
                    whileTap={{ scale: 0.95 }}
                    className="px-10 py-5 glass-card text-white rounded-2xl font-bold flex items-center gap-2 hover:bg-white/5 transition-all"
                  >
                    Contact Me
                  </motion.button>
                </Link>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, rotateY: 30, rotateX: 10, scale: 0.9 }}
              animate={{ opacity: 1, rotateY: 0, rotateX: 0, scale: 1 }}
              transition={{ duration: 1.5, ease: "easeOut" }}
              className="relative justify-self-center lg:justify-self-end perspective-1000 group"
            >
              <div className="w-72 h-80 md:w-[420px] md:h-[540px] rounded-[2.5rem] overflow-hidden group-hover:rotate-y-12 transition-all duration-700 preserve-3d shadow-[0_50px_80px_-20px_rgba(0,0,0,0.5)]">
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-80 z-10" />
                <img 
                  src="input_file_0.png" 
                  alt="Ahmad Khan" 
                  className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-1000 scale-105 group-hover:scale-110"
                />
              </div>
              
              {/* Floating 3D elements */}
              <motion.div 
                animate={{ y: [0, -20, 0], rotate: [0, 10, 0] }}
                transition={{ duration: 5, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-12 -right-12 w-32 h-32 glass-card rounded-3xl z-20 flex items-center justify-center shadow-2xl"
              >
                <Code className="text-brand-cyan" size={48} />
              </motion.div>
              
              <motion.div 
                animate={{ y: [0, 25, 0], rotate: [0, -15, 0] }}
                transition={{ duration: 6, repeat: Infinity, ease: "easeInOut", delay: 1 }}
                className="absolute -bottom-16 -left-12 w-28 h-28 glass-card rounded-3xl z-20 flex items-center justify-center shadow-2xl"
              >
                <Smartphone className="text-brand-teal" size={40} />
              </motion.div>

              <div className="absolute inset-0 bg-brand-cyan/20 blur-[150px] rounded-full -z-10 animate-pulse" />
            </motion.div>
          </div>
        </div>
      </section>

      {/* Profile Summary */}
      <section className="bg-brand-deep/10 py-24 border-y border-brand-muted/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="grid grid-cols-2 gap-4"
            >
              <div className="p-8 bg-brand-deep/20 rounded-2xl border border-brand-muted/30 flex flex-col items-center text-center">
                <Layout className="text-brand-cyan mb-4" size={32} />
                <h3 className="font-bold text-white mb-2">Web Dev</h3>
                <p className="text-xs text-slate-500 italic">Custom Solutions</p>
              </div>
              <div className="p-8 bg-brand-deep/20 rounded-2xl border border-brand-muted/30 flex flex-col items-center text-center mt-8">
                <Smartphone className="text-brand-teal mb-4" size={32} />
                <h3 className="font-bold text-white mb-2">App Dev</h3>
                <p className="text-xs text-slate-500 italic">Kodular Expert</p>
              </div>
              <div className="p-8 bg-brand-deep/20 rounded-2xl border border-brand-muted/30 flex flex-col items-center text-center -mt-8">
                <Database className="text-brand-cyan mb-4" size={32} />
                <h3 className="font-bold text-white mb-2">Firebase</h3>
                <p className="text-xs text-slate-500 italic">Real-time DB</p>
              </div>
              <div className="p-8 bg-brand-deep/20 rounded-2xl border border-brand-muted/30 flex flex-col items-center text-center">
                <Briefcase className="text-brand-teal mb-4" size={32} />
                <h3 className="font-bold text-white mb-2">Operations</h3>
                <p className="text-xs text-slate-500 italic">Logistics Lead</p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
            >
              <h2 className="text-4xl font-bold mb-8 flex items-center gap-3">
                <Plus className="text-brand-teal" /> Professional Profile
              </h2>
              <p className="text-slate-400 text-lg leading-relaxed mb-6">
                Motivated and hardworking individual seeking a suitable position to utilize 
                my skills in computer operations, web and app development, and health safety.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="w-2 h-2 bg-brand-cyan rounded-full" />
                  <span>Expertise in IT & Health Safety</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="w-2 h-2 bg-brand-cyan rounded-full" />
                  <span>Operation handling for high-volume logistics</span>
                </div>
                <div className="flex items-center gap-4 text-slate-300">
                  <div className="w-2 h-2 bg-brand-cyan rounded-full" />
                  <span>Accountant skills & Data Entry proficiency</span>
                </div>
              </div>
              <Link to="/about">
                <button className="mt-10 text-brand-cyan font-medium hover:underline flex items-center gap-2">
                  Read more about my journey <ArrowRight size={16} />
                </button>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Featured Projects */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-end justify-between mb-12">
          <div>
            <h2 className="text-4xl font-bold mb-4">Featured Work</h2>
            <p className="text-slate-400">Some of my most impactful projects</p>
          </div>
          <Link to="/projects" className="hidden sm:flex items-center gap-2 text-slate-400 hover:text-white transition-colors">
            View Gallery <ArrowRight size={18} />
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {loading ? (
            [1, 2, 3].map(i => (
              <div key={i} className="h-80 bg-slate-900 animate-pulse rounded-2xl" />
            ))
          ) : featuredProjects.length > 0 ? (
            featuredProjects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.1 }}
                viewport={{ once: true }}
                className="group relative overflow-hidden rounded-2xl bg-slate-900 border border-slate-800"
              >
                <div className="aspect-video overflow-hidden">
                  <img 
                    src={project.imageUrl || 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=1000'} 
                    alt={project.title} 
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-110 transition-all duration-500"
                  />
                </div>
                <div className="p-6">
                  <h3 className="text-xl font-bold mb-2 group-hover:text-brand-teal transition-colors">{project.title}</h3>
                  <p className="text-slate-400 text-sm line-clamp-2 mb-4">{project.description}</p>
                  <div className="flex gap-2 flex-wrap">
                    {project.techStack?.slice(0, 3).map((tech: string) => (
                      <span key={tech} className="px-2 py-1 bg-brand-deep/30 text-brand-cyan rounded text-xs border border-brand-muted/20">{tech}</span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))
          ) : (
            <div className="col-span-full py-20 text-center border-2 border-dashed border-slate-800 rounded-3xl">
              <Code className="mx-auto text-slate-700 mb-4" size={48} />
              <p className="text-slate-500">Go to Admin to add your first projects!</p>
              <Link to="/admin" className="text-brand-cyan mt-4 inline-block hover:underline">Add Project Now</Link>
            </div>
          )}
        </div>
      </section>
    </div>
  );
}
