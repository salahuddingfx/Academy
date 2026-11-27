import * as Dialog from '@radix-ui/react-dialog';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';

export default function Modal({ isOpen, title, onClose, children }) {
  return (
    <Dialog.Root open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <AnimatePresence>
        {isOpen && (
          <Dialog.Portal forceMount>
            <Dialog.Overlay asChild>
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="fixed inset-0 z-50 bg-stone-900/35 backdrop-blur-md"
              />
            </Dialog.Overlay>
            <Dialog.Content asChild>
              <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto">
                <motion.div
                  initial={{ opacity: 0, scale: 0.94, y: 16 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.94, y: 16 }}
                  transition={{ type: 'spring', stiffness: 320, damping: 26 }}
                  className="relative w-full max-w-2xl rounded-2xl bg-white/80 backdrop-blur-2xl border border-white/90 ring-1 ring-stone-900/10 p-6 text-stone-900 shadow-[inset_0_1px_1px_rgba(255,255,255,0.95),0_24px_64px_rgba(28,25,23,0.16)] max-h-[88vh] overflow-y-auto"
                >
                  <div className="flex items-center justify-between border-b border-stone-200/70 pb-4 mb-5">
                    <Dialog.Title className="text-lg font-bold text-stone-900">
                      {title}
                    </Dialog.Title>
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close modal"
                        className="rounded-xl p-1.5 text-stone-500 hover:bg-white/80 hover:text-stone-900 transition-colors cursor-pointer"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </Dialog.Close>
                  </div>
                  <Dialog.Description className="sr-only">
                    {title}
                  </Dialog.Description>
                  {children}
                </motion.div>
              </div>
            </Dialog.Content>
          </Dialog.Portal>
        )}
      </AnimatePresence>
    </Dialog.Root>
  );
}
