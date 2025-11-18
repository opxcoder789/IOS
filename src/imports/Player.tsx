import svgPaths from "./svg-8s15g1yikn";
import imgEllipse1 from "figma:asset/c1e29233d681b46860257385011ba2fe89899323.png";

function ContextualMenuMenuItem() {
  return (
    <div className="absolute h-[5px] left-1/2 rounded-[12px] top-[55px] translate-x-[-50%] w-[45px]" data-name="_ContextualMenu-menuItem" style={{ backgroundImage: "linear-gradient(90deg, rgba(20, 20, 20, 0.15) 0%, rgba(20, 20, 20, 0.15) 100%), linear-gradient(90deg, rgba(255, 255, 255, 0.7) 0%, rgba(255, 255, 255, 0.7) 100%)" }}>
      <div className="size-full">
        <div className="h-[5px] w-[45px]" />
      </div>
    </div>
  );
}

function Player() {
  return (
    <div className="absolute h-[9px] left-1/2 top-0 translate-x-[-50%] w-[307px]" data-name="Player">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 307 9">
        <g id="Player">
          <rect fill="var(--fill-0, #787880)" fillOpacity="0.32" height="5" id="Player Background" rx="2.5" width="307" y="2" />
          <circle cx="12.5" cy="4.5" fill="var(--fill-0, white)" id="Play Head" r="4.5" />
        </g>
      </svg>
    </div>
  );
}

function PlayerTimeline() {
  return (
    <div className="absolute font-['Inter:Regular',sans-serif] font-normal h-[28px] leading-[0] left-1/2 not-italic rounded-[16px] text-[11px] text-[rgba(235,235,245,0.6)] text-nowrap top-[9px] tracking-[0.066px] translate-x-[-50%] w-[307px]" data-name="Player Timeline">
      <div className="absolute flex flex-col justify-end left-0 top-[28px] translate-y-[-100%]">
        <p className="leading-[13px] text-nowrap whitespace-pre">00:10</p>
      </div>
      <div className="absolute flex flex-col justify-end right-0 text-right top-[28px] translate-y-[-100%]">
        <p className="leading-[13px] text-nowrap whitespace-pre">-3:44</p>
      </div>
    </div>
  );
}

function Player1() {
  return (
    <div className="absolute h-[37px] left-[43px] top-[549px] w-[307px]" data-name="Player">
      <Player />
      <PlayerTimeline />
    </div>
  );
}

function Repeat() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="repeat">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="repeat">
          <path d={svgPaths.p20153dc0} id="Vector" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p1e112990} id="Vector_2" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p112bb500} id="Vector_3" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d={svgPaths.p3861fb00} id="Vector_4" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Home() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center relative shrink-0 w-[75px]" data-name="Home">
      <Repeat />
    </div>
  );
}

function Group1() {
  return (
    <div className="absolute inset-[6.25%]">
      <div className="absolute inset-[-4.76%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 23 23">
          <g id="Group 161">
            <path d={svgPaths.p1a9356b0} id="Vector" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p7af5780} id="Vector_2" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Settings() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="settings">
      <Group1 />
    </div>
  );
}

function Orders() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center relative shrink-0 w-[75px]" data-name="Orders">
      <Settings />
    </div>
  );
}

function IconParkOutlineTextStyleOne() {
  return (
    <div className="relative shrink-0 size-[24px]" data-name="icon-park-outline:text-style-one">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="icon-park-outline:text-style-one">
          <path d={svgPaths.p106c2c00} id="Vector" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function Catalog() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center relative shrink-0 w-[75px]" data-name="Catalog">
      <IconParkOutlineTextStyleOne />
    </div>
  );
}

function TimerIcon() {
  return (
    <div className="absolute inset-[8.33%_12.5%_7.84%_12.5%]" data-name="Timer icon">
      <div className="absolute inset-[-4.97%_-5.56%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 23">
          <g id="Timer icon">
            <path d={svgPaths.p27cf4580} id="Vector" stroke="var(--stroke-1, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeMiterlimit="10" strokeWidth="2" />
            <path d="M9.47051 12.6471V8.41182" id="Vector_2" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M19 5.23537L16.8823 3.11772" id="Vector_3" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M7.35295 1L11.5882 1" id="Vector_4" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function Frame1() {
  return (
    <div className="absolute bottom-0 left-[2.08%] right-[-2.08%] top-0">
      <TimerIcon />
      <div className="absolute left-0 size-[24px] top-0" />
    </div>
  );
}

function IconBasket() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon Basket">
      <Frame1 />
    </div>
  );
}

function Basket() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center relative shrink-0 w-[75px]" data-name="Basket">
      <IconBasket />
    </div>
  );
}

function ShuffleTracksIcon() {
  return (
    <div className="absolute inset-[16.67%_14.58%_16.67%_10.42%]" data-name="Shuffle tracks icon">
      <div className="absolute inset-[-6.25%_-5.56%]">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 20 18">
          <g id="Shuffle tracks icon">
            <path d={svgPaths.pfe600} id="Vector" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d="M16 1L19 4L16 7" id="Vector_2" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p38f68080} id="Vector_3" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
            <path d={svgPaths.p29754080} id="Vector_4" stroke="var(--stroke-0, #ABABAB)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          </g>
        </svg>
      </div>
    </div>
  );
}

function IconProfile() {
  return (
    <div className="overflow-clip relative shrink-0 size-[24px]" data-name="Icon Profile">
      <ShuffleTracksIcon />
    </div>
  );
}

