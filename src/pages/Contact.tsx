import React from 'react';
import InquiryForm from '../components/InquiryForm';

const Contact = () => {
  return (
    <main className="pt-32">
      <section className="px-6 md:px-12 py-24 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-24">
            <div className="lg:col-span-5">
              <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">Inquiry</h4>
              <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.9] mb-12">
                Start the <br /> <i>dialogue</i>.
              </h1>
              <p className="text-xl font-light text-ink/60 leading-relaxed mb-12">
                We are selective about our partnerships. If you're ready to build a high-performance growth engine, tell us about your business.
              </p>
              
              <div className="space-y-8 pt-12 border-t border-ink/10">
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2 text-ink/40">Email</h4>
                  <p className="text-xl font-serif italic">hello@stratos.agency</p>
                </div>
                <div>
                  <h4 className="text-[10px] uppercase tracking-widest font-bold mb-2 text-ink/40">Office</h4>
                  <p className="text-xl font-serif italic">London / New York / Remote</p>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7">
              <div className="p-12 border border-ink/5 bg-ink/[0.01]">
                <InquiryForm />
              </div>
            </div>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Contact;
