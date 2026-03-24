import React from 'react';
import AuditTool from '../components/AuditTool';

const Audit = () => {
  return (
    <main className="pt-32">
      <section className="px-6 md:px-12 py-24 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-24">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">Self-Diagnosis</h4>
            <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.9] mb-12">
              The Marketing <br /> <i>Audit</i>.
            </h1>
            <p className="text-xl md:text-2xl font-light text-ink/60 leading-relaxed">
              Answer 10 strategic questions to identify the core bottlenecks in your growth engine. Receive a preliminary diagnosis and recommended next steps.
            </p>
          </div>
          
          <AuditTool />
          
          <div className="mt-32 grid grid-cols-1 md:grid-cols-3 gap-12 py-24 border-t border-ink/10">
            <div>
              <h3 className="text-xl font-serif mb-4 italic">No Fluff</h3>
              <p className="text-sm text-ink/60 leading-relaxed">We don't use generic scores. We provide strategic insights based on real-world growth frameworks.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-4 italic">Immediate Insight</h3>
              <p className="text-sm text-ink/60 leading-relaxed">Get a preliminary diagnosis instantly. No wait times, no gated PDFs.</p>
            </div>
            <div>
              <h3 className="text-xl font-serif mb-4 italic">Strategic Path</h3>
              <p className="text-sm text-ink/60 leading-relaxed">Every result comes with a clear set of recommended next steps to fix your bottlenecks.</p>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Audit;
