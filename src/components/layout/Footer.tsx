import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

const Footer = () => {
  return (
    <footer className="bg-ink text-paper pt-24 pb-12 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-24">
          <div className="col-span-1 lg:col-span-2">
            <h2 className="text-5xl md:text-7xl font-serif mb-8 tracking-tighter">
              Let's build <br /> <i>better</i> strategy.
            </h2>
            <Link 
              to="/contact"
              className="inline-flex items-center text-xl font-serif hover:italic group"
            >
              Start an inquiry <ArrowUpRight className="ml-2 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
            </Link>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-paper/40 mb-6">Navigation</h4>
            <ul className="space-y-4 text-sm uppercase tracking-widest">
              <li><Link to="/work" className="hover:text-paper/60 transition-colors">Work</Link></li>
              <li><Link to="/services" className="hover:text-paper/60 transition-colors">Services</Link></li>
              <li><Link to="/process" className="hover:text-paper/60 transition-colors">Process</Link></li>
              <li><Link to="/about" className="hover:text-paper/60 transition-colors">About</Link></li>
              <li><Link to="/insights" className="hover:text-paper/60 transition-colors">Insights</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-[10px] uppercase tracking-[0.2em] text-paper/40 mb-6">Connect</h4>
            <ul className="space-y-4 text-sm uppercase tracking-widest">
              <li><a href="#" className="hover:text-paper/60 transition-colors">LinkedIn</a></li>
              <li><a href="#" className="hover:text-paper/60 transition-colors">Instagram</a></li>
              <li><a href="#" className="hover:text-paper/60 transition-colors">Twitter</a></li>
              <li><a href="#" className="hover:text-paper/60 transition-colors">Email</a></li>
            </ul>
          </div>
        </div>

        <div className="pt-12 border-t border-paper/10 flex flex-col md:flex-row justify-between items-center space-y-4 md:space-y-0">
          <p className="text-[10px] uppercase tracking-[0.3em] text-paper/40">
            © 2026 STRATOS DIGITAL AGENCY. ALL RIGHTS RESERVED.
          </p>
          <div className="flex space-x-8 text-[10px] uppercase tracking-[0.3em] text-paper/40">
            <Link to="/privacy" className="hover:text-paper transition-colors">Privacy</Link>
            <Link to="/terms" className="hover:text-paper transition-colors">Terms</Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
