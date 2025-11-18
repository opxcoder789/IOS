import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import Player from "./components/Player";
import NewDrops from "./components/NewDrops";
import Discover from "./components/Discover";

type Screen = "player" | "discover" | "newdrops";

export default function App() {
  const [currentScreen, setCurrentScreen] = useState<Screen>("discover");
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(10);
  const [duration] = useState(234); // 3:54 in seconds
  const [currentSong, setCurrentSong] = useState({
    title: "With The Clouds",
    artist: "Emma Volka",
    image: "https://images.unsplash.com/photo-1511379938547-c1f69419868d?w=600&q=80"
  });

  const pageVariants = {
    initial: { opacity: 0, x: 20 },
    animate: { opacity: 1, x: 0 },
    exit: { opacity: 0, x: -20 }
  };

  return (
    <div className="flex items-center justify-center min-h-screen bg-gray-900 p-4">
      <div className="w-full max-w-[393px] h-[852px] relative">
        <AnimatePresence mode="wait">
          {currentScreen === "player" && (
            <motion.div
              key="player"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Player
                isPlaying={isPlaying}
                setIsPlaying={setIsPlaying}
                progress={progress}
                setProgress={setProgress}
                duration={duration}
                currentSong={currentSong}
                onNavigate={setCurrentScreen}
              />
            </motion.div>
          )}
          {currentScreen === "discover" && (
            <motion.div
              key="discover"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Discover
                onNavigate={setCurrentScreen}
                setCurrentSong={setCurrentSong}
                setIsPlaying={setIsPlaying}
              />
            </motion.div>
          )}
          {currentScreen === "newdrops" && (
            <motion.div
              key="newdrops"
              variants={pageVariants}
              initial="initial"
              animate="animate"
              exit="exit"
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <NewDrops
                onNavigate={setCurrentScreen}
                setCurrentSong={setCurrentSong}
                setIsPlaying={setIsPlaying}
              />
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
