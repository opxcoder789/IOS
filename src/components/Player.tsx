import { useEffect, useState } from "react";
import { motion } from "motion/react";
import { Repeat, Settings, Type, Timer, Shuffle, SkipBack, SkipForward, Pause, Play as PlayIcon, ArrowDownToLine } from "lucide-react";
import Navbar from "./Navbar";

interface PlayerProps {
  isPlaying: boolean;
  setIsPlaying: (playing: boolean) => void;
  progress: number;
  setProgress: (progress: number) => void;
  duration: number;
  currentSong: {
    title: string;
    artist: string;
    image: string;
  };
  onNavigate: (screen: "player" | "discover" | "newdrops") => void;
}

export default function Player({
  isPlaying,
  setIsPlaying,
  progress,
  setProgress,
  duration,
  currentSong,
  onNavigate
}: PlayerProps) {
  const [isDragging, setIsDragging] = useState(false);
  const [repeat, setRepeat] = useState(false);
  const [shuffle, setShuffle] = useState(false);

  // Auto-increment progress when playing
  useEffect(() => {
    if (isPlaying && !isDragging && progress < duration) {
      const timer = setInterval(() => {
        setProgress(progress + 1);
      }, 1000);
      return () => clearInterval(timer);
    }
  }, [isPlaying, progress, duration, isDragging, setProgress]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const handleProgressClick = (e: React.MouseEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const percentage = x / rect.width;
    setProgress(Math.floor(percentage * duration));
  };

  const handlePlayPause = () => {
    setIsPlaying(!isPlaying);
  };

  const handleSkipForward = () => {
    setProgress(Math.min(progress + 15, duration));
  };

  const handleSkipBack = () => {
    setProgress(Math.max(progress - 15, 0));
  };

  const progressPercentage = (progress / duration) * 100;

  return (
    <div className="bg-gradient-to-b from-[#9747ff] to-[#000000] overflow-clip relative rounded-[20px] size-full">
      {/* Top Handle */}
      <div className="absolute h-[5px] left-1/2 rounded-[12px] top-[55px] translate-x-[-50%] w-[45px] bg-white/70" />

      {/* Song Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="absolute flex flex-col leading-[0] left-[43px] top-[500px] translate-y-[-100%]"
      >
        <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] text-[24px] text-nowrap text-white whitespace-pre">
          {currentSong.title}
        </p>
      </motion.div>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="absolute flex flex-col leading-[0] left-[43px] top-[522px] translate-y-[-100%]"
      >
        <p className="font-['Inter:Regular',sans-serif] font-normal leading-[1.2] text-[18px] text-nowrap text-white whitespace-pre">
          {currentSong.artist}
        </p>
      </motion.div>

      {/* Album Art */}
      <motion.div
        className="absolute left-[calc(50%+0.5px)] size-[282px] top-[165px] translate-x-[-50%] rounded-full overflow-hidden"
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{
          scale: 1,
          opacity: 1,
          rotate: isPlaying ? 360 : 0
        }}
        transition={{
          scale: { duration: 0.5 },
          opacity: { duration: 0.5 },
          rotate: {
            duration: 20,
            repeat: Infinity,
            ease: "linear"
          }
        }}
      >
        <img
          alt="Album Art"
          className="block max-w-none size-full object-cover"
          src={currentSong.image}
        />
      </motion.div>

      {/* Progress Bar */}
      <motion.div 
        className="absolute h-[37px] left-[43px] top-[549px] w-[307px]"
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.35 }}
      >
        <div
          className="absolute h-[9px] left-0 top-0 w-full cursor-pointer"
          onClick={handleProgressClick}
        >
          <div className="relative w-full h-full">
            {/* Background */}
            <div className="absolute w-full h-[5px] top-[2px] bg-white/30 rounded-full" />
            {/* Progress */}
            <motion.div
              className="absolute h-[5px] top-[2px] bg-gradient-to-r from-white to-purple-300 rounded-full shadow-lg"
              style={{ width: `${progressPercentage}%` }}
              transition={{ duration: 0.1 }}
            />
            {/* Play Head */}
            <motion.div
              className="absolute size-[9px] bg-white rounded-full top-0 shadow-md"
              style={{ left: `${progressPercentage}%` }}
              drag="x"
              dragConstraints={{ left: 0, right: 307 }}
              dragElastic={0}
              dragMomentum={false}
              onDragStart={() => setIsDragging(true)}
              onDragEnd={(e, info) => {
                setIsDragging(false);
                const newProgress = Math.floor((info.point.x / 307) * duration);
                setProgress(Math.max(0, Math.min(newProgress, duration)));
              }}
              whileHover={{ scale: 1.5, boxShadow: "0 0 15px rgba(255,255,255,0.5)" }}
              whileTap={{ scale: 0.9 }}
              animate={isPlaying ? { boxShadow: ["0 0 5px rgba(255,255,255,0.3)", "0 0 10px rgba(255,255,255,0.5)", "0 0 5px rgba(255,255,255,0.3)"] } : {}}
              transition={{ duration: 2, repeat: Infinity }}
            />
          </div>
        </div>

        {/* Time Labels */}
        <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[28px] leading-[0] left-0 text-[11px] text-[rgba(235,235,245,0.6)] text-nowrap top-[9px] tracking-[0.066px] w-full">
          <div className="absolute flex flex-col justify-end left-0 top-[28px] translate-y-[-100%]">
            <p className="leading-[13px] text-nowrap whitespace-pre">{formatTime(progress)}</p>
          </div>
          <div className="absolute flex flex-col justify-end right-0 text-right top-[28px] translate-y-[-100%]">
            <p className="leading-[13px] text-nowrap whitespace-pre">-{formatTime(duration - progress)}</p>
          </div>
        </div>
      </motion.div>

      {/* Control Options */}
      <motion.div 
        className="absolute content-stretch flex gap-[10px] items-start left-[9px] top-[96px]"
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4, staggerChildren: 0.1 }}
      >
        <motion.button
          whileHover={{ scale: 1.15, rotate: 180 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setRepeat(!repeat)}
          className="p-3"
          animate={{ color: repeat ? "#ffffff" : "#ABABAB" }}
        >
          <Repeat className="size-6" />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.15, rotate: 90 }} 
          whileTap={{ scale: 0.9 }} 
          className="p-3"
        >
          <Settings className="size-6 text-[#ABABAB]" />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.15 }} 
          whileTap={{ scale: 0.9 }} 
          className="p-3"
        >
          <Type className="size-6 text-[#ABABAB]" />
        </motion.button>
        <motion.button 
          whileHover={{ scale: 1.15 }} 
          whileTap={{ scale: 0.9 }} 
          className="p-3"
        >
          <Timer className="size-6 text-[#ABABAB]" />
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.15 }}
          whileTap={{ scale: 0.9 }}
          onClick={() => setShuffle(!shuffle)}
          className="p-3"
          animate={{ color: shuffle ? "#ffffff" : "#ABABAB" }}
        >
          <Shuffle className="size-6" />
        </motion.button>
      </motion.div>

      {/* Play Controls */}
      <motion.div 
        className="absolute h-[74px] left-[33px] top-[613px] w-[327px] flex items-center justify-between"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        {/* Minimize */}
        <motion.button 
          whileHover={{ scale: 1.15, y: -2 }} 
          whileTap={{ scale: 0.9 }}
        >
          <div className="size-6 flex items-center justify-center">
            <div className="flex gap-1">
              <motion.div 
                className="w-1.5 h-6 bg-[#ABABAB] rounded"
                whileHover={{ scaleY: 0.7 }}
              />
              <motion.div 
                className="w-1.5 h-6 bg-[#ABABAB] rounded"
                whileHover={{ scaleY: 0.7 }}
              />
            </div>
          </div>
        </motion.button>

        {/* Skip Back */}
        <motion.button
          whileHover={{ scale: 1.15, x: -3 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleSkipBack}
        >
          <SkipBack className="size-6 text-[#F4EFEF] fill-[#F4EFEF]" />
        </motion.button>

        {/* Play/Pause */}
        <motion.button
          className="size-[74px] bg-white rounded-full flex items-center justify-center shadow-lg"
          whileHover={{ scale: 1.08, boxShadow: "0 20px 25px -5px rgba(0, 0, 0, 0.3)" }}
          whileTap={{ scale: 0.92 }}
          onClick={handlePlayPause}
        >
          <motion.div
            initial={false}
            animate={{ 
              scale: isPlaying ? 1 : 1,
              rotate: isPlaying ? 0 : 0 
            }}
            transition={{ duration: 0.2 }}
          >
            {isPlaying ? (
              <Pause className="size-8 text-[#383344] fill-[#383344]" />
            ) : (
              <PlayIcon className="size-8 text-[#383344] fill-[#383344] ml-1" />
            )}
          </motion.div>
        </motion.button>

        {/* Skip Forward */}
        <motion.button
          whileHover={{ scale: 1.15, x: 3 }}
          whileTap={{ scale: 0.9 }}
          onClick={handleSkipForward}
        >
          <SkipForward className="size-6 text-[#F4EFEF] fill-[#F4EFEF]" />
        </motion.button>

        {/* Download */}
        <motion.button 
          whileHover={{ scale: 1.15, y: -2 }} 
          whileTap={{ scale: 0.9 }}
        >
          <ArrowDownToLine className="size-6 text-[#ABABAB]" />
        </motion.button>
      </motion.div>

      {/* Bottom Navigation */}
      <Navbar currentScreen="player" onNavigate={onNavigate} />
    </div>
  );
}
