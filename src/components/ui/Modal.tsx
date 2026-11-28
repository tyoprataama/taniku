import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { FiX } from "react-icons/fi";

interface ModalProps {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: ReactNode;
  footer?: ReactNode;
  size?: "md" | "lg";
}

const overlay = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};
const panel = {
  initial: { scale: 0.97, y: 16, opacity: 0 },
  animate: { scale: 1, y: 0, opacity: 1 },
  exit: { scale: 0.97, y: 16, opacity: 0 },
  transition: { duration: 0.25, ease: [0.22, 1, 0.36, 1] as const },
};

export function Modal({
  isOpen,
  onClose,
  title,
  children,
  footer,
  size = "md",
}: ModalProps) {
  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="fixed inset-0 z-50 flex items-end justify-center p-0 sm:items-center sm:p-4"
          initial={overlay.initial}
          animate={overlay.animate}
          exit={overlay.exit}
        >
          <div
            className="absolute inset-0 bg-ink/50 backdrop-blur-sm"
            onClick={onClose}
          />
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={title}
            className={`relative z-10 flex max-h-[92vh] w-full flex-col overflow-hidden rounded-t-3xl bg-white shadow-2xl dark:bg-[#1c1c1c] sm:rounded-3xl ${
              size === "lg" ? "sm:max-w-2xl" : "sm:max-w-lg"
            }`}
            initial={panel.initial}
            animate={panel.animate}
            exit={panel.exit}
            transition={panel.transition}
          >
            {title && (
              <div className="flex shrink-0 items-center justify-between gap-3 border-b border-slate-100 px-6 py-4 dark:border-white/10">
                <h3 className="font-display text-lg font-medium text-ink dark:text-white">
                  {title}
                </h3>
                <button
                  onClick={onClose}
                  aria-label="Tutup"
                  className="grid h-8 w-8 place-items-center rounded-full text-ink-muted ring-1 ring-slate-200 transition hover:bg-slate-50 hover:text-ink dark:text-white/70 dark:ring-white/15 dark:hover:bg-white/10 dark:hover:text-white"
                >
                  <FiX size={16} />
                </button>
              </div>
            )}
            <div className="min-h-0 flex-1 overflow-y-auto px-6 py-5 scrollbar-thin">
              {children}
            </div>
            {footer && (
              <div className="shrink-0 border-t border-slate-100 px-6 py-3.5 dark:border-white/10">
                {footer}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
