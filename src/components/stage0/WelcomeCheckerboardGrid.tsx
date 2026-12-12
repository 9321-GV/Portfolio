import { motion, type MotionStyle } from "framer-motion";

type WelcomeCheckerboardGridProps = {
  className?: string;
  style?: MotionStyle;
};

const DESKTOP_COLUMNS = 10;
const ROWS = 10;

export function WelcomeCheckerboardGrid({
  className = "",
  style,
}: WelcomeCheckerboardGridProps) {
  return (
    <motion.div
      aria-hidden="true"
      className={`welcome-grid ${className}`}
      style={style}
    >
      {Array.from({ length: DESKTOP_COLUMNS * ROWS }, (_, index) => {
        const row = Math.floor(index / DESKTOP_COLUMNS);
        const column = index % DESKTOP_COLUMNS;
        const yellow = (row + column) % 2 === 0;

        return (
          <div
            key={`${row}-${column}`}
            className={`welcome-tile ${yellow ? "welcome-tile-yellow" : "welcome-tile-black"}`}
          >
            WELCOME
          </div>
        );
      })}
    </motion.div>
  );
}
