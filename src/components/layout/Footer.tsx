import { Github, Linkedin, Mail, Phone, MessageCircle } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="border-t border-slate-800 bg-slate-950 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 items-center text-center md:text-left">
          <div>
            <span className="text-xl font-bold tracking-tighter text-white">
              AHMAD<span className="text-blue-500">KHAN</span>
            </span>
            <p className="mt-2 text-sm text-slate-400">
              High-end digital solutions & Operations management.
            </p>
          </div>
          
          <div className="flex justify-center space-x-6">
            <a href="mailto:persnal.ak.ios@gmail.com" className="text-slate-400 hover:text-white transition-colors">
              <Mail size={20} />
            </a>
            <a href="tel:+923199718403" className="text-slate-400 hover:text-white transition-colors">
              <Phone size={20} />
            </a>
            <a href="https://wa.me/923199718403" className="text-slate-400 hover:text-white transition-colors">
              <MessageCircle size={20} />
            </a>
          </div>

          <div className="text-sm text-slate-500 md:text-right">
            © {new Date().getFullYear()} Ahmad Khan. All rights reserved.
          </div>
        </div>
      </div>
    </footer>
  );
}
