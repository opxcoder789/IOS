import { motion } from "motion/react";
import svgPaths from "../imports/svg-rxl234pdti";
import imgArtistCard from "figma:asset/65925c20f1972aea40f5557bcfc61b248e4c97d0.png";
import imgArtistCard1 from "figma:asset/e8ecbfe2cbdaa4e68ecfed3bee00ef9d9e9cd5e3.png";
import imgArtistCard2 from "figma:asset/05c9bbd4f56e02bad4d9dd4519589e63168ed4ae.png";
import imgArtistCard3 from "figma:asset/c82537a8b36a0fa0ef22c3ec7482be8fb099a1da.png";
import imgArtistCard4 from "figma:asset/358300b759778af7d1856992eaeff33865123e24.png";
import imgArtistCard5 from "figma:asset/6b56eb2356e758066be55d5e017f5df87d507681.png";

interface NewDropsProps {
  onNavigate: (screen: "player" | "discover" | "newdrops") => void;
  setCurrentSong: (song: { title: string; artist: string; image: string }) => void;
  setIsPlaying: (playing: boolean) => void;
}

function Play({ onClick }: { onClick?: () => void }) {
  return (
    <motion.div 
      className="relative shrink-0 size-[40px] cursor-pointer" 
      data-name="Play"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g clipPath="url(#clip0_1_548)" id="Play">
          <g id="Vector"></g>
          <path d={svgPaths.p15792580} fill="var(--fill-0, #BDBDBD)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_548">
            <rect fill="white" height="40" width="40" />
          </clipPath>
        </defs>
      </svg>
    </motion.div>
  );
}

function Layer() {
  return (
    <div className="absolute contents inset-0" data-name="Layer 2">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 44 44">
        <g id="music">
          <path d="M44 0H0V44H44V0Z" fill="var(--fill-0, #BDBDBD)" id="Vector" opacity="0" />
          <path d={svgPaths.p382e4680} fill="var(--fill-0, #BDBDBD)" id="Vector_2" />
        </g>
      </svg>
    </div>
  );
}

function Music({ onClick }: { onClick?: () => void }) {
  return (
    <motion.div 
      className="overflow-clip relative shrink-0 size-[44px] cursor-pointer" 
      data-name="Music"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
    >
      <Layer />
    </motion.div>
  );
}

function Radio() {
  return (
    <div className="absolute inset-[16.66%_6.25%_12.5%_6.25%]" data-name="radio">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 30">
        <g id="radio">
          <path d={svgPaths.p2ad02980} fill="var(--fill-0, #4C38CA)" id="Vector" />
          <path d={svgPaths.p3bb74200} fill="var(--fill-0, #4C38CA)" id="Vector_2" />
          <path d={svgPaths.p3f702180} fill="var(--fill-0, #4C38CA)" id="Vector_3" />
        </g>
      </svg>
    </div>
  );
}

function Layer1() {
  return (
    <div className="absolute contents inset-[16.66%_6.25%_12.5%_6.25%]" data-name="Layer 2">
      <Radio />
    </div>
  );
}

function Radio1({ onClick }: { onClick?: () => void }) {
  return (
    <motion.div 
      className="overflow-clip relative shrink-0 size-[41px] cursor-pointer" 
      data-name="Radio"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
    >
      <Layer1 />
      <motion.div
        layoutId="activeIndicator"
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#4C38CA]"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
    </motion.div>
  );
}

function Search() {
  return (
    <motion.div 
      className="overflow-clip relative shrink-0 size-[34px] cursor-pointer" 
      data-name="Search"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <div className="absolute bottom-[0.28%] left-0 right-[0.28%] top-0" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
          <path d={svgPaths.p197d7300} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </svg>
      </div>
    </motion.div>
  );
}

function Navbar({ onNavigate }: { onNavigate: (screen: "player" | "discover" | "newdrops") => void }) {
  return (
    <div className="absolute bg-black bottom-0 box-border content-stretch flex gap-[55px] h-[73px] items-center justify-center left-0 px-[7.032px] py-[21px] right-0 shadow-[0px_-4px_7px_0px_rgba(0,0,0,0.05)]" data-name="Navbar">
      <Play onClick={() => onNavigate("player")} />
      <Music onClick={() => onNavigate("discover")} />
      <Radio1 onClick={() => onNavigate("newdrops")} />
      <Search />
    </div>
  );
}

