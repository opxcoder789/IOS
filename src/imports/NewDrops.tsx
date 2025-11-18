import svgPaths from "./svg-rxl234pdti";
import imgArtistCard from "figma:asset/65925c20f1972aea40f5557bcfc61b248e4c97d0.png";
import imgArtistCard1 from "figma:asset/e8ecbfe2cbdaa4e68ecfed3bee00ef9d9e9cd5e3.png";
import imgArtistCard2 from "figma:asset/05c9bbd4f56e02bad4d9dd4519589e63168ed4ae.png";
import imgArtistCard3 from "figma:asset/c82537a8b36a0fa0ef22c3ec7482be8fb099a1da.png";
import imgArtistCard4 from "figma:asset/358300b759778af7d1856992eaeff33865123e24.png";
import imgArtistCard5 from "figma:asset/6b56eb2356e758066be55d5e017f5df87d507681.png";

function Play() {
  return (
    <div className="relative shrink-0 size-[40px]" data-name="Play">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 40 40">
        <g clipPath="url(#clip0_1_548)" id="Play">
          <g id="Vector"></g>
          <path d={svgPaths.p15792580} fill="var(--fill-0, #4C38CA)" id="Vector_2" />
        </g>
        <defs>
          <clipPath id="clip0_1_548">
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
          <path d="M44 0H0V44H44V0Z" fill="var(--fill-0, #BDBDBD)" id="Vector" opacity="0" />
          <path d={svgPaths.p382e4680} fill="var(--fill-0, #BDBDBD)" id="Vector_2" />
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
    <div className="overflow-clip relative shrink-0 size-[34px]" data-name="Search">
      <div className="absolute bottom-[0.28%] left-0 right-[0.28%] top-0" data-name="Vector">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 34 34">
          <path d={svgPaths.p197d7300} fill="var(--fill-0, #BDBDBD)" id="Vector" />
        </svg>
      </div>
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

function Frame11() {
  return (
    <div className="absolute h-[38px] left-[calc(37.5%+13.13px)] top-[78px] translate-x-[-50%] w-[281px]">
      <p className="absolute font-['Inter:Bold',sans-serif] font-bold leading-[1.2] left-0 not-italic text-[#b7a9ff] text-[40px] text-nowrap top-0 whitespace-pre">New Drops</p>
      <Account />
    </div>
  );
}

function Play1() {
  return (
    <div className="absolute left-[295px] size-[54px] top-[10px]" data-name="Play">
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
    </div>
  );
}

function Frame() {
  return (
    <div className="basis-0 bg-[#8877f2] grow min-h-px min-w-px overflow-clip relative shrink-0 w-full">
      <Play1 />
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[74px] items-center justify-center left-1/2 top-[169px] translate-x-[-50%] w-[367px]">
      <Frame />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[30px] leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[20px] text-white top-[3px] w-[159px]">Emma stone</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[14px] text-nowrap text-white top-[31px] whitespace-pre">Without You</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[10px] text-nowrap text-white top-[54px] whitespace-pre">Single - 2023</p>
    </div>
  );
}

function ArtistCard() {
  return (
    <div className="absolute h-[243px] left-0 overflow-clip rounded-[10px] top-0 w-[367px]" data-name="Artist_Card">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgArtistCard} />
      <Frame1 />
    </div>
  );
}

function ArtistCard1() {
  return (
    <div className="h-[243px] relative shrink-0 w-[367px]" data-name="Artist_Card">
      <ArtistCard />
    </div>
  );
}

function Play2() {
  return (
    <div className="absolute left-[295px] size-[54px] top-[10px]" data-name="Play">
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
    </div>
  );
}

function Frame3() {
  return (
    <div className="basis-0 bg-[#8877f2] grow min-h-px min-w-px overflow-clip relative shrink-0 w-full">
      <Play2 />
    </div>
  );
}

function Frame4() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[74px] items-center justify-center left-1/2 top-[169px] translate-x-[-50%] w-[367px]">
      <Frame3 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[30px] leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[20px] text-white top-[3px] w-[159px]">Emma stone</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[14px] text-nowrap text-white top-[31px] whitespace-pre">Without You</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[10px] text-nowrap text-white top-[54px] whitespace-pre">Single - 2023</p>
    </div>
  );
}

function ArtistCard2() {
  return (
    <div className="absolute h-[243px] left-0 overflow-clip rounded-[10px] top-0 w-[367px]" data-name="Artist_Card">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <div className="absolute bg-white inset-0 rounded-[10px]" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[10px] size-full" src={imgArtistCard1} />
      </div>
      <Frame4 />
    </div>
  );
}

function ArtistCard3() {
  return (
    <div className="h-[243px] relative shrink-0 w-[367px]" data-name="Artist_Card">
      <ArtistCard2 />
    </div>
  );
}

function Play3() {
  return (
    <div className="absolute left-[295px] size-[54px] top-[10px]" data-name="Play">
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
    </div>
  );
}

