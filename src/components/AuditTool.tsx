import React, { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link } from 'react-router-dom';
import { AUDIT_QUESTIONS } from '@/src/constants';
import { ArrowRight, CheckCircle2, AlertCircle, TrendingUp } from 'lucide-react';

const AuditTool = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<any[]>([]);
  const [isFinished, setIsFinished] = useState(false);

  const handleAnswer = (option: any) => {
    const newAnswers = [...answers, option];
    setAnswers(newAnswers);
    if (step < AUDIT_QUESTIONS.length - 1) {
      setStep(step + 1);
    } else {
      setIsFinished(true);
    }
  };

  const getResult = () => {
    const totalScore = answers.reduce((acc, curr) => acc + curr.score, 0);
    const types = answers.map(a => a.type);
    
    if (totalScore > 7) {
      return {
        title: "Optimized but Plateaued",
        description: "Your foundation is solid, but you're hitting diminishing returns on your current channels.",
        insight: "You've likely maxed out your primary acquisition channel. Scaling now requires multi-channel diversification and brand-equity building.",
        nextSteps: ["Explore educational arbitrage", "Implement high-LTV CRM tracks", "Audit attribution modeling"]
      };
    } else if (types.includes('brand')) {
      return {
        title: "Strong Brand, Weak Funnel",
        description: "People love your brand, but your digital experience isn't converting that love into revenue.",
        insight: "Your conversion friction is too high. You're losing high-intent customers at the final hurdle.",
        nextSteps: ["Full CRO audit", "Checkout flow optimization", "Retargeting strategy overhaul"]
      };
    } else {
      return {
        title: "Strategic Misalignment",
        description: "Your marketing efforts are fragmented and lack a cohesive growth engine.",
        insight: "You're spending money on tactics without a unifying strategy. Your CAC will continue to rise until this is fixed.",
        nextSteps: ["Develop a 6-month growth roadmap", "Consolidate ad spend", "Define core customer personas"]
      };
    }
  };

  const result = isFinished ? getResult() : null;

  return (
    <div className="max-w-3xl mx-auto bg-paper border border-ink/10 p-8 md:p-16 shadow-2xl">
      <AnimatePresence mode="wait">
        {!isFinished ? (
          <motion.div
            key="question"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
          >
            <div className="flex justify-between items-center mb-12">
              <span className="text-[10px] uppercase tracking-[0.5em] text-ink/40">Step {step + 1} of {AUDIT_QUESTIONS.length}</span>
              <div className="w-32 h-[1px] bg-ink/10 relative">
                <motion.div 
                  className="absolute top-0 left-0 h-full bg-ink"
                  initial={{ width: 0 }}
                  animate={{ width: `${((step + 1) / AUDIT_QUESTIONS.length) * 100}%` }}
                />
              </div>
            </div>
            
            <h3 className="text-3xl md:text-4xl font-serif mb-12 leading-tight">
              {AUDIT_QUESTIONS[step].text}
            </h3>
            
            <div className="grid grid-cols-1 gap-4">
              {AUDIT_QUESTIONS[step].options.map((option, i) => (
                <button
                  key={i}
                  onClick={() => handleAnswer(option)}
                  className="group text-left p-6 border border-ink/10 hover:border-ink hover:bg-ink hover:text-paper transition-all duration-300 flex justify-between items-center"
                >
                  <span className="text-lg font-light">{option.text}</span>
                  <ArrowRight size={18} className="opacity-0 group-hover:opacity-100 transition-opacity" />
                </button>
              ))}
            </div>
          </motion.div>
        ) : (
          <motion.div
            key="result"
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="text-center mb-12">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-ink text-paper mb-6">
                <TrendingUp size={32} />
              </div>
              <h4 className="text-[10px] uppercase tracking-[0.5em] text-ink/40 mb-2">Your Diagnosis</h4>
              <h3 className="text-4xl md:text-5xl font-serif mb-4">{result?.title}</h3>
              <p className="text-xl text-ink/60 font-light">{result?.description}</p>
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-12 mb-12">
              <div className="p-8 bg-ink/5 border border-ink/5">
                <div className="flex items-center mb-4 text-ink">
                  <AlertCircle size={20} className="mr-2" />
                  <h5 className="text-xs uppercase tracking-widest font-bold">Core Insight</h5>
                </div>
                <p className="text-sm leading-relaxed text-ink/80 italic">"{result?.insight}"</p>
              </div>
              
              <div>
                <div className="flex items-center mb-6 text-ink">
                  <CheckCircle2 size={20} className="mr-2" />
                  <h5 className="text-xs uppercase tracking-widest font-bold">Recommended Next Steps</h5>
                </div>
                <ul className="space-y-4">
                  {result?.nextSteps.map((step, i) => (
                    <li key={i} className="flex items-start text-sm text-ink/70">
                      <span className="w-1.5 h-1.5 bg-ink rounded-full mt-1.5 mr-3 flex-shrink-0" />
                      {step}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            
            <div className="pt-12 border-t border-ink/10 flex flex-col sm:flex-row justify-between items-center gap-6">
              <p className="text-xs text-ink/40 max-w-xs text-center sm:text-left">
                This is a preliminary diagnosis. For a full strategic audit, book a call with our team.
              </p>
              <button 
                onClick={() => { setStep(0); setAnswers([]); setIsFinished(false); }}
                className="text-xs uppercase tracking-widest font-bold hover-underline"
              >
                Restart Audit
              </button>
              <Link 
                to="/contact"
                className="bg-ink text-paper px-8 py-4 text-xs uppercase tracking-widest font-bold hover:bg-ink/90 transition-all"
              >
                Discuss Results
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

export default AuditTool;