function Profile() {
  return (
    <div className="content-stretch flex flex-col gap-[2px] items-center relative shrink-0 w-[75px]" data-name="Profile">
      <IconProfile />
    </div>
  );
}

function AutoLayoutHorizontal() {
  return (
    <div className="[grid-area:1_/_1] box-border content-stretch flex items-start ml-0 mt-0 px-0 py-[4px] relative rounded-[14px]" data-name="Auto Layout Horizontal">
      <Home />
      <Orders />
      <Catalog />
      <Basket />
      <Profile />
    </div>
  );
}

function TabBar() {
  return (
    <div className="grid-cols-[max-content] grid-rows-[max-content] inline-grid leading-[0] place-items-start relative shrink-0" data-name="Tab bar">
      <AutoLayoutHorizontal />
    </div>
  );
}

function PlayOptions() {
  return (
    <div className="absolute content-stretch flex flex-col gap-[10px] items-start left-[9px] top-[96px]" data-name="Play_options">
      <TabBar />
    </div>
  );
}

function Frame() {
  return (
    <div className="absolute bottom-[8.78%] content-stretch flex gap-[8px] items-start left-1/2 top-[11.22%] translate-x-[-50%]">
      <div className="bg-[#383344] h-[32px] rounded-[10px] shrink-0 w-[7px]" />
      <div className="bg-[#383344] h-[32px] rounded-[10px] shrink-0 w-[7px]" />
    </div>
  );
}

function Pause() {
  return (
    <div className="absolute inset-[22.97%_43.73%_22.97%_44.04%] overflow-clip" data-name="pause">
      <Frame />
    </div>
  );
}

function Group() {
  return (
    <div className="absolute bottom-0 contents left-[38.84%] right-[38.53%] top-0">
      <div className="absolute bottom-0 left-[38.84%] right-[38.53%] top-0">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 74 74">
          <circle cx="37" cy="37" fill="var(--fill-0, white)" id="Ellipse 26" r="37" />
        </svg>
      </div>
      <Pause />
    </div>
  );
}

function SkipForward() {
  return <div className="absolute inset-[32.43%_19.27%_35.14%_73.39%]" data-name="skip-forward" />;
}

function SkipForward1() {
  return (
    <div className="absolute inset-[32.43%_19.27%_35.14%_73.39%]" data-name="skip-forward">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="skip-forward">
          <path d="M5 4L15 12L5 20V4Z" fill="var(--fill-0, #F4EFEF)" id="Vector" stroke="var(--stroke-0, #F4EFEF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M19 5V19" id="Vector_2" stroke="var(--stroke-0, #F4EFEF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function SkipBack() {
  return <div className="absolute inset-[32.43%_73.09%_35.14%_19.57%]" data-name="skip-back" />;
}

function IcRoundDownload() {
  return (
    <div className="absolute bottom-[35.14%] left-[92.66%] right-0 top-[32.43%]" data-name="ic:round-download">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="ic:round-download">
          <path d={svgPaths.p3c072d00} fill="var(--fill-0, #ABABAB)" id="Vector" />
        </g>
      </svg>
    </div>
  );
}

function SkipForward2() {
  return (
    <div className="relative size-full" data-name="skip-forward">
      <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 24">
        <g id="skip-forward">
          <path d="M5 4L15 12L5 20V4Z" fill="var(--fill-0, #F4EFEF)" id="Vector" stroke="var(--stroke-0, #F4EFEF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
          <path d="M19 5V19" id="Vector_2" stroke="var(--stroke-0, #F4EFEF)" strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" />
        </g>
      </svg>
    </div>
  );
}

function PlayButton() {
  return (
    <div className="absolute h-[74px] left-[33px] top-[613px] w-[327px]" data-name="Play_button">
      <Group />
      <SkipForward />
      <SkipForward1 />
      <SkipBack />
      <div className="absolute bottom-[39.19%] left-0 right-[92.66%] top-[36.49%]" data-name="Subtract">
        <svg className="block size-full" fill="none" preserveAspectRatio="none" viewBox="0 0 24 18">
          <path d={svgPaths.p3a47a680} fill="var(--fill-0, #ABABAB)" id="Subtract" />
        </svg>
      </div>
      <IcRoundDownload />
      <div className="absolute flex inset-[32.43%_73.09%_35.14%_19.57%] items-center justify-center">
        <div className="flex-none rotate-[180deg] size-[24px]">
          <SkipForward2 />
        </div>
      </div>
    </div>
  );
}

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

export default function Player2() {
  return (
    <div className="bg-gradient-to-b from-[#9747ff] overflow-clip relative rounded-[20px] size-full to-[#000000]" data-name="Player">
      <ContextualMenuMenuItem />
      <div className="absolute flex flex-col font-['Inter:Bold',sans-serif] font-bold justify-end leading-[0] left-[43px] not-italic text-[24px] text-nowrap text-white top-[500px] translate-y-[-100%]">
        <p className="leading-[1.2] whitespace-pre">With The Clouds</p>
      </div>
      <div className="absolute flex flex-col font-['Inter:Regular',sans-serif] font-normal justify-end leading-[0] left-[43px] not-italic text-[18px] text-nowrap text-white top-[522px] translate-y-[-100%]">
        <p className="leading-[1.2] whitespace-pre">Emma Volka</p>
      </div>
      <Player1 />
      <div className="absolute left-[calc(50%+0.5px)] size-[282px] top-[165px] translate-x-[-50%]">
        <img alt="" className="block max-w-none size-full" height="282" src={imgEllipse1} width="282" />
      </div>
      <PlayOptions />
      <PlayButton />
      <Navbar />
    </div>
  );
}