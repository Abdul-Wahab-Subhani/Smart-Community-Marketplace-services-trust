import React from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

const Modal = ({ open, onClose, title, children, footer, maxWidth = 'max-w-lg' }) => (
  <AnimatePresence>
    {open && (
      <motion.div
        initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
        className="fixed inset-0 z-50 flex items-center justify-center bg-ink/50 backdrop-blur-sm p-4"
        onClick={onClose}
      >
        <motion.div
          initial={{ opacity: 0, y: 20, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 10, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          onClick={(e) => e.stopPropagation()}
          className={`w-full ${maxWidth} rounded-2xl bg-white dark:bg-pine-900 border border-pine-100 dark:border-pine-800 shadow-2xl max-h-[90vh] overflow-y-auto`}
        >
          <div className="flex items-center justify-between px-6 py-4 border-b border-pine-100 dark:border-pine-800">
            <h3 className="font-display font-semibold text-lg">{title}</h3>
            <button onClick={onClose} aria-label="Close" className="p-1.5 rounded-lg hover:bg-pine-50 dark:hover:bg-pine-800">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="p-6">{children}</div>
          {footer && <div className="px-6 py-4 border-t border-pine-100 dark:border-pine-800">{footer}</div>}
        </motion.div>
      </motion.div>
    )}
  </AnimatePresence>
);

export default Modal;
