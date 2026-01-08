import { Twitter, Linkedin, Github } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-slate-950 text-slate-400 py-16 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-4 gap-10">
        
        <div className="col-span-1 md:col-span-1">
          <h3 className="text-2xl font-bold text-white font-display mb-4">Ryze</h3>
          <p className="text-sm leading-relaxed mb-6">
            The intelligent copilot for performance marketers. Scale ads across Google, Meta, and ChatGPT autonomously.
          </p>
          <div className="flex gap-4">
            <a href="#" className="hover:text-indigo-400 transition"><Twitter size={20} /></a>
            <a href="#" className="hover:text-indigo-400 transition"><Linkedin size={20} /></a>
            <a href="#" className="hover:text-indigo-400 transition"><Github size={20} /></a>
          </div>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Product</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition">Features</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition">Integrations</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition">Pricing</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition">Changelog</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Company</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition">About Us</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition">Careers</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition">Blog</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition">Contact</a></li>
          </ul>
        </div>

        <div>
          <h4 className="text-white font-semibold mb-4">Legal</h4>
          <ul className="space-y-3 text-sm">
            <li><a href="#" className="hover:text-indigo-400 transition">Privacy Policy</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition">Terms of Service</a></li>
            <li><a href="#" className="hover:text-indigo-400 transition">Cookie Policy</a></li>
          </ul>
        </div>

      </div>
      <div className="max-w-7xl mx-auto px-6 mt-12 pt-8 border-t border-slate-900 text-center text-sm">
        &copy; {new Date().getFullYear()} Ryze AI Inc. All rights reserved.
      </div>
    </footer>
  );
}
