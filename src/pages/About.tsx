import { motion } from 'motion/react';
import { Calendar, Award, BookOpen, GraduationCap } from 'lucide-react';

export default function About() {
  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="text-center mb-20"
      >
        <h1 className="text-4xl md:text-6xl font-bold mb-6">Professional Journey</h1>
        <p className="text-slate-400 max-w-2xl mx-auto text-lg">
          Bridging the gap between software development and operational excellence.
        </p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-start">
        <div className="space-y-12">
          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <Award className="text-brand-cyan" /> Executive Profile
            </h2>
            <div className="prose prose-invert text-slate-400">
              <p className="mb-4">
                I am a motivated and hardworking professional with a diverse background in IT operations and app development. 
                My career is defined by a commitment to accuracy, efficiency, and continuous learning.
              </p>
              <p>
                From handling high-volume logistics at Leopards Courier to contributing to national health initiatives 
                like the CDA Polio Program, I have consistently demonstrated my ability to adapt and excel in 
                challenging environments.
              </p>
            </div>
          </section>

          <section>
            <h2 className="text-2xl font-bold mb-6 flex items-center gap-3">
              <GraduationCap className="text-brand-cyan" /> Education
            </h2>
            <div className="space-y-6">
              <div className="p-6 bg-brand-deep/10 rounded-2xl border border-brand-muted/20">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold">Intermediate (12th Grade)</h3>
                  <span className="text-sm text-brand-teal px-2 py-1 bg-brand-teal/10 rounded">Completed</span>
                </div>
                <p className="text-slate-400">Successfully completed 12th grade with a focus on fundamental sciences and mathematics.</p>
              </div>
 
              <div className="p-6 bg-brand-muted/10 rounded-2xl border border-brand-muted/20">
                <div className="flex justify-between items-start mb-2">
                  <h3 className="text-lg font-bold">Ongoing Studies</h3>
                  <span className="text-sm text-brand-teal px-2 py-1 bg-brand-teal/10 rounded">Active</span>
                </div>
                <div className="flex flex-wrap gap-3 mt-4">
                  <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300">Information Technology</span>
                  <span className="px-3 py-1 bg-slate-800 rounded-full text-xs text-slate-300">Health Safety</span>
                </div>
              </div>
            </div>
          </section>
        </div>

        <div className="relative">
          <div className="sticky top-24 space-y-8">
            <div className="p-8 bg-slate-900 rounded-3xl border border-slate-800 shadow-2xl">
              <h3 className="text-xl font-bold mb-6">Personal Attributes</h3>
              <div className="space-y-6">
                {[
                  { label: "Smart Work & Problem Solving", val: 95 },
                  { label: "Operation Handling", val: 90 },
                  { label: "AI Tools Usage", val: 85 },
                  { label: "Accountant Skills", val: 80 }
                ].map((skill, idx) => (
                  <div key={idx} className="space-y-2">
                    <div className="flex justify-between text-sm">
                      <span className="text-slate-300">{skill.label}</span>
                      <span className="text-brand-cyan">{skill.val}%</span>
                    </div>
                    <div className="h-1.5 bg-slate-800 rounded-full overflow-hidden">
                      <motion.div 
                        initial={{ width: 0 }}
                        whileInView={{ width: `${skill.val}%` }}
                        transition={{ duration: 1, delay: idx * 0.1 }}
                        className="h-full bg-brand-teal"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="p-8 bg-slate-950 rounded-3xl border border-slate-800 border-dashed">
              <div className="flex items-center gap-4 mb-4">
                <BookOpen className="text-blue-500" />
                <h3 className="text-lg font-bold">Languages</h3>
              </div>
              <div className="flex gap-4">
                <span className="text-slate-400">English (Basic)</span>
                <span className="text-slate-400">Urdu</span>
                <span className="text-slate-400">Pashto</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
