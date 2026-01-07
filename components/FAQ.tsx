
import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Plus, Minus } from 'lucide-react';

const FAQItem = ({ question, answer }: any) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="border-b border-white/10">
      <button 
        onClick={() => setIsOpen(!isOpen)}
        className="w-full py-8 flex items-center justify-between text-left group"
      >
        <span className={`text-xl md:text-2xl font-black uppercase italic tracking-tight transition-colors ${isOpen ? 'text-[#c6ff00]' : 'text-white group-hover:text-[#c6ff00]'}`}>
          {question}
        </span>
        <div className={`p-2 rounded-full transition-all duration-300 ${isOpen ? 'bg-[#c6ff00] text-black rotate-180' : 'bg-white/5 text-white'}`}>
          {isOpen ? <Minus className="w-6 h-6" /> : <Plus className="w-6 h-6" />}
        </div>
      </button>
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <p className="pb-8 text-white/50 text-lg font-medium leading-relaxed max-w-3xl">
              {answer}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

const FAQ: React.FC = () => {
  const faqs = [
    {
      question: "How many devices can I log in to?",
      answer: "Depending on your plan, you can log in on up to 10 devices, but concurrent streaming is limited to 1 (Mobile), 4 (Family), or 4 (Cinema Club). Our system remembers your progress across all logged-in devices."
    },
    {
      question: "Can I cancel anytime?",
      answer: "Absolutely. No hidden fees, no long-term contracts. You can cancel with a single click from your account dashboard and you'll still have access until the end of your current billing period."
    },
    {
      question: "Is there a student discount?",
      answer: "Yes! Students get 50% off the Mobile and Family monthly plans. You just need to verify your status with a valid .edu email or student ID card."
    },
    {
      question: "Does CineVerse offer original content?",
      answer: "Yes, we produce and curate CineVerse Originals — exclusive films and series developed in partnership with top independent and mainstream creators globally."
    }
  ];

  return (
    <section className="py-32 px-6 bg-[#050505]">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-20">
          <span className="text-red-500 font-black uppercase tracking-[0.3em] text-sm">GOT QUESTIONS?</span>
          <h2 className="text-5xl md:text-7xl font-black tracking-tighter uppercase mt-4 italic">
            FREQUENTLY <span className="text-white/30">ASKED</span>
          </h2>
        </div>

        <div className="border-t border-white/10">
          {faqs.map((faq, i) => (
            <FAQItem key={i} {...faq} />
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;
