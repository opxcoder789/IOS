import { motion } from "motion/react";
import { Play, Music2, Radio, Search } from "lucide-react";

interface NavbarProps {
  currentScreen: "player" | "discover" | "newdrops";
  onNavigate: (screen: "player" | "discover" | "newdrops") => void;
}

export default function Navbar({ currentScreen, onNavigate }: NavbarProps) {
  const navItems = [
    { id: "player" as const, icon: Play, label: "Player" },
    { id: "discover" as const, icon: Music2, label: "Music" },
    { id: "newdrops" as const, icon: Radio, label: "Radio" },
    { id: "player" as const, icon: Search, label: "Search" }
  ];

  return (
    <div className="absolute bg-black bottom-0 box-border content-stretch flex gap-[55px] h-[73px] items-center justify-center left-0 px-[7.032px] py-[21px] right-0 shadow-[0px_-4px_7px_0px_rgba(0,0,0,0.05)]">
      {navItems.map((item, index) => {
        const Icon = item.icon;
        const isActive = currentScreen === item.id && index !== 3;
        
        return (
          <motion.button
            key={index}
            onClick={() => {
              if (index === 0) onNavigate("player");
              else if (index === 1) onNavigate("discover");
              else if (index === 2) onNavigate("newdrops");
            }}
            whileHover={{ scale: 1.15, y: -2 }}
            whileTap={{ scale: 0.9 }}
            className="relative"
            animate={isActive ? { y: -3 } : { y: 0 }}
            transition={{ type: "spring", stiffness: 400, damping: 15 }}
          >
            <motion.div
              animate={{
                color: isActive ? "#4C38CA" : "#BDBDBD"
              }}
              transition={{ duration: 0.3 }}
            >
              <Icon
                className="size-[40px]"
                fill="currentColor"
                strokeWidth={0}
              />
            </motion.div>
            {isActive && (
              <motion.div
                layoutId="activeIndicator"
                className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-2 h-2 rounded-full bg-[#4C38CA]"
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: "spring", stiffness: 500, damping: 20 }}
              />
            )}
          </motion.button>
        );
      })}
    </div>
  );
}
