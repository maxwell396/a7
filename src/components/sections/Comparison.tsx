import React from 'react';
import { motion } from 'motion/react';
import { Check, X } from 'lucide-react';

const Comparison = () => {
  const features = [
    { name: 'Strategy', typical: 'Template-based tactics', stratos: 'Custom-engineered roadmaps' },
    { name: 'Reporting', typical: 'Vanity metrics & PDF dumps', stratos: 'Profit-focused live dashboards' },
    { name: 'Communication', typical: 'Junior account managers', stratos: 'Direct access to strategists' },
    { name: 'Execution', typical: 'Quantity over quality', stratos: 'Precision-targeted systems' },
    { name: 'Outcome', typical: 'Traffic & Impressions', stratos: 'Revenue & Scalability' },
  ];

  return (
    <section className="py-32 px-6 md:px-12 bg-paper">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-24">
          <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-4">The Difference</h4>
          <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">Why we're <i>different</i>.</h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full border-collapse">
            <thead>
              <tr className="border-b border-ink/10">
                <th className="py-8 px-6 text-left text-[10px] uppercase tracking-widest text-ink/40 font-medium">Feature</th>
                <th className="py-8 px-6 text-left text-[10px] uppercase tracking-widest text-ink/40 font-medium">Typical Agency</th>
                <th className="py-8 px-6 text-left text-[10px] uppercase tracking-widest text-ink font-bold">STRATOS</th>
              </tr>
            </thead>
            <tbody>
              {features.map((feature, i) => (
                <motion.tr 
                  key={feature.name}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="border-b border-ink/5 hover:bg-ink/[0.02] transition-colors"
                >
                  <td className="py-8 px-6 font-serif text-xl">{feature.name}</td>
                  <td className="py-8 px-6 text-ink/50 flex items-center">
                    <X size={14} className="mr-3 text-ink/20" /> {feature.typical}
                  </td>
                  <td className="py-8 px-6 font-medium flex items-center">
                    <Check size={14} className="mr-3 text-ink" /> {feature.stratos}
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
};

export default Comparison;
