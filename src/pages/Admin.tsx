import { useState, useEffect } from 'react';
import { auth, db } from '../lib/firebase';
import { signInWithPopup, GoogleAuthProvider, signOut, onAuthStateChanged, User } from 'firebase/auth';
import { collection, addDoc, getDocs, deleteDoc, doc, updateDoc, query, orderBy } from 'firebase/firestore';
import { motion, AnimatePresence } from 'motion/react';
import { Plus, Trash2, Edit2, Save, X, LogIn, LogOut, Loader2, Image, Link as LinkIcon, Database, Briefcase, Award } from 'lucide-react';
import { cn } from '@/src/lib/utils';

type Tab = 'projects' | 'experience' | 'skills' | 'profile' | 'messages';

export default function Admin() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<Tab>('projects');
  
  // Data states
  const [projects, setProjects] = useState<any[]>([]);
  const [experience, setExperience] = useState<any[]>([]);
  const [skills, setSkills] = useState<any[]>([]);
  const [profile, setProfile] = useState<any>({});
  const [messages, setMessages] = useState<any[]>([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
      if (u && u.email === 'persnal.ak.ios@gmail.com') {
        fetchData();
      }
    });
    return () => unsubscribe();
  }, []);

  const fetchData = async () => {
    const pSnap = await getDocs(query(collection(db, 'projects'), orderBy('order', 'asc')));
    setProjects(pSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    
    const eSnap = await getDocs(query(collection(db, 'experience'), orderBy('order', 'asc')));
    setExperience(eSnap.docs.map(d => ({ id: d.id, ...d.data() })));
    
    const sSnap = await getDocs(query(collection(db, 'skills'), orderBy('order', 'asc')));
    setSkills(sSnap.docs.map(d => ({ id: d.id, ...d.data() })));

    const profSnap = await getDocs(collection(db, 'profile'));
    if (!profSnap.empty) {
      setProfile({ id: profSnap.docs[0].id, ...profSnap.docs[0].data() });
    }

    const mSnap = await getDocs(query(collection(db, 'messages'), orderBy('createdAt', 'desc')));
    setMessages(mSnap.docs.map(d => ({ id: d.id, ...d.data() })));
  };

  const seedCVData = async () => {
    if (!confirm('This will add all items from your CV to the database. Continue?')) return;
    
    // Skills
    const cvSkills = [
      { category: 'Technical', name: 'Web Developer', proficiency: 90, order: 1, description: 'Creating and maintaining websites.' },
      { category: 'Technical', name: 'Simple App Developer', proficiency: 85, order: 2, description: 'Designing and building basic mobile applications.' },
      { category: 'Technical', name: 'AI Tools Usage', proficiency: 95, order: 3, description: 'Leveraging artificial intelligence tools for productivity and tasks.' },
      { category: 'IT', name: 'Computer Operator', proficiency: 95, order: 4, description: 'Proficient in general computer systems and operations.' },
      { category: 'IT', name: 'MS Word & Excel', proficiency: 90, order: 5, description: 'Advanced document formatting and spreadsheet management.' },
      { category: 'Professional', name: 'Accountant Skills', proficiency: 80, order: 6, description: 'Basic accounting and financial record-keeping.' },
      { category: 'Professional', name: 'Data Entry', proficiency: 95, order: 7, description: 'Accurate and efficient digital record management.' },
      { category: 'Professional', name: 'Operation Handling', proficiency: 90, order: 8, description: 'Managing logistics, sorting, and dispatching workflows.' },
      { category: 'Professional', name: 'Smart Work & Problem Solving', proficiency: 98, order: 9, description: 'Finding efficient solutions to complex tasks.' },
      { category: 'Field & Safety', name: 'Health Safety Knowledge', proficiency: 90, order: 10, description: 'Understanding of safety protocols and workplace hazards.' },
      { category: 'Field & Safety', name: 'Sales & Order Booking', proficiency: 85, order: 11, description: 'Direct retail market engagement and customer relationship management.' },
      { category: 'Field & Safety', name: 'Public Health Outreach', proficiency: 90, order: 12, description: 'Frontline experience in community health and awareness.' }
    ];

    // Experience
    const cvExp = [
      { 
        company: 'Leopards Courier Service', 
        role: 'Assistant Operations', 
        duration: '3 Months (Continued)', 
        order: 1,
        description: [
          'Managing parcel arrival, clearance, sorting, dispatching, and logistics coordination.'
        ]
      },
      { 
        company: 'CDA Polio Program', 
        role: 'Health Protector', 
        duration: '1.3 Years (Continuing)', 
        order: 2,
        description: [
          'Delivering vaccinations door-to-door, spreading health awareness, and maintaining vaccination data.'
        ]
      },
      { 
        company: 'Retail Markets', 
        role: 'Salesman & Order Booker', 
        duration: '1 Year', 
        order: 3,
        description: [
          'Promoting products to retail markets, building customer relations, and managing daily order records.'
        ]
      },
      { 
        company: 'Attack Petrol Pump', 
        role: 'Filler', 
        duration: '1 Year', 
        order: 4,
        description: [
          'Fuel filling, customer assistance, cash handling, and maintaining station operations.'
        ]
      },
      { 
        company: 'Nimko Factory', 
        role: 'Packing Staff', 
        duration: '2 Months', 
        order: 5,
        description: [
          'Quality-controlled packaging of snacks in a fast-paced production environment.'
        ]
      }
    ];

    try {
      for(const s of cvSkills) await addDoc(collection(db, 'skills'), s);
      for(const e of cvExp) await addDoc(collection(db, 'experience'), e);
      alert('Updated CV Data seeded successfully!');
      fetchData();
    } catch (e) {
      alert('Error seeding data');
    }
  };

  const login = async () => {
    const provider = new GoogleAuthProvider();
    await signInWithPopup(auth, provider);
  };

  const logout = () => signOut(auth);

  if (loading) return (
    <div className="h-[60vh] flex items-center justify-center">
      <Loader2 className="animate-spin text-blue-500" size={48} />
    </div>
  );

  if (!user || user.email !== 'persnal.ak.ios@gmail.com') {
    return (
      <div className="max-w-md mx-auto py-32 text-center">
        <Database size={64} className="mx-auto text-slate-800 mb-8" />
        <h1 className="text-3xl font-bold mb-4">CMS Access denied</h1>
        <p className="text-slate-400 mb-8">This area is for Ahmad Khan's personal use only.</p>
        {!user ? (
          <button onClick={login} className="flex items-center gap-2 mx-auto px-8 py-3 bg-white text-black font-bold rounded-xl hover:bg-slate-200 transition-colors">
            <LogIn size={20} /> Sign in as Admin
          </button>
        ) : (
          <button onClick={logout} className="text-red-500 hover:underline">Sign into a different account</button>
        )}
      </div>
    );
  }

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <div className="flex flex-col md:flex-row md:items-center justify-between mb-12 gap-6">
        <div>
          <h1 className="text-3xl font-bold flex items-center gap-3">
            Admin Dashboard <span className="text-sm font-normal text-slate-500 bg-slate-900 px-3 py-1 rounded-full">CMS v1.1</span>
          </h1>
          <p className="text-slate-400">Welcome back, Ahmad. Manage your portfolio content here.</p>
        </div>
        <div className="flex gap-4">
          <button onClick={seedCVData} className="px-4 py-2 bg-emerald-600/10 text-emerald-500 border border-emerald-500/20 rounded-lg hover:bg-emerald-600/20 transition-all font-medium">
            Seed from CV
          </button>
          <button onClick={logout} className="flex items-center gap-2 px-4 py-2 bg-slate-900 text-slate-400 rounded-lg hover:text-white transition-colors">
            <LogOut size={18} /> Logout
          </button>
        </div>
      </div>

      <div className="flex gap-4 mb-8 overflow-x-auto pb-2">
        {(['projects', 'experience', 'skills', 'profile', 'messages'] as Tab[]).map(tab => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            className={cn(
              "px-6 py-2 rounded-full font-medium transition-all whitespace-nowrap capitalize",
              activeTab === tab ? "bg-blue-600 text-white" : "bg-slate-900 text-slate-400 hover:bg-slate-800"
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      <AnimatePresence mode="wait">
        {activeTab === 'projects' && (
          <motion.div key="p" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <ProjectManager projects={projects} onUpdate={fetchData} />
          </motion.div>
        )}
        {activeTab === 'experience' && (
          <motion.div key="e" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <ExperienceManager experience={experience} onUpdate={fetchData} />
          </motion.div>
        )}
        {activeTab === 'skills' && (
          <motion.div key="s" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <SkillManager skills={skills} onUpdate={fetchData} />
          </motion.div>
        )}
        {activeTab === 'profile' && (
          <motion.div key="prof" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <ProfileManager profile={profile} onUpdate={fetchData} />
          </motion.div>
        )}
        {activeTab === 'messages' && (
          <motion.div key="msg" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }}>
            <MessageManager messages={messages} onUpdate={fetchData} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// Subcomponents for CMS
function ProjectManager({ projects, onUpdate }: { projects: any[], onUpdate: () => void }) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    title: '', description: '', imageUrl: '', githubLink: '', liveLink: '', techStack: '', order: projects.length
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'projects'), {
      ...formData,
      techStack: formData.techStack.split(',').map(s => s.trim()),
      order: Number(formData.order)
    });
    setIsAdding(false);
    onUpdate();
  };

  const remove = async (id: string) => {
    if (confirm('Delete this project?')) {
      await deleteDoc(doc(db, 'projects', id));
      onUpdate();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Project List ({projects.length})</h2>
        <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg text-sm font-bold">
          <Plus size={18} /> New Project
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input required placeholder="Title" value={formData.title} onChange={e => setFormData({...formData, title: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800" />
            <input placeholder="Image URL" value={formData.imageUrl} onChange={e => setFormData({...formData, imageUrl: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800" />
            <input placeholder="GitHub Link" value={formData.githubLink} onChange={e => setFormData({...formData, githubLink: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800" />
            <input placeholder="Live Link" value={formData.liveLink} onChange={e => setFormData({...formData, liveLink: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800" />
          </div>
          <textarea required placeholder="Description" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full h-32 border border-slate-800" />
          <input placeholder="Tech Stack (comma separated: React, Firebase, etc)" value={formData.techStack} onChange={e => setFormData({...formData, techStack: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800" />
          <div className="flex justify-end gap-4">
            <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400">Cancel</button>
            <button type="submit" className="bg-blue-600 px-6 py-2 rounded-lg font-bold">Save Project</button>
          </div>
        </form>
      )}

      <div className="grid grid-cols-1 gap-4">
        {projects.map(p => (
          <div key={p.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex items-center justify-between">
            <div className="flex items-center gap-4">
              <img src={p.imageUrl || 'https://via.placeholder.com/150'} className="w-12 h-12 rounded object-cover" />
              <div>
                <h3 className="font-bold">{p.title}</h3>
                <p className="text-xs text-slate-500">Order: {p.order}</p>
              </div>
            </div>
            <button onClick={() => remove(p.id)} className="text-slate-600 hover:text-red-500 p-2">
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ExperienceManager({ experience, onUpdate }: { experience: any[], onUpdate: () => void }) {
  const [isAdding, setIsAdding] = useState(false);
  const [formData, setFormData] = useState({
    company: '', role: '', duration: '', description: '', order: experience.length
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'experience'), {
      ...formData,
      description: formData.description.split('\n').filter(s => s.trim()),
      order: Number(formData.order)
    });
    setIsAdding(false);
    onUpdate();
  };

  const remove = async (id: string) => {
    if (confirm('Delete this entry?')) {
      await deleteDoc(doc(db, 'experience', id));
      onUpdate();
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <h2 className="text-xl font-bold">Career Timeline</h2>
        <button onClick={() => setIsAdding(true)} className="flex items-center gap-2 bg-blue-600 px-4 py-2 rounded-lg text-sm font-bold">
          <Plus size={18} /> New Record
        </button>
      </div>

      {isAdding && (
        <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <input required placeholder="Company" value={formData.company} onChange={e => setFormData({...formData, company: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800" />
            <input required placeholder="Role" value={formData.role} onChange={e => setFormData({...formData, role: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800" />
            <input required placeholder="Duration (e.g. 2023 - Present)" value={formData.duration} onChange={e => setFormData({...formData, duration: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800" />
          </div>
          <textarea required placeholder="Job description points (one per line)" value={formData.description} onChange={e => setFormData({...formData, description: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full h-32 border border-slate-800" />
          <div className="flex justify-end gap-4">
            <button type="button" onClick={() => setIsAdding(false)} className="text-slate-400">Cancel</button>
            <button type="submit" className="bg-blue-600 px-6 py-2 rounded-lg font-bold">Add to Timeline</button>
          </div>
        </form>
      )}

      <div className="space-y-4">
        {experience.map(e => (
          <div key={e.id} className="bg-slate-900 border border-slate-800 p-6 rounded-xl flex items-center justify-between">
            <div>
              <h3 className="font-bold">{e.role} @ {e.company}</h3>
              <p className="text-sm text-slate-500">{e.duration}</p>
            </div>
            <button onClick={() => remove(e.id)} className="text-slate-600 hover:text-red-500 p-2">
              <Trash2 size={20} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function SkillManager({ skills, onUpdate }: { skills: any[], onUpdate: () => void }) {
  const [formData, setFormData] = useState({ category: '', name: '', proficiency: 80, order: skills.length });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    await addDoc(collection(db, 'skills'), { ...formData, order: Number(formData.order) });
    onUpdate();
  };

  const remove = async (id: string) => {
    await deleteDoc(doc(db, 'skills', id));
    onUpdate();
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold">Skill Matrix</h2>
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-6 rounded-xl grid grid-cols-1 md:grid-cols-4 gap-4 items-end">
        <div>
          <label className="text-xs text-slate-500 mb-1 block">Category</label>
          <input placeholder="IT/Operations" value={formData.category} onChange={e => setFormData({...formData, category: e.target.value})} className="bg-slate-950 p-2 rounded w-full border border-slate-800" />
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-1 block">Skill Name</label>
          <input placeholder="React" value={formData.name} onChange={e => setFormData({...formData, name: e.target.value})} className="bg-slate-950 p-2 rounded w-full border border-slate-800" />
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-1 block">Proficiency %</label>
          <input type="number" value={formData.proficiency} onChange={e => setFormData({...formData, proficiency: Number(e.target.value)})} className="bg-slate-950 p-2 rounded w-full border border-slate-800" />
        </div>
        <button type="submit" className="bg-blue-600 py-2 rounded font-bold">Add Skill</button>
      </form>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {skills.map(s => (
          <div key={s.id} className="bg-slate-900 border border-slate-800 p-4 rounded-xl flex justify-between items-center group">
            <div>
              <p className="text-xs text-slate-500">{s.category}</p>
              <h4 className="font-bold">{s.name}</h4>
              <p className="text-blue-500 text-sm">{s.proficiency}%</p>
            </div>
            <button onClick={() => remove(s.id)} className="opacity-0 group-hover:opacity-100 text-red-500 transition-opacity">
              <X size={16} />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

function ProfileManager({ profile, onUpdate }: { profile: any, onUpdate: () => void }) {
  const [formData, setFormData] = useState(profile || { name: 'Ahmad Khan', tagline: 'Computer Experts', bio: '', email: 'persnal.ak.ios@gmail.com', phone: '+92319-9718403', location: 'Islamabad' });

  useEffect(() => {
    if (profile && Object.keys(profile).length > 0) {
      setFormData(profile);
    }
  }, [profile]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      if (profile?.id) {
        await updateDoc(doc(db, 'profile', profile.id), formData);
      } else {
        await addDoc(collection(db, 'profile'), formData);
      }
      onUpdate();
      alert('Profile updated successfully');
    } catch (error) {
      console.error("Error updating profile:", error);
      alert('Error updating profile');
    }
  };

  return (
    <div className="space-y-6 max-w-2xl">
      <h2 className="text-xl font-bold">Global Profile Settings</h2>
      <form onSubmit={handleSubmit} className="bg-slate-900 border border-slate-800 p-8 rounded-2xl space-y-4 shadow-2xl">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Full Name</label>
            <input value={formData.name || ''} onChange={e => setFormData({...formData, name: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800 text-white focus:border-blue-500 outline-none transition-colors" />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Tagline</label>
            <input value={formData.tagline || ''} onChange={e => setFormData({...formData, tagline: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800 text-white focus:border-blue-500 outline-none transition-colors" />
          </div>
        </div>
        <div>
          <label className="text-xs text-slate-500 mb-1 block">Bio Summary</label>
          <textarea value={formData.bio || ''} onChange={e => setFormData({...formData, bio: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full h-32 border border-slate-800 text-white focus:border-blue-500 outline-none transition-colors" />
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Email</label>
            <input value={formData.email || ''} onChange={e => setFormData({...formData, email: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800 text-white focus:border-blue-500 outline-none transition-colors" />
          </div>
          <div>
            <label className="text-xs text-slate-500 mb-1 block">Phone</label>
            <input value={formData.phone || ''} onChange={e => setFormData({...formData, phone: e.target.value})} className="bg-slate-950 p-3 rounded-lg w-full border border-slate-800 text-white focus:border-blue-500 outline-none transition-colors" />
          </div>
        </div>
        <button type="submit" className="bg-blue-600 hover:bg-blue-700 px-8 py-3 rounded-lg font-bold w-full transition-colors">
          Update Profile Information
        </button>
      </form>
    </div>
  );
}

function MessageManager({ messages, onUpdate }: { messages: any[], onUpdate: () => void }) {
  const remove = async (id: string) => {
    if (confirm('Delete this message?')) {
      await deleteDoc(doc(db, 'messages', id));
      onUpdate();
    }
  };

  return (
    <div className="space-y-6">
      <h2 className="text-xl font-bold text-white">Support & Inquiries ({messages.length})</h2>
      <div className="grid grid-cols-1 gap-4">
        {messages.length === 0 ? (
          <div className="p-12 text-center border-2 border-dashed border-slate-800 rounded-3xl text-slate-500">
            No messages yet. They will appear here when visitors use the contact form.
          </div>
        ) : (
          messages.map((m) => (
            <div key={m.id} className="bg-slate-900 border border-slate-800 p-6 rounded-2xl group transition-all hover:border-slate-700">
              <div className="flex justify-between items-start mb-4">
                <div>
                  <h3 className="text-white font-bold text-lg">{m.name}</h3>
                  <p className="text-blue-500 text-sm">{m.email}</p>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-slate-500">
                    {m.createdAt?.seconds ? new Date(m.createdAt.seconds * 1000).toLocaleDateString() : 'Just now'}
                  </span>
                  <button onClick={() => remove(m.id)} className="text-slate-600 hover:text-red-500 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Trash2 size={20} />
                  </button>
                </div>
              </div>
              <p className="text-slate-300 font-medium mb-2">{m.subject}</p>
              <div className="bg-slate-950/50 p-4 rounded-xl text-slate-400 text-sm whitespace-pre-wrap">
                {m.content}
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
