import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const InquiryForm = () => {
  return (
    <form className="space-y-12">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.3em] text-ink/40">Full Name</label>
          <input 
            type="text" 
            placeholder="John Doe"
            className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-ink transition-colors font-serif text-xl italic"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.3em] text-ink/40">Email Address</label>
          <input 
            type="email" 
            placeholder="john@company.com"
            className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-ink transition-colors font-serif text-xl italic"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.3em] text-ink/40">Website URL</label>
          <input 
            type="url" 
            placeholder="https://company.com"
            className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-ink transition-colors font-serif text-xl italic"
          />
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.3em] text-ink/40">Annual Revenue</label>
          <select className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-ink transition-colors font-serif text-xl italic appearance-none">
            <option value="">Select Range</option>
            <option value="1-5m">$1M - $5M</option>
            <option value="5-20m">$5M - $20M</option>
            <option value="20-50m">$20M - $50M</option>
            <option value="50m+">$50M+</option>
          </select>
        </div>
      </div>

      <div className="space-y-2">
        <label className="text-[10px] uppercase tracking-[0.3em] text-ink/40">What is your biggest marketing bottleneck?</label>
        <textarea 
          rows={4}
          placeholder="Describe your current challenges..."
          className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-ink transition-colors font-serif text-xl italic resize-none"
        />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.3em] text-ink/40">Monthly Marketing Spend</label>
          <select className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-ink transition-colors font-serif text-xl italic appearance-none">
            <option value="">Select Range</option>
            <option value="10-30k">$10k - $30k</option>
            <option value="30-100k">$30k - $100k</option>
            <option value="100k+">$100k+</option>
          </select>
        </div>
        <div className="space-y-2">
          <label className="text-[10px] uppercase tracking-[0.3em] text-ink/40">Timeline</label>
          <select className="w-full bg-transparent border-b border-ink/10 py-4 focus:outline-none focus:border-ink transition-colors font-serif text-xl italic appearance-none">
            <option value="">Select Timeline</option>
            <option value="immediate">Immediate</option>
            <option value="1-3-months">1-3 Months</option>
            <option value="exploring">Just Exploring</option>
          </select>
        </div>
      </div>

      <button 
        type="submit"
        className="w-full bg-ink text-paper py-8 text-sm uppercase tracking-[0.3em] font-bold hover:bg-ink/90 transition-all flex items-center justify-center group"
      >
        Submit Inquiry <ArrowRight className="ml-4 group-hover:translate-x-2 transition-transform" />
      </button>
    </form>
  );
};

export default InquiryForm;
