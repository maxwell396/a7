import React from 'react';
import { motion } from 'motion/react';
import Hero from '../components/sections/Hero';
import Manifesto from '../components/sections/Manifesto';
import FeaturedWork from '../components/sections/FeaturedWork';
import Comparison from '../components/sections/Comparison';
import NotForEveryone from '../components/sections/NotForEveryone';
import AuditTool from '../components/AuditTool';
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Home = () => {
  return (
    <main>
      <Hero />
      
      <Manifesto />
      
      {/* Audit Teaser */}
      <section className="py-32 px-6 md:px-12 bg-paper relative overflow-hidden">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            <div className="lg:col-span-6">
              <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">Self-Diagnosis</h4>
              <h2 className="text-5xl md:text-7xl font-serif tracking-tighter mb-8">
                Diagnose your <br /> <i>bottlenecks</i>.
              </h2>
              <p className="text-xl font-light text-ink/60 leading-relaxed max-w-md">
                Stop guessing. Our interactive audit identifies exactly where your marketing engine is leaking revenue.
              </p>
            </div>
          </div>
          
          <AuditTool />
        </div>
      </section>

      <FeaturedWork />
      
      {/* Services Outcome Section */}
      <section className="py-32 px-6 md:px-12 bg-ink text-paper">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            <div className="lg:col-span-8">
              <h4 className="text-[10px] uppercase tracking-[0.5em] text-paper/40 mb-8">Our Capabilities</h4>
              <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">
                Engineered for <i>outcomes</i>.
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              { title: 'Growth Strategy', outcome: 'A predictable engine for new customer acquisition.' },
              { title: 'Paid Media', outcome: 'Lower CAC and higher ROAS across all channels.' },
              { title: 'Conversion Optimization', outcome: 'Increased revenue from your existing traffic.' }
            ].map((service, i) => (
              <motion.div 
                key={service.title}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="group"
              >
                <div className="h-[1px] w-full bg-paper/10 mb-8 group-hover:bg-paper/30 transition-colors" />
                <h3 className="text-2xl font-serif mb-4 italic">{service.title}</h3>
                <p className="text-paper/60 font-light leading-relaxed mb-8">{service.outcome}</p>
                <Link to="/services" className="text-[10px] uppercase tracking-[0.3em] flex items-center group-hover:translate-x-2 transition-transform">
                  Explore <ArrowRight size={12} className="ml-2" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <Comparison />
      
      {/* Process Section */}
      <section className="py-32 px-6 md:px-12 bg-paper border-y border-ink/5">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-24">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-4">The System</h4>
            <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">How we <i>work</i>.</h2>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-5 gap-8">
            {['Diagnose', 'Design', 'Deploy', 'Refine', 'Scale'].map((step, i) => (
              <div key={step} className="text-center relative">
                <div className="text-[120px] font-serif font-bold text-ink/[0.03] leading-none absolute -top-12 left-1/2 -translate-x-1/2 select-none">
                  0{i + 1}
                </div>
                <h3 className="text-xl font-serif mb-4 relative z-10">{step}</h3>
                <div className="w-1.5 h-1.5 bg-ink rounded-full mx-auto mb-4" />
                <p className="text-xs text-ink/40 uppercase tracking-widest leading-loose">
                  {i === 0 && "Identify the core bottlenecks."}
                  {i === 1 && "Engineer the custom roadmap."}
                  {i === 2 && "Launch the high-performance system."}
                  {i === 3 && "Optimize based on real-world data."}
                  {i === 4 && "Aggressively expand what works."}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Proof Wall */}
      <section className="py-32 px-6 md:px-12 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-24">
            <div className="lg:col-span-8">
              <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">Proof</h4>
              <h2 className="text-5xl md:text-7xl font-serif tracking-tighter">
                Validated by <i>results</i>.
              </h2>
            </div>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-12">
            {[
              { quote: "Stratos didn't just give us a report; they gave us a revenue engine. Our CAC dropped by 40% in the first quarter.", author: "CEO, Novex Fintech", metric: "40% CAC Drop" },
              { quote: "The most strategic partner we've ever worked with. They understand luxury as well as they understand data.", author: "Director, Aethelgard", metric: "240% Rev Growth" },
              { quote: "Finally, an agency that cares about profit more than impressions. Their CRO work paid for itself in 3 weeks.", author: "Founder, Lumina", metric: "12% CVR Increase" }
            ].map((testimonial, i) => (
              <div key={i} className="p-12 border border-ink/5 bg-ink/[0.01] flex flex-col justify-between">
                <div>
                  <p className="text-2xl font-serif italic leading-relaxed mb-8">"{testimonial.quote}"</p>
                  <p className="text-[10px] uppercase tracking-widest text-ink/40">{testimonial.author}</p>
                </div>
                <div className="mt-12 pt-12 border-t border-ink/5">
                  <p className="text-4xl font-serif tracking-tighter">{testimonial.metric}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <NotForEveryone />
      
      {/* Final CTA */}
      <section className="py-32 px-6 md:px-12 bg-paper text-center">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-5xl md:text-8xl font-serif tracking-tighter mb-12">
            Ready to <i>scale</i>?
          </h2>
          <div className="flex flex-col sm:flex-row justify-center items-center space-y-6 sm:space-y-0 sm:space-x-8">
            <Link 
              to="/contact"
              className="bg-ink text-paper px-12 py-6 text-sm uppercase tracking-widest font-bold hover:bg-ink/90 transition-all group"
            >
              Book Strategy Call <ArrowRight className="ml-3 inline group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link 
              to="/audit"
              className="text-sm uppercase tracking-widest font-bold hover-underline"
            >
              Start the Audit
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
};

export default Home;
