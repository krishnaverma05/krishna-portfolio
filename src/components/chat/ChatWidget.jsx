import { motion } from "framer-motion";
import { MessageCircle } from "lucide-react";
import { cn } from "@/utils/cn";

/**
 * Floating chat toggle button — gold gradient circle with "KV" initials.
 */
export function ChatWidget({ onClick, isOpen }) {
  return (
    <motion.button
      onClick={onClick}
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.95 }}
      className={cn(
        "fixed bottom-6 right-6 z-50",
        "w-14 h-14 rounded-full",
        "bg-gradient-gold shadow-lg shadow-gold/30",
        "flex items-center justify-center",
        "hover:shadow-gold/50 transition-shadow duration-300",
        "cursor-pointer",
        isOpen && "opacity-0 pointer-events-none"
      )}
      aria-label="Open chat"
    >
      <span className="font-heading font-bold text-bg text-sm">KV</span>
    </motion.button>
  );
}
