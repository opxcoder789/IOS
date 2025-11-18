import { useState } from "react";
import { motion } from "motion/react";
import svgPaths from "../imports/svg-9vtgh7dxdi";
import imgArtistCard from "figma:asset/9e12128e93f96c783f252920e34ec46977710e69.png";
import imgArtistCard1 from "figma:asset/2467b7f9dd075345ec67a6de23425f6604e29a7e.png";
import imgArtistCard2 from "figma:asset/745f2209104f3fae7031fc07d179fabc95835865.png";
import imgArtistCard3 from "figma:asset/709b188d60c5958420529c5991a0be5090d1d5d7.png";
import imgArtistCard4 from "figma:asset/47c09b1026585d27067f164d24a59a0a6c4a06cd.png";
import imgArtistCard5 from "figma:asset/df3be43b9b125ff62bd42f5591dc8dd286782890.png";
import imgArtistCard6 from "figma:asset/e8ecbfe2cbdaa4e68ecfed3bee00ef9d9e9cd5e3.png";

interface DiscoverProps {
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
        <g clipPath="url(#clip0_1_1189)" id="Play">
          <g id="Vector"></g>
          <path d={svgPaths.p15792580} fill="var(--fill-0, #BDBDBD)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_1189">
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
          <path d="M44 0H0V44H44V0Z" fill="var(--fill-0, #4C38CA)" id="Vector" opacity="0" />
          <path d={svgPaths.p382e4680} fill="var(--fill-0, #4C38CA)" id="Vector_2" />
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
      <motion.div
        layoutId="activeIndicator"
        className="absolute -bottom-2 left-1/2 -translate-x-1/2 w-1 h-1 rounded-full bg-[#4C38CA]"
        transition={{ type: "spring", stiffness: 300, damping: 30 }}
      />
    </motion.div>
  );
}

function Radio() {
  return (
    <div className="absolute inset-[16.66%_6.25%_12.5%_6.25%]" data-name="radio">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 36 30">
        <g id="radio">
          <path d={svgPaths.p2ad02980} fill="var(--fill-0, #BDBDBD)" id="Vector" />
          <path d={svgPaths.p3bb74200} fill="var(--fill-0, #BDBDBD)" id="Vector_2" />
          <path d={svgPaths.p3f702180} fill="var(--fill-0, #BDBDBD)" id="Vector_3" />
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
    </motion.div>
  );
}

