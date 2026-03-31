import React from 'react';
import { motion } from 'framer-motion';
import { Upload, HelpCircle, ArrowRight, Sparkles } from 'lucide-react';

const heroVariants = {
  hidden: { opacity: 0, y: 60 },
  visible: {
    opacity: 1, y: 0,
    transition: { duration: 0.8, ease: 'easeOut' }
  }
};

const floatVariants = {
  animate: {
    y: [0, -20, 0],
    transition: {
      duration: 3,
      repeat: Infinity,
      ease: 'easeInOut'
    }
  }
};

export function Landing({ onGetStarted }) {
  const features = [
    { icon: '📄', title: 'PDF Support', desc: 'Extract content from PDF slides and documents' },
    { icon: '📊', title: 'PowerPoint', desc: 'Process .pptx files for question generation' },
    { icon: '📝', title: 'Word Docs', desc: 'Parse .docx documents seamlessly' },
    { icon: '🖼️', title: 'Image Input', desc: 'Analyze images directly for content' },
  ];

  const questionTypes = [
    { type: 'MCQ', desc: 'Multiple choice with 4 options' },
    { type: 'TF', desc: 'True/False statements' },
    { type: 'SA', desc: 'Short answer responses' },
    { type: 'FB', desc: 'Fill in the blanks' },
    { type: 'CB', desc: 'Case-based scenarios' },
  ];

  return (
    <div className="min-h-screen bg-bg-dark overflow-x-hidden">
      <div className="fixed inset-0 pointer-events-none overflow-hidden">
        <div className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-secondary/10 rounded-full blur-3xl" />
      </div>

      <motion.section 
        variants={heroVariants}
        initial="hidden"
        animate="visible"
        className="relative z-10 pt-32 pb-20 px-6 text-center"
      >
        <motion.div
          animate={floatVariants.animate}
          className="text-6xl mb-6"
        >
          🏥
        </motion.div>
        
        <motion.h1 
          className="text-5xl md:text-7xl font-display font-bold mb-6"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
        >
          <span className="text-primary">MedQ</span>
          <span className="text-white"> AI</span>
        </motion.h1>

        <motion.p 
          className="text-xl md:text-2xl text-text-muted max-w-2xl mx-auto mb-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
        >
          Intelligent Question Generator for Medical Colleges
        </motion.p>

        <motion.p 
          className="text-lg text-text-muted max-w-xl mx-auto mb-10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6 }}
        >
          Transform your lecture materials into high-quality exam questions using AI. 
          Powered by Google Gemini Vision + MiniMax.
        </motion.p>

        <motion.button
          onClick={onGetStarted}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glow-button inline-flex items-center gap-3 text-lg"
        >
          <Sparkles />
          Get Started
          <ArrowRight />
        </motion.button>
      </motion.section>

      <motion.section 
        className="py-20 px-6"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.6 }}
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
          How It Works
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-3 gap-8">
          {[
            { step: 1, icon: <Upload size={32} />, title: 'Upload Files', desc: 'Drop PDF, PPTX, DOCX or images' },
            { step: 2, icon: <Sparkles size={32} />, title: 'AI Processing', desc: 'Vision model extracts content' },
            { step: 3, icon: <HelpCircle size={32} />, title: 'Get Questions', desc: 'Receive 20+ exam questions' },
          ].map((item, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-bg-card border border-gray-700 rounded-2xl p-8 text-center hover:border-primary/50 transition-colors"
            >
              <div className="w-16 h-16 mx-auto mb-4 bg-primary/20 rounded-full flex items-center justify-center text-primary">
                {item.icon}
              </div>
              <span className="text-sm text-primary font-bold mb-2 block">STEP {item.step}</span>
              <h3 className="text-xl font-bold mb-2">{item.title}</h3>
              <p className="text-text-muted">{item.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="py-20 px-6 bg-bg-card/50"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
          Supported File Types
        </h2>

        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-6">
          {features.map((feature, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-bg-card border border-gray-700 rounded-xl p-6 text-center hover:border-primary/50 transition-colors"
            >
              <div className="text-4xl mb-3">{feature.icon}</div>
              <h3 className="font-bold mb-2">{feature.title}</h3>
              <p className="text-sm text-text-muted">{feature.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="py-20 px-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold text-center mb-16">
          Question Types
        </h2>

        <div className="max-w-4xl mx-auto grid grid-cols-2 md:grid-cols-5 gap-4">
          {questionTypes.map((qt, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="bg-bg-card border border-gray-700 rounded-xl p-4 text-center hover:border-primary/50 transition-colors"
            >
              <span className="text-2xl font-bold text-primary block mb-2">{qt.type}</span>
              <p className="text-sm text-text-muted">{qt.desc}</p>
            </motion.div>
          ))}
        </div>
      </motion.section>

      <motion.section 
        className="py-20 px-6 text-center"
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
      >
        <h2 className="text-3xl md:text-4xl font-display font-bold mb-6">
          Ready to Generate Questions?
        </h2>
        <p className="text-text-muted mb-8 max-w-xl mx-auto">
          Start creating professional medical exam questions today. 
          Free to use with OpenRouter API key.
        </p>
        <motion.button
          onClick={onGetStarted}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="glow-button inline-flex items-center gap-3"
        >
          <Sparkles />
          Get Started Now
        </motion.button>
      </motion.section>

      <footer className="py-8 px-6 border-t border-gray-800 text-center">
        <p className="text-text-muted text-sm">
          MedQ AI — Empowering Medical Education with Artificial Intelligence
        </p>
        <p className="text-text-muted text-xs mt-2">
          Built with OpenRouter · Gemini Vision · MiniMax M2.5
        </p>
      </footer>
    </div>
  );
}