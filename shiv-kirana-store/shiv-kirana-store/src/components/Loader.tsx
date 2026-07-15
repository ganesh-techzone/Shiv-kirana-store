import { motion } from "framer-motion";
import { Leaf } from "lucide-react";

export default function Loader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-cream-100 dark:bg-ink-900"
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <div className="flex flex-col items-center gap-4">
        <motion.span
          className="grid place-items-center w-16 h-16 rounded-3xl bg-leaf-600 text-cream-50"
          animate={{ rotate: [0, -8, 8, 0] }}
          transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
        >
          <Leaf size={32} strokeWidth={2.5} />
        </motion.span>
        <p className="font-marathi font-semibold text-leaf-700 dark:text-leaf-200 tracking-wide">
          शिव किराणा स्टोअर
        </p>
      </div>
    </motion.div>
  );
}
