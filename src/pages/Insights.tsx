import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight } from 'lucide-react';

const Insights = () => {
  const posts = [
    {
      title: "Why 'Full-Service' is a Red Flag for High-Growth Brands",
      category: "Strategy",
      date: "Mar 12, 2026",
      excerpt: "The danger of the 'yes-man' agency and why specialization is the only path to elite performance."
    },
    {
      title: "The Death of Third-Party Cookies: A Strategic Pivot",
      category: "Data",
      date: "Feb 28, 2026",
      excerpt: "How to build a first-party data engine that survives the privacy-first era of digital marketing."
    },
    {
      title: "Educational Arbitrage: Scaling Beyond Direct Response",
      category: "Growth",
      date: "Feb 15, 2026",
      excerpt: "Why the most successful brands are shifting their ad spend from 'buy now' to 'learn more'."
    }
  ];

  return (
    <main className="pt-32">
      <section className="px-6 md:px-12 py-24 bg-paper">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-3xl mb-32">
            <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-8">Insights</h4>
            <h1 className="text-6xl md:text-8xl font-serif tracking-tighter leading-[0.9] mb-12">
              Strategic <i>intelligence</i> <br /> for the elite.
            </h1>
            <p className="text-xl md:text-2xl font-light text-ink/60 leading-relaxed">
              We don't write fluff. We share the strategic frameworks and data-backed insights we use to scale our clients.
            </p>
          </div>

          <div className="grid grid-cols-1 gap-12">
            {posts.map((post, i) => (
              <motion.article 
                key={i}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group cursor-pointer"
              >
                <div className="h-[1px] w-full bg-ink/5 mb-12 group-hover:bg-ink/20 transition-colors" />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
                  <div className="lg:col-span-3">
                    <p className="text-[10px] uppercase tracking-widest text-ink/40 mb-2">{post.date}</p>
                    <div className="inline-block px-3 py-1 border border-ink/10 text-[10px] uppercase tracking-widest text-ink/40">
                      {post.category}
                    </div>
                  </div>
                  <div className="lg:col-span-6">
                    <h2 className="text-3xl md:text-4xl font-serif mb-6 group-hover:italic transition-all leading-tight">
                      {post.title}
                    </h2>
                    <p className="text-ink/60 font-light leading-relaxed">
                      {post.excerpt}
                    </p>
                  </div>
                  <div className="lg:col-span-3 flex justify-end items-start pt-4">
                    <div className="w-12 h-12 border border-ink/10 rounded-full flex items-center justify-center group-hover:bg-ink group-hover:text-paper transition-all">
                      <ArrowRight size={20} />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
};

export default Insights;