function Search() {
  return (
    <motion.div 
      className="relative shrink-0 size-[34px] cursor-pointer" 
      data-name="Search"
      whileHover={{ scale: 1.1 }}
      whileTap={{ scale: 0.9 }}
    >
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
        <g clipPath="url(#clip0_1_1181)" id="Search">
          <path d={svgPaths.p197d7300} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </g>
        <defs>
          <clipPath id="clip0_1_1181">
            <rect fill="white" height="34" width="34" />
          </clipPath>
        </defs>
      </svg>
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

function Button({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  return (
    <motion.div 
      className="absolute box-border content-stretch flex gap-[10px] items-center justify-center left-[4px] p-[10px] top-[465px] cursor-pointer" 
      data-name="Button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[24px] text-nowrap text-white whitespace-pre">Trending Right Now</p>
      <motion.div 
        className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" 
        style={{ "--transform-inner-width": "12.984375", "--transform-inner-height": "6.984375" } as React.CSSProperties}
        animate={{ rotate: expanded ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex-none rotate-[270deg]">
          <div className="h-[7px] relative w-[13px]" data-name="Vector">
            <div className="absolute inset-[-14.29%_-7.69%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 9">
                <path d="M14 1L7.5 8L1 1" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function Button1({ expanded, onToggle }: { expanded: boolean; onToggle: () => void }) {
  return (
    <motion.div 
      className="absolute box-border content-stretch flex gap-[10px] items-center justify-center left-[5px] p-[10px] top-[136px] cursor-pointer" 
      data-name="Button"
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={onToggle}
    >
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[24px] text-nowrap text-white whitespace-pre">Categories</p>
      <motion.div 
        className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" 
        style={{ "--transform-inner-width": "12.984375", "--transform-inner-height": "6.984375" } as React.CSSProperties}
        animate={{ rotate: expanded ? 180 : 0 }}
        transition={{ duration: 0.3 }}
      >
        <div className="flex-none rotate-[270deg]">
          <div className="h-[7px] relative w-[13px]" data-name="Vector">
            <div className="absolute inset-[-14.29%_-7.69%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 9">
                <path d="M14 1L7.5 8L1 1" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}

function ArtistCard({ image }: { image: string }) {
  return (
    <div className="h-[186px] relative rounded-[10px] shrink-0 w-[216px]" data-name="Artist_Card">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={image} />
    </div>
  );
}

function SingleCover({ image }: { image: string }) {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[186px] items-start left-0 top-0" data-name="Single_cover">
      <ArtistCard image={image} />
    </div>
  );
}

function Frame({ title, artist, image, onClick }: { title: string; artist: string; image: string; onClick: () => void }) {
  return (
    <motion.div 
      className="h-[242px] relative shrink-0 w-[216px] cursor-pointer"
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
      onClick={onClick}
    >
      <SingleCover image={image} />
      <motion.div
        className="absolute inset-0 rounded-[10px] overflow-hidden"
        initial={{ opacity: 0 }}
        whileHover={{ opacity: 1 }}
      >
        <div className="absolute inset-0 bg-black/40 flex items-center justify-center rounded-[10px]">
          <motion.div
            whileHover={{ scale: 1.2 }}
            className="size-12 bg-white/90 rounded-full flex items-center justify-center"
          >
            <div className="w-0 h-0 border-l-[12px] border-l-black border-t-[8px] border-t-transparent border-b-[8px] border-b-transparent ml-1" />
          </motion.div>
        </div>
      </motion.div>
      <p className="absolute font-['Inter:Light',sans-serif] font-light h-[33px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[223px] w-[159px]">{title}</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium h-[26px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[197px] w-[255px]">{artist}</p>
    </motion.div>
  );
}

function SongCard({ title, artist, image, onClick }: { title: string; artist: string; image: string; onClick: () => void }) {
  return (
    <div className="content-stretch flex flex-col h-[242px] items-start relative shrink-0 w-[216px]" data-name="Song_Card">
      <Frame title={title} artist={artist} image={image} onClick={onClick} />
    </div>
  );
}

function SongsHorizontal({ onSongClick }: { onSongClick: (song: { title: string; artist: string; image: string }) => void }) {
  const songs = [
    { title: "Dreaming", artist: "Jim Sings", image: imgArtistCard },
    { title: "La Questa", artist: "Mila Morano", image: imgArtistCard1 },
    { title: "Get Money", artist: "Lil Storm", image: imgArtistCard2 },
    { title: "In My Lambo", artist: "Pat Durk", image: imgArtistCard3 }
  ];

  return (
    <div className="absolute left-[15px] top-[510px] w-[378px] overflow-x-auto overflow-y-hidden custom-scrollbar" data-name="Songs_Horizontal">
      <motion.div 
        className="content-stretch flex gap-[21px] items-start"
        drag="x"
        dragConstraints={{ left: -600, right: 0 }}
        dragElastic={0.1}
      >
        {songs.map((song, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <SongCard 
              title={song.title} 
              artist={song.artist} 
              image={song.image}
              onClick={() => onSongClick(song)}
            />
          </motion.div>
        ))}
      </motion.div>
    </div>
  );
}

function ArtistCard4() {
  return (
    <motion.div 
      className="h-[243px] overflow-clip relative rounded-[10px] shrink-0 w-[269px] cursor-pointer" 
      data-name="Artist_Card"
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <div className="absolute inset-0 overflow-hidden rounded-[10px]">
          <motion.img 
            alt="" 
            className="absolute h-[138.5%] left-0 max-w-none top-[0.28%] w-full" 
            src={imgArtistCard4}
            whileHover={{ scale: 1.1 }}
            transition={{ duration: 0.3 }}
          />
        </div>
        <div className="absolute inset-0 rounded-[10px]" />
      </div>
      <motion.p 
        className="absolute font-['MuseoModerno:Bold',sans-serif] font-bold leading-[1.5] left-[20px] text-[50px] text-nowrap text-white top-[168px] whitespace-pre"
        whileHover={{ scale: 1.05 }}
      >
        Hip-Hop
      </motion.p>
    </motion.div>
  );
}

function SingleCover4() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Single_cover">
      <ArtistCard4 />
    </div>
  );
}

function ArtistCard5() {
  return (
    <motion.div 
      className="h-[243px] overflow-clip relative rounded-[10px] shrink-0 w-[269px] cursor-pointer" 
      data-name="Artist_Card"
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <motion.img 
          alt="" 
          className="absolute max-w-none object-50%-50% object-cover rounded-[10px] size-full" 
          src={imgArtistCard5}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 rounded-[10px]" />
      </div>
      <motion.p 
        className="absolute font-['Kyiv*Type_Serif:Bold',sans-serif] font-bold leading-[1.5] left-[20px] text-[50px] text-nowrap text-white top-[168px] whitespace-pre" 
        style={{ fontVariationSettings: "'CONT' 0" }}
        whileHover={{ scale: 1.05 }}
      >
        Trap
      </motion.p>
    </motion.div>
  );
}

function SingleCover5() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Single_cover">
      <ArtistCard5 />
    </div>
  );
}

function ArtistCard6() {
  return (
    <motion.div 
      className="h-[243px] overflow-clip relative rounded-[10px] shrink-0 w-[269px] cursor-pointer" 
      data-name="Artist_Card"
      whileHover={{ scale: 1.05, y: -10 }}
      whileTap={{ scale: 0.95 }}
    >
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <motion.img 
          alt="" 
          className="absolute max-w-none object-50%-50% object-cover rounded-[10px] size-full" 
          src={imgArtistCard6}
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />
        <div className="absolute inset-0 rounded-[10px]" />
      </div>
      <motion.p 
        className="absolute font-['Imbue:Bold',sans-serif] font-bold leading-[1.5] left-[20px] text-[50px] text-nowrap text-white top-[168px] whitespace-pre"
        whileHover={{ scale: 1.05 }}
      >
        Country Music
      </motion.p>
    </motion.div>
  );
}

function SingleCover6() {
  return (
    <div className="content-stretch flex flex-col gap-[10px] items-start relative shrink-0" data-name="Single_cover">
      <ArtistCard6 />
    </div>
  );
}

function CategoriesListHorizontal() {
  return (
    <div className="absolute left-[13px] top-[183px] w-[380px] overflow-x-auto overflow-y-hidden custom-scrollbar" data-name="Categories_list_horizontal">
      <motion.div 
        className="content-stretch flex gap-[22px] items-start"
        drag="x"
        dragConstraints={{ left: -400, right: 0 }}
        dragElastic={0.1}
      >
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0 }}>
          <SingleCover4 />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.1 }}>
          <SingleCover5 />
        </motion.div>
        <motion.div initial={{ opacity: 0, x: 50 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
          <SingleCover6 />
        </motion.div>
      </motion.div>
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

function Frame4() {
  return (
    <motion.div 
      className="absolute h-[38px] left-[calc(37.5%-21.88px)] top-[78px] translate-x-[-50%] w-[211px]"
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[1.2] left-0 not-italic text-[#b7a9ff] text-[40px] text-nowrap top-0 whitespace-pre">Discover</p>
      <Account />
    </motion.div>
  );
}

export default function Discover({ onNavigate, setCurrentSong, setIsPlaying }: DiscoverProps) {
  const [categoriesExpanded, setCategoriesExpanded] = useState(false);
  const [trendingExpanded, setTrendingExpanded] = useState(false);

  const handleSongClick = (song: { title: string; artist: string; image: string }) => {
    setCurrentSong(song);
    setIsPlaying(true);
    onNavigate("player");
  };

  return (
    <div className="bg-black overflow-clip relative rounded-[20px] size-full" data-name="Discover">
      <Navbar onNavigate={onNavigate} />
      <Button expanded={trendingExpanded} onToggle={() => setTrendingExpanded(!trendingExpanded)} />
      <Button1 expanded={categoriesExpanded} onToggle={() => setCategoriesExpanded(!categoriesExpanded)} />
      <SongsHorizontal onSongClick={handleSongClick} />
      <CategoriesListHorizontal />
      <Frame4 />
    </div>
  );
}
