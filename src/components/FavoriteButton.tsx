import { motion } from "framer-motion";

interface FavoriteButtonProps {
  isFavorite: boolean;
  onToggle: () => void;
  size?: "sm" | "md";
  className?: string;
}

export function FavoriteButton({ isFavorite, onToggle, size = "sm", className = "" }: FavoriteButtonProps) {
  const sizeClass = size === "sm" ? "w-7 h-7 text-sm" : "w-9 h-9 text-lg";

  return (
    <button
      onClick={(e) => {
        e.preventDefault();
        e.stopPropagation();
        onToggle();
      }}
      className={`inline-flex items-center justify-center rounded-md border border-border bg-card transition-all hover:border-primary/40 active:scale-90 ${sizeClass} ${className}`}
      aria-label={isFavorite ? "Remove from favorites" : "Add to favorites"}
    >
      <motion.span
        key={isFavorite ? "filled" : "empty"}
        initial={{ scale: 0 }}
        animate={{ scale: 1 }}
        transition={{ type: "spring", stiffness: 400, damping: 15 }}
      >
        {isFavorite ? "★" : "☆"}
      </motion.span>
    </button>
  );
}