function Frame5() {
  return (
    <div className="basis-0 bg-[#8877f2] grow min-h-px min-w-px overflow-clip relative shrink-0 w-full">
      <Play3 />
    </div>
  );
}

function Frame6() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[74px] items-center justify-center left-1/2 top-[169px] translate-x-[-50%] w-[367px]">
      <Frame5 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[30px] leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[20px] text-white top-[3px] w-[159px]">Emma stone</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[14px] text-nowrap text-white top-[31px] whitespace-pre">Without You</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[10px] text-nowrap text-white top-[54px] whitespace-pre">Single - 2023</p>
    </div>
  );
}

function ArtistCard4() {
  return (
    <div className="absolute h-[243px] left-0 overflow-clip rounded-[10px] top-0 w-[367px]" data-name="Artist_Card">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <div className="absolute bg-white inset-0 rounded-[10px]" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[10px] size-full" src={imgArtistCard2} />
      </div>
      <Frame6 />
    </div>
  );
}

function ArtistCard5() {
  return (
    <div className="h-[243px] relative rounded-[10px] shrink-0 w-[367px]" data-name="Artist_Card">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none rounded-[10px] size-full" src={imgArtistCard3} />
      <ArtistCard4 />
    </div>
  );
}

function Play4() {
  return (
    <div className="absolute left-[295px] size-[54px] top-[10px]" data-name="Play">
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
    </div>
  );
}

function Frame7() {
  return (
    <div className="basis-0 bg-[#8877f2] grow min-h-px min-w-px overflow-clip relative shrink-0 w-full">
      <Play4 />
    </div>
  );
}

function Frame8() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[74px] items-center justify-center left-1/2 top-[169px] translate-x-[-50%] w-[367px]">
      <Frame7 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[30px] leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[20px] text-white top-[3px] w-[159px]">Emma stone</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[14px] text-nowrap text-white top-[31px] whitespace-pre">Without You</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[10px] text-nowrap text-white top-[54px] whitespace-pre">Single - 2023</p>
    </div>
  );
}

function ArtistCard6() {
  return (
    <div className="absolute h-[243px] left-0 overflow-clip rounded-[10px] top-0 w-[367px]" data-name="Artist_Card">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <div className="absolute bg-white inset-0 rounded-[10px]" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[10px] size-full" src={imgArtistCard4} />
      </div>
      <Frame8 />
    </div>
  );
}

function ArtistCard7() {
  return (
    <div className="h-[243px] relative shrink-0 w-[367px]" data-name="Artist_Card">
      <img alt="" className="absolute inset-0 max-w-none object-50%-50% object-cover pointer-events-none size-full" src={imgArtistCard4} />
      <ArtistCard6 />
    </div>
  );
}

function Play5() {
  return (
    <div className="absolute left-[295px] size-[54px] top-[10px]" data-name="Play">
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
    </div>
  );
}

function Frame9() {
  return (
    <div className="basis-0 bg-[#8877f2] grow min-h-px min-w-px overflow-clip relative shrink-0 w-full">
      <Play5 />
    </div>
  );
}

function Frame10() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] h-[74px] items-center justify-center left-1/2 top-[169px] translate-x-[-50%] w-[367px]">
      <Frame9 />
      <p className="absolute font-['Inter:Semi_Bold',sans-serif] font-semibold h-[30px] leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[20px] text-white top-[3px] w-[159px]">Emma stone</p>
      <p className="absolute font-['Inter:Medium',sans-serif] font-medium leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[14px] text-nowrap text-white top-[31px] whitespace-pre">Without You</p>
      <p className="absolute font-['Inter:Regular',sans-serif] font-normal leading-[1.5] left-[calc(50%-165.5px)] not-italic text-[10px] text-nowrap text-white top-[54px] whitespace-pre">Single - 2023</p>
    </div>
  );
}

function ArtistCard8() {
  return (
    <div className="absolute h-[243px] left-0 overflow-clip rounded-[10px] top-0 w-[367px]" data-name="Artist_Card">
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none rounded-[10px]">
        <div className="absolute bg-white inset-0 rounded-[10px]" />
        <img alt="" className="absolute max-w-none object-50%-50% object-cover rounded-[10px] size-full" src={imgArtistCard5} />
      </div>
      <Frame10 />
    </div>
  );
}

function ArtistCard9() {
  return (
    <div className="h-[243px] relative shrink-0 w-[367px]" data-name="Artist_Card">
      <ArtistCard8 />
    </div>
  );
}

function Frame2() {
  return (
    <div className="absolute box-border content-stretch flex flex-col gap-[25px] h-[646px] items-start left-1/2 overflow-x-clip overflow-y-auto pb-[10px] pt-0 px-0 top-[133px] translate-x-[-50%]">
      <ArtistCard1 />
      <ArtistCard3 />
      <ArtistCard5 />
      <ArtistCard7 />
      <ArtistCard9 />
    </div>
  );
}

export default function NewDrops() {
  return (
    <div className="bg-black overflow-clip relative rounded-[20px] size-full" data-name="New_Drops">
      <Navbar />
      <Frame11 />
      <Frame2 />
    </div>
  );
}