import { motion } from 'motion/react';
import { Mail, Phone, MapPin, MessageCircle, Send } from 'lucide-react';
import { useState } from 'react';

import { db, handleFirestoreError, OperationType } from '../lib/firebase';
import { collection, addDoc, serverTimestamp } from 'firebase/firestore';

export default function Contact() {
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');
  const [formData, setFormData] = useState({ name: '', email: '', subject: '', content: '' });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      await addDoc(collection(db, 'messages'), {
        ...formData,
        createdAt: serverTimestamp()
      });
      setStatus('sent');
      setFormData({ name: '', email: '', subject: '', content: '' });
    } catch (error) {
      console.error("Error sending message:", error);
      setStatus('error');
    }
  };

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        <div>
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <h1 className="text-4xl md:text-6xl font-bold mb-6">Let's Connect</h1>
            <p className="text-slate-400 text-lg mb-12">
              Have a project in mind or an opportunity in IT/Operations? 
              I'm available for freelance and full-time positions.
            </p>

            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-brand-deep rounded-2xl border border-brand-muted/30 group-hover:bg-brand-muted transition-colors">
                  <Mail className="text-brand-cyan group-hover:text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Email Me</p>
                  <a href="mailto:persnal.ak.ios@gmail.com" className="text-lg font-medium hover:text-brand-teal transition-colors">
                    persnal.ak.ios@gmail.com
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-brand-deep rounded-2xl border border-brand-muted/30 group-hover:bg-brand-muted transition-colors">
                  <Phone className="text-brand-cyan group-hover:text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Call Me</p>
                  <a href="tel:+923199718403" className="text-lg font-medium hover:text-brand-teal transition-colors">
                    +92 319 9718403
                  </a>
                </div>
              </div>

              <div className="flex items-center gap-6 group">
                <div className="p-4 bg-brand-deep rounded-2xl border border-brand-muted/30 group-hover:bg-brand-muted transition-colors">
                  <MapPin className="text-brand-cyan group-hover:text-white" size={24} />
                </div>
                <div>
                  <p className="text-sm text-slate-500 mb-1">Location</p>
                  <p className="text-lg font-medium">Islamabad, Pakistan</p>
                </div>
              </div>

              <a 
                href="https://wa.me/923199718403" 
                target="_blank"
                className="inline-flex items-center gap-3 px-8 py-4 bg-[#25D366] hover:bg-[#128C7E] text-white font-bold rounded-2xl transition-all shadow-lg hover:shadow-[#25D366]/20"
              >
                <MessageCircle size={24} /> Chat on WhatsApp
              </a>
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          className="bg-brand-deep/20 p-10 rounded-3xl border border-brand-muted/20 backdrop-blur-sm shadow-2xl"
        >
          {status === 'sent' ? (
            <div className="h-full flex flex-col items-center justify-center text-center">
              <div className="w-20 h-20 bg-brand-teal/10 text-brand-teal rounded-full flex items-center justify-center mb-6">
                <Send size={40} />
              </div>
              <h3 className="text-2xl font-bold mb-2">Message Sent!</h3>
              <p className="text-slate-400 mb-8">Thank you for reaching out, Ahmad Khan will get back to you shortly.</p>
              <button onClick={() => setStatus('idle')} className="text-brand-teal font-medium hover:underline">Send another message</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Full Name</label>
                  <input 
                    required 
                    type="text" 
                    value={formData.name}
                    onChange={e => setFormData({ ...formData, name: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors" 
                    placeholder="John Doe" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-400">Email Address</label>
                  <input 
                    required 
                    type="email" 
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors" 
                    placeholder="john@example.com" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Subject</label>
                <input 
                  required 
                  type="text" 
                  value={formData.subject}
                  onChange={e => setFormData({ ...formData, subject: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors" 
                  placeholder="Project Inquiry" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-medium text-slate-400">Message</label>
                <textarea 
                  required 
                  rows={6} 
                  value={formData.content}
                  onChange={e => setFormData({ ...formData, content: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-3 focus:outline-none focus:border-brand-cyan transition-colors resize-none" 
                  placeholder="Tell me about your project..."
                />
              </div>
              <button 
                disabled={status === 'sending'}
                className="w-full py-4 bg-brand-deep hover:bg-brand-muted disabled:bg-brand-deep/50 text-white font-bold rounded-xl transition-all flex items-center justify-center gap-2 border border-brand-muted/30 shadow-lg shadow-brand-deep/20"
              >
                {status === 'sending' ? 'Sending...' : <>Send Message <Send size={18} /></>}
              </button>
              {status === 'error' && <p className="text-red-500 text-sm text-center">Failed to send message. Please try again.</p>}
            </form>
          )}
        </motion.div>
      </div>
    </div>
  );
}
