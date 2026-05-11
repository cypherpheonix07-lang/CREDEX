'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, CheckCircle2, Sparkles } from 'lucide-react';
import { LeadForm } from './LeadForm';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  auditId: string;
}

export function LeadCaptureModal({ isOpen, onClose, auditId }: Props) {
  const [isSuccess, setIsSuccess] = useState(false);

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm"
          />
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 20 }}
            className="relative w-full max-w-md bg-white rounded-[2.5rem] shadow-2xl overflow-hidden"
          >
            <button
              onClick={onClose}
              className="absolute top-6 right-6 p-2 hover:bg-slate-100 rounded-full transition-colors z-10"
            >
              <X className="w-5 h-5 text-slate-400" />
            </button>

            <div className="p-10 pt-12 text-center">
              <AnimatePresence mode="wait">
                {!isSuccess ? (
                  <motion.div
                    key="form"
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="space-y-6"
                  >
                    <div className="w-16 h-16 bg-primary/10 text-primary rounded-2xl flex items-center justify-center mx-auto mb-4">
                      <Sparkles className="w-8 h-8" />
                    </div>
                    <div>
                      <h2 className="text-3xl font-black tracking-tight text-slate-900 mb-2">
                        Get your full report
                      </h2>
                      <p className="text-slate-500 font-medium">
                        We&apos;ll email you a shareable link to your audit and savings breakdown.
                      </p>
                    </div>

                    <LeadForm auditId={auditId} onSuccess={() => setIsSuccess(true)} />

                    <p className="text-[10px] text-slate-400 leading-relaxed">
                      By submitting, you agree to our Terms and Privacy Policy. We respect your inbox.
                    </p>
                  </motion.div>
                ) : (
                  <motion.div
                    key="success"
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="space-y-6 py-8"
                  >
                    <div className="w-20 h-20 bg-green-100 text-green-500 rounded-full flex items-center justify-center mx-auto mb-4">
                      <CheckCircle2 className="w-10 h-10" />
                    </div>
                    <h2 className="text-3xl font-black tracking-tight text-slate-900">
                      Report Sent!
                    </h2>
                    <p className="text-slate-500 font-medium">
                      Check your inbox. We&apos;ve sent the full breakdown and optimization guide.
                    </p>
                    <button
                      onClick={onClose}
                      className="w-full h-14 bg-slate-900 text-white rounded-xl font-bold hover:bg-slate-800 transition-all"
                    >
                      Back to results
                    </button>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