function Account() {
  return (
    <motion.div 
      className="absolute left-[315px] size-[40px] top-[-5px] cursor-pointer" 
      data-name="account"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g clipPath="url(#clip0_1_262)" id="account">
          <g id="Vector"></g>
          <path d={svgPaths.p3f2615c0} fill="var(--fill-0, #B7A9FF)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_262">
            <rect fill="white" height="40" width="40" />
          </clipPath>
        </defs>
      </svg>
    </motion.div>
  );
}

function Frame11() {
  return (
    <motion.div 
      className="absolute h-[38px] left-[calc(37.5%+13.13px)] top-[78px] translate-x-[-50%] w-[281px]"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[1.2] left-0 not-italic text-[#b7a9ff] text-[40px] text-nowrap top-0 whitespace-pre">New Drops</p>
      <Account />
    </motion.div>
  );
}

function Play1({ onClick }: { onClick?: () => void }) {
  return (
    <motion.div 
      className="absolute left-[295px] size-[54px] top-[10px] cursor-pointer" 
      data-name="Play"
      whileHover={{ scale: 1.15, rotate: 90 }}
      whileTap={{ scale: 0.9 }}
      onClick={onClick}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 54 54">
        <g clipPath="url(#clip0_1_266)" id="Play">
          <g id="Vector"></g>
          <path d={svgPaths.p183d2580} fill="var(--fill-0, #F4F4F4)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_266">
            <rect fill="white" height="54" width="54" />
          </clipPath>
        </defs>
      </svg>
    </motion.div>
  );
}

const songs = [
  { title: "Without You", artist: "Emma Stone", year: "2023", image: imgArtistCard },
  { title: "Midnight Dreams", artist: "Emma Stone", year: "2023", image: imgArtistCard1 },
  { title: "Echo Valley", artist: "Emma Stone", year: "2023", image: imgArtistCard2 },
  { title: "Crystal Sky", artist: "Emma Stone", year: "2023", image: imgArtistCard3 },
  { title: "Neon Lights", artist: "Emma Stone", year: "2023", image: imgArtistCard4 }
];

function SongCard({ song, index, onClick }: { song: typeof songs[0]; index: number; onClick: () => void }) {
  return (
    <motion.div 
      className="h-[243px] relative shrink-0 w-[367px]"
      initial={{ opacity: 0, y: 30 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1, duration: 0.5 }}
      whileHover={{ scale: 1.02, y: -5 }}
      whileTap={{ scale: 0.98 }}
    >
      <div className="absolute h-[243px] left-0 overflow-clip rounded-[10px] top-0 w-[367px]" data-name="Artist_Card">
        <motion.img 
          alt={song.title} 
          className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" 
          src={song.image}
          whileHover={{ scale: 1.05 }}
          transition={{ duration: 0.4 }}
        />
        <div className="absolute content-stretch flex flex-col gap-[10px] h-[74px] items-center justify-center left-1/2 top-[169px] translate-x-[-50%] w-[367px]">
          <div className="basis-0 bg-[#8877f2]/80 backdrop-blur-sm grow min-h-px min-w-px overflow-clip relative shrink-0 w-full rounded-b-[10px]">
            <Play1 onClick={onClick} />
          </div>
          <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[30px] leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[20px] text-white top-[3px] w-[159px]">{song.artist}</p>
          <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[14px] text-nowrap text-white top-[31px] whitespace-pre">{song.title}</p>
          <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[10px] text-nowrap text-white top-[54px] whitespace-pre">Single - {song.year}</p>
        </div>
      </div>
    </motion.div>
  );
}

export default function NewDrops({ onNavigate, setCurrentSong, setIsPlaying }: NewDropsProps) {
  const handlePlaySong = (song: typeof songs[0]) => {
    setCurrentSong({
      title: song.title,
      artist: song.artist,
      image: song.image
    });
    setIsPlaying(true);
    onNavigate("player");
  };

  return (
    <div className="bg-black overflow-clip relative rounded-[20px] size-full" data-name="New_Drops">
      <Navbar onNavigate={onNavigate} />
      <Frame11 />
      <div className="absolute box-border content-stretch flex flex-col gap-[25px] h-[646px] items-start left-1/2 overflow-x-clip overflow-y-auto pb-[10px] pt-0 px-0 top-[133px] translate-x-[-50%] custom-scrollbar">
        {songs.map((song, index) => (
          <SongCard 
            key={index}
            song={song}
            index={index}
            onClick={() => handlePlaySong(song)}
          />
        ))}
      </div>
    </div>
  );
}
