import type { ReactNode } from "react";
import { AnimatePresence, motion } from "framer-motion";

interface DrawerProps {
  isOpen: boolean;
  onClose: () => void;
  children: ReactNode;
  side?: "left" | "right";
}

export function Drawer({
  isOpen,
  onClose,
  children,
  side = "left",
}: DrawerProps) {
  const sideClass = side === "left" ? "left-0" : "right-0";
  const offscreen = side === "left" ? "-100%" : "100%";
  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            className="fixed inset-0 z-40 bg-black/40 backdrop-blur-[2px]"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />
          <motion.aside
            className={`fixed top-0 ${sideClass} z-50 h-full w-64 border-r border-slate-200/80 bg-white dark:border-white/10 dark:bg-[#14171a]`}
            initial={{ x: offscreen }}
            animate={{ x: 0 }}
            exit={{ x: offscreen }}
            transition={{ type: "tween", duration: 0.2 }}
          >
            {children}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
