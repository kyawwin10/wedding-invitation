import { useEffect, useRef, useState } from "react";
import portrait from "./couple.svg";
import WeddingDetails from "./WeddingDetails.jsx";

export default function App() {
  const [isOpen, setIsOpen] = useState(false);
  const hasOpened = useRef(false);
  const coverButtonRef = useRef(null);
  const detailsHeadingRef = useRef(null);

  useEffect(() => {
    if (!hasOpened.current) return;
    if (isOpen) {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        detailsHeadingRef.current?.focus();
      } else {
        const timer = window.setTimeout(() => {
          if (document.activeElement === document.body) {
            detailsHeadingRef.current?.focus();
          }
        }, 1200);
        return () => window.clearTimeout(timer);
      }
    } else {
      coverButtonRef.current?.focus();
    }
  }, [isOpen]);

  return (
    <main className="stage grid min-h-screen place-items-center px-3 py-4 min-[481px]:px-5 min-[481px]:py-8">
      {isOpen ? (
        <WeddingDetails headingRef={detailsHeadingRef} onBack={() => setIsOpen(false)} />
      ) : (
      <article
        className="invitation relative rounded-2xl isolate min-h-[min(680px,calc(100vh-32px))] w-full max-w-[450px] overflow-hidden border border-[#b09047]/58 min-[481px]:min-h-[min(680px,calc(100vh-64px))]"
        aria-label="Wedding invitation cover for M and K"
      >
        <div className="ribbon pointer-events-none absolute -top-[85px] right-[49px] h-[330px] w-[75px] -rotate-[31deg] opacity-75 min-[481px]:right-[69px]" aria-hidden="true" />
        <div className="paper-grain pointer-events-none absolute -z-10 inset-0 opacity-[0.34]" aria-hidden="true" />

        <div className="invitation-content flex min-h-[inherit] flex-col items-center justify-center px-[25px] pt-12 pb-[34px] min-[481px]:px-[34px] min-[481px]:pt-14 min-[481px]:pb-[43px]">
          <div className="photo-frame relative w-full max-w-[326px] p-[14px]">
            <div className="relative overflow-hidden border-[3px] border-[#fff9e8] rounded-[8px] bg-[#8ca0bc] shadow-[0_0_0_1px_rgba(131,98,36,0.48)]">
              <img className="block h-auto w-full" src={portrait} alt="Illustration of the couple standing together" />
            </div>
          </div>

          <button
            ref={coverButtonRef}
            type="button"
            className="monogram relative mt-[21px] flex h-[168px] w-[140px] cursor-pointer items-center justify-center rounded-[50%] border-[3px] border-[#c6c1b4] bg-[#f7f4ed] text-[#27251f] transition-shadow hover:shadow-[0_4px_16px_rgba(80,65,35,0.2)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#80621f]"
            aria-label="M and K မင်္ဂလာဖိတ်စာကို ဖွင့်ရန်"
            onClick={() => {
              hasOpened.current = true;
              setIsOpen(true);
            }}
          >
            <div className="pointer-events-none absolute inset-[5px] rounded-[50%] border border-[#dcd7ca]" aria-hidden="true" />
            <div className="absolute h-[88px] w-px rotate-[20deg] bg-[#68645b]" aria-hidden="true" />
            <span className="relative -translate-x-[15px] -translate-y-[10px] font-serif text-[32px]" aria-hidden="true">M</span>
            <span className="absolute bg-[#f7f4ed] p-[2px] text-[#a47d2e]" aria-hidden="true">
              <svg className="size-6" viewBox="0 0 24 24" fill="currentColor">
                <path d="M12 21s-8.5-5.3-8.5-11.2C3.5 4.7 9 2.8 12 6.7c3-3.9 8.5-2 8.5 3.1C20.5 15.7 12 21 12 21Z" />
              </svg>
            </span>
            <span className="relative translate-x-[15px] translate-y-[10px] font-serif text-[32px]" aria-hidden="true">K</span>
          </button>
          <p className="mt-3 text-center text-xs tracking-wide text-[#806b40]" lang="my">ဖိတ်စာဖွင့်ရန် နှိပ်ပါ</p>
        </div>
      </article>
      )}
    </main>
  );
}
