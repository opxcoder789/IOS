import svgPaths from "./svg-9vtgh7dxdi";
import imgArtistCard from "figma:asset/9e12128e93f96c783f252920e34ec46977710e69.png";
import imgArtistCard1 from "figma:asset/2467b7f9dd075345ec67a6de23425f6604e29a7e.png";
import imgArtistCard2 from "figma:asset/745f2209104f3fae7031fc07d179fabc95835865.png";
import imgArtistCard3 from "figma:asset/709b188d60c5958420529c5991a0be5090d1d5d7.png";
import imgArtistCard4 from "figma:asset/47c09b1026585d27067f164d24a59a0a6c4a06cd.png";
import imgArtistCard5 from "figma:asset/df3be43b9b125ff62bd42f5591dc8dd286782890.png";
import imgArtistCard6 from "figma:asset/e8ecbfe2cbdaa4e68ecfed3bee00ef9d9e9cd5e3.png";

function Play() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Play">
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
    </div>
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

function Music() {
  return (
    <div className="overflow-clip relative shrink-0 size-[44px]" data-name="Music">
      <Layer />
    </div>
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

function Radio1() {
  return (
    <div className="overflow-clip relative shrink-0 size-[41px]" data-name="Radio">
      <Layer1 />
    </div>
  );
}

function Search() {
  return (
    <div className="relative shrink-0 size-[34px]" data-name="Search">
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
    </div>
  );
}

function Navbar() {
  return (
    <div className="absolute bg-black bottom-0 box-border content-stretch flex gap-[55px] h-[73px] items-center justify-center left-0 px-[7.032px] py-[21px] right-0 shadow-[0px_-4px_7px_0px_rgba(0,0,0,0.05)]" data-name="Navbar">
      <Play />
      <Music />
      <Radio1 />
      <Search />
    </div>
  );
}

function Button() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-center justify-center left-[4px] p-[10px] top-[465px]" data-name="Button">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[24px] text-nowrap text-white whitespace-pre">Trending Right Now</p>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "12.984375", "--transform-inner-height": "6.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <div className="h-[7px] relative w-[13px]" data-name="Vector">
            <div className="absolute inset-[-14.29%_-7.69%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 9">
                <path d="M14 1L7.5 8L1 1" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function Button1() {
  return (
    <div className="absolute box-border content-stretch flex gap-[10px] items-center justify-center left-[5px] p-[10px] top-[136px]" data-name="Button">
      <p className="font-['Inter:Bold',sans-serif] font-bold leading-[1.2] not-italic relative shrink-0 text-[24px] text-nowrap text-white whitespace-pre">Categories</p>
      <div className="flex h-[calc(1px*((var(--transform-inner-width)*1)+(var(--transform-inner-height)*0)))] items-center justify-center relative shrink-0 w-[calc(1px*((var(--transform-inner-height)*1)+(var(--transform-inner-width)*0)))]" style={{ "--transform-inner-width": "12.984375", "--transform-inner-height": "6.984375" } as React.CSSProperties}>
        <div className="flex-none rotate-[270deg]">
          <div className="h-[7px] relative w-[13px]" data-name="Vector">
            <div className="absolute inset-[-14.29%_-7.69%]">
              <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 15 9">
                <path d="M14 1L7.5 8L1 1" id="Vector" stroke="var(--stroke-0, white)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
              </svg>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function ArtistCard() {
  return (
    <div className="h-[186px] relative rounded-[10px] shrink-0 w-[216px]" data-name="Artist_Card">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgArtistCard} />
    </div>
  );
}

function SingleCover() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[186px] items-start left-0 top-0" data-name="Single_cover">
      <ArtistCard />
    </div>
  );
}

function Frame() {
  return (
    <div className="h-[242px] relative shrink-0 w-[216px]">
      <SingleCover />
      <p className="absolute font-['Inter:Light',sans-serif] font-light h-[33px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[223px] w-[159px]">Dreaming</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium h-[26px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[197px] w-[255px]">Jim Sings</p>
    </div>
  );
}

function SongCard() {
  return (
    <div className="content-stretch flex flex-col h-[242px] items-start relative shrink-0 w-[216px]" data-name="Song_Card">
      <Frame />
    </div>
  );
}

function ArtistCard1() {
  return (
    <div className="h-[186px] relative rounded-[10px] shrink-0 w-[216px]" data-name="Artist_Card">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgArtistCard1} />
    </div>
  );
}

function SingleCover1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[186px] items-start left-0 top-0" data-name="Single_cover">
      <ArtistCard1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="h-[242px] relative shrink-0 w-[216px]">
      <SingleCover1 />
      <p className="absolute font-['Inter:Light',sans-serif] font-light h-[33px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[223px] w-[159px]">La Questa</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium h-[26px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[197px] w-[255px]">Mila Morano</p>
    </div>
  );
}

function SongCard1() {
  return (
    <div className="content-stretch flex flex-col h-[242px] items-start relative shrink-0 w-[216px]" data-name="Song_Card">
      <Frame1 />
    </div>
  );
}

