import { motion, AnimatePresence } from 'framer-motion';
import { ShieldAlert, X, CheckCircle2 } from 'lucide-react';
import { Button, Card } from './index';

export default function DecommissionModal({ isOpen, onClose, onConfirm, title, message, itemName }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="absolute inset-0 bg-on-surface/20 backdrop-blur-md"
        />

        {/* Modal */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9, y: 20 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.9, y: 20 }}
          className="relative w-full max-w-lg z-10"
        >
          <Card pd="p-0" className="!rounded-[2.5rem] bg-white shadow-2xl border border-outline-variant/10 overflow-hidden" hover={false}>
            {/* Header / Banner */}
            <div className="bg-error/5 p-10 flex flex-col items-center text-center border-b border-error/10">
              <div className="w-20 h-20 rounded-3xl bg-error/10 flex items-center justify-center text-error mb-6 shadow-inner">
                <ShieldAlert size={40} strokeWidth={2.5} />
              </div>
              <h3 className="text-2xl font-black font-headline text-on-surface tracking-tight mb-2">{title}</h3>
              <p className="text-sm font-medium text-on-surface-variant opacity-60 max-w-sm">{message}</p>
            </div>

            {/* Impact Details */}
            <div className="p-10 pt-8">
              <div className="bg-surface-container-high/40 rounded-2xl p-6 mb-8 border border-outline-variant/10">
                <div className="text-[10px] font-black uppercase tracking-[0.2em] text-on-surface-variant opacity-50 mb-3 text-center">Protocol Subject</div>
                <div className="text-lg font-black text-on-surface text-center italic">"{itemName}"</div>
              </div>

              <div className="flex flex-col sm:flex-row gap-4">
                <button 
                  onClick={onClose}
                  className="flex-grow rounded-2xl p-4 bg-surface-container-high text-on-surface font-black uppercase tracking-widest text-[10px] flex items-center justify-center gap-3 hover:bg-surface-variant transition-all"
                >
                  <X size={16} strokeWidth={3} />
                  <span>Abort Request</span>
                </button>
                <Button 
                  onClick={onConfirm}
                  variant="primary"
                  className="flex-grow !bg-error !text-white !rounded-2xl shadow-xl shadow-error/20 !py-4"
                >
                  <CheckCircle2 size={18} strokeWidth={3} />
                  <span>Authorize Purge</span>
                </Button>
              </div>
            </div>
            
            <div className="p-4 bg-surface-container-low text-center border-t border-outline-variant/5">
                <p className="text-[9px] font-black uppercase tracking-widest text-on-surface-variant opacity-30">Administrative Clearance Level 4 Required</p>
            </div>
          </Card>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
