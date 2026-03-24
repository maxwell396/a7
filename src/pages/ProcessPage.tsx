import React from 'react';
import { motion } from 'motion/react';

const ProcessPage = () => {
  const steps = [
    {
      title: 'Diagnose',
      desc: 'We start by identifying the core bottlenecks in your current marketing engine. We look at data, not just opinions.',
      outcome: 'A clear understanding of why you are plateauing.'
    },
    {
      title: 'Design',
      desc: 'We engineer a custom roadmap tailored to your specific goals and market opportunities.',
      outcome: 'A strategic blueprint for high-performance growth.'
    },
    {
      title: 'Deploy',
      desc: 'We launch the systems—from precision-targeted ads to high-converting landing pages.',
      outcome: 'A live growth engine focused on bottom-line profit.'
    },
    {
      title: 'Refine',
      desc: 'We use real-world data to optimize every touchpoint in the funnel.',
      outcome: 'Continuous improvement in CAC and ROAS.'
    },
    {
      title: 'Scale',
      desc: 'Once we find the winning formula, we aggressively expand to capture market share.',
      outcome: 'Sustainable, long-term revenue growth.'
    }
  ];

  return (
    <main className="pt-32">
      <section className="px-6 md:px-12 py-24 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-32">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">The System</h4>
            <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.9] mb-12">
              A <i>proven</i> system <br /> for scaling.
            </h1>
            <p className="text-xl md:text-2xl font-light text-ink/60 leading-relaxed">
              We don't believe in "creative" for the sake of it. We believe in systems that produce predictable, scalable results.
            </p>
          </div>

          <div className="space-y-24">
            {steps.map((step, i) => (
              <motion.div 
                key={step.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start"
              >
                <div className="lg:col-span-4 flex items-center">
                  <span className="text-8xl font-serif font-bold text-ink/[0.05] mr-8">{i + 1}</span>
                  <h2 className="text-4xl font-serif italic">{step.title}</h2>
                </div>
                
                <div className="lg:col-span-4">
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-6 text-ink/40">The Approach</h4>
                  <p className="text-lg font-light leading-relaxed text-ink/70">{step.desc}</p>
                </div>
                
                <div className="lg:col-span-4">
                  <div className="p-8 bg-ink text-paper">
                    <h4 className="text-[10px] uppercase tracking-widest font-bold mb-4 text-paper/40">The Outcome</h4>
                    <p className="text-sm italic">"{step.outcome}"</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default ProcessPage;