function ArtistCard2() {
  return (
    <div className="h-[186px] relative rounded-[10px] shrink-0 w-[216px]" data-name="Artist_Card">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgArtistCard2} />
    </div>
  );
}

function SingleCover2() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[186px] items-start left-0 top-0" data-name="Single_cover">
      <ArtistCard2 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="h-[242px] relative shrink-0 w-[216px]">
      <SingleCover2 />
      <p className="absolute font-['Inter:Light',sans-serif] font-light h-[33px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[223px] w-[159px]">Get Money</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium h-[26px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[197px] w-[255px]">Lil Storm</p>
    </div>
  );
}

function SongCard2() {
  return (
    <div className="content-stretch flex flex-col h-[242px] items-start relative shrink-0 w-[216px]" data-name="Song_Card">
      <Frame2 />
    </div>
  );
}

function ArtistCard3() {
  return (
    <div className="h-[186px] relative rounded-[10px] shrink-0 w-[216px]" data-name="Artist_Card">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgArtistCard3} />
    </div>
  );
}

function SingleCover3() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[186px] items-start left-0 top-0" data-name="Single_cover">
      <ArtistCard3 />
    </div>
  );
}

function Frame3() {
  return (
    <div className="h-[242px] relative shrink-0 w-[216px]">
      <SingleCover3 />
      <p className="absolute font-['Inter:Light',sans-serif] font-light h-[33px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[223px] w-[159px]">In My Lambo</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium h-[26px] leading-[1.5] left-0 not-italic text-[#b6b6b6] text-[20px] top-[197px] w-[255px]">Pat Durk</p>
    </div>
  );
}

function SongCard3() {
  return (
    <div className="content-stretch flex flex-col h-[242px] items-start relative shrink-0 w-[216px]" data-name="Song_Card">
      <Frame3 />
    </div>
  );
}

function SongsHorizontal() {
  return (
    <div className="absolute content-stretch flex gap-[21px] items-start left-[15px] top-[510px] w-[378px]" data-name="Songs_Horizontal">
      <SongCard />
      <SongCard1 />
      <SongCard2 />
      <SongCard3 />
    </div>
  );
}

function ArtistCard4() {
  return (
    <div className="h-[243px] overflow-clip relative rounded-[10px] shrink-0 w-[269px]" data-name="Artist_Card">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <div className="absolute inset-0 overflow-hidden rounded-[10px]">
          <img alt="" className="absolute h-[138.5%] left-0 max-w-none top-[0.28%] w-full" src={imgArtistCard4} />
        </div>
        <div className="absolute inset-0 rounded-[10px]" />
      </div>
      <p className="absolute font-['MuseoModerno:Bold',sans-serif] font-bold leading-[1.5] left-[20px] text-[50px] text-nowrap text-white top-[168px] whitespace-pre">Hip-Hop</p>
    </div>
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
    <div className="h-[243px] overflow-clip relative rounded-[10px] shrink-0 w-[269px]" data-name="Artist_Card">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[10px] size-full" src={imgArtistCard5} />
        <div className="absolute inset-0 rounded-[10px]" />
      </div>
      <p className="absolute font-['Kyiv*Type_Serif:Bold',sans-serif] font-bold leading-[1.5] left-[20px] text-[50px] text-nowrap text-white top-[168px] whitespace-pre" style={{ fontVariationSettings: "'CONT' 0" }}>
        Trap
      </p>
    </div>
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
    <div className="h-[243px] overflow-clip relative rounded-[10px] shrink-0 w-[269px]" data-name="Artist_Card">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[10px] size-full" src={imgArtistCard6} />
        <div className="absolute inset-0 rounded-[10px]" />
      </div>
      <p className="absolute font-['Imbue:Bold',sans-serif] font-bold leading-[1.5] left-[20px] text-[50px] text-nowrap text-white top-[168px] whitespace-pre">Country Music</p>
    </div>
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
    <div className="absolute content-stretch flex gap-[22px] items-start left-[13px] top-[183px] w-[380px]" data-name="Categories_list_horizontal">
      <SingleCover4 />
      <SingleCover5 />
      <SingleCover6 />
    </div>
  );
}

function Account() {
  return (
    <div className="absolute left-[315px] size-[40px] top-[-5px]" data-name="account">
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
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute h-[38px] left-[calc(37.5%-21.88px)] top-[78px] translate-x-[-50%] w-[211px]">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[1.2] left-0 not-italic text-[#b7a9ff] text-[40px] text-nowrap top-0 whitespace-pre">Discover</p>
      <Account />
    </div>
  );
}

export default function Discover() {
  return (
    <div className="bg-black overflow-clip relative rounded-[20px] size-full" data-name="Discover">
      <Navbar />
      <Button />
      <Button1 />
      <SongsHorizontal />
      <CategoriesListHorizontal />
      <Frame4 />
    </div>
  );
}