function Corner({ className }) {
  return (
    <svg
      className={`pointer-events-none absolute h-20 w-20 text-[#3d3d3d] sm:h-28 sm:w-28 ${className}`}
      viewBox="0 0 120 120"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.3"
      aria-hidden="true"
    >
      <path d="M5 93C3 52 24 22 70 19c25-2 38 7 39 15 1 7-9 10-12 4-2-4 3-7 6-4M7 68c4 15 17 20 24 13 5-5 1-13-5-11-4 2-3 7 0 7M11 46c5 7 13 7 17 2M42 20c4 8 12 9 17 3" />
      <path d="M15 58C3 48 10 39 20 45c-6-12 5-17 11-7 2-12 14-10 13 1 10-7 17 2 8 10 11 2 9 13-2 13-6 10-15 5-15-3-7 11-16 5-13-3-5 4-10 4-7 2Z" />
      <circle cx="32" cy="49" r="5" />
      <path d="M56 23c7-8 18-11 27-9-5 8-14 12-27 9ZM60 24c8 2 14 8 17 15-9 0-15-5-17-15ZM13 74c-7 8-9 18-7 27 8-5 10-14 7-27ZM14 69c5 8 11 12 19 13 0-8-7-13-19-13Z" />
      <path d="M76 20c14 0 22 4 25 10M8 87c1 10 4 17 10 21" />
    </svg>
  );
}

function CoupleSilhouette() {
  return (
    <svg className="w-full" viewBox="0 0 250 270" fill="#b9b9b9" aria-hidden="true">
      <path d="M163 43c-3-16 6-30 20-30 14 0 21 12 19 26l-5 17 12 9c16 5 24 17 24 37l-4 61-5 76c-1 8-7 11-15 9l-10-2-4-72-9 73h-21l-3-83-8-49-12-7 4-24 20-19 2-10c-4-4-6-8-5-12Z" />
      <path d="M95 92c-8-13-6-28 4-35 12-9 27-2 30 12 2 7 0 14-3 20l5 8c14 6 22 21 19 39l-9 36c9 20 16 42 13 69-15 8-42 14-76 16-28 2-56-1-76-5 29-5 50-16 65-31 16-17 23-38 27-55l-8-29c-4-16-3-28 7-37l5-8Z" />
      <path d="M118 109c14 1 23-4 33-16l7 8c-9 17-22 25-37 25ZM169 93c-10 9-21 17-35 22l-5-9c11-8 20-17 27-28Z" />
      <path d="M92 186c-17 32-46 50-82 60 41-4 74-15 94-36Z" fill="#f8f8f8" opacity=".7" />
    </svg>
  );
}

function RoseRain() {
  const positions = [2, 6, 11, 15, 20, 24, 29, 33, 38, 42, 47, 51, 56, 60, 65, 69, 74, 78, 83, 87, 92, 96];

  return (
    <div className="rose-rain" aria-hidden="true">
      {positions.map((position, index) => (
        <svg
          key={position}
          className="falling-rose"
          style={{
            left: `${position}%`,
            animationDelay: `${(index % 6) * 0.3}s`,
            animationDuration: `${6 + (index % 3) * 0.75}s`,
            width: `${24 + (index % 3) * 6}px`,
          }}
          viewBox="0 0 40 40"
        >
          <path d="M20 5c4-5 10-1 10 4 6-1 9 5 5 9 4 4 1 10-4 10-1 6-7 8-11 5-4 3-10 1-11-5-5 0-8-6-4-10-4-4-1-10 5-9 0-5 6-9 10-4Z" fill="#c92336" />
          <path d="M20 10c3-3 7 0 7 3 4 0 6 4 3 7 2 3 0 7-4 7-2 4-6 4-9 1-4 1-7-2-6-6-3-3-1-7 3-7 0-3 3-6 6-5Z" fill="#94172c" />
          <path d="M15 20c0-5 7-7 10-3 3 4-1 9-5 8-3 0-4-4-1-5 2-1 4 0 4 2" fill="none" stroke="#f08888" strokeLinecap="round" strokeWidth="2" />
        </svg>
      ))}
    </div>
  );
}

export default function WeddingDetails({ headingRef, onBack }) {
  return (
    <section className="w-full max-w-[650px]" lang="my" aria-labelledby="wedding-title">
      <RoseRain />
      <div className="wedding-details-enter">
      <button
        type="button"
        onClick={onBack}
        className="mb-3 rounded-sm px-1 py-2 text-sm text-[#514a3e] underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#80621f]"
      >
        ← မျက်နှာဖုံးသို့ ပြန်သွားရန်
      </button>

      <article className="wedding-paper rounded-2xl relative overflow-hidden bg-white p-3 text-center text-[#292929] shadow-[0_12px_35px_rgba(72,57,31,0.16)] sm:p-5">
        <div className="relative min-h-[850px] overflow-hidden border-[3px] border-dotted border-[#303030] px-5 pt-16 pb-12 sm:px-12 sm:pt-20">
          <Corner className="top-1 left-1" />
          <Corner className="top-1 right-1 -scale-x-100" />
          <Corner className="bottom-1 left-1 -scale-y-100" />
          <Corner className="right-1 bottom-1 rotate-180" />

          <div className="relative z-10">
            <p className="mb-8 text-[12px] tracking-[0.3em] text-[#777]">M &amp; K</p>
            <h1 ref={headingRef} id="wedding-title" tabIndex="-1" className="text-3xl font-bold leading-relaxed outline-none sm:text-4xl">
              မင်္ဂလာဧည့်ခံပွဲ ဖိတ်ကြားလွှာ
            </h1>
            <br />

            <p className="mx-auto max-w-[470px] text-sm leading-[2.4] sm:text-base">
              ရန်ကုန်တိုင်းဒေသကြီး၊ ရွာသာကြီး ရပ်ကွက်နေ၊ ဦးတရုတ် + ဒေါ်မဗိုက် တို့၏ သား
              <br />
              မပပ၊ မအေးမြတ်သူ တို့၏ မောင် ကိုနေမင်းတို့၏ ညီ မောင်အဂ္ဂ တို့၏ အကို
              <br />
              မနှင်းဆီတို့၏ ဦးလေး
            </p>

            <div className="my-7 space-y-3">
              <h2 className="text-2xl font-bold sm:text-3xl">မောင်မြင့်မြတ်သူ</h2>
            </div>

            <p className="mx-auto max-w-[470px] text-sm leading-[2.4] sm:text-base">
              ရန်ကုန်တိုင်းဒေသကြီး၊ ရွာသာကြီး ရပ်ကွက်နေ၊ ဦးတရုတ် + ဒေါ်မဗိုက် တို့၏ သမီး
              <br />
              မပပ၊ မအေးမြတ်သူ၊ ကိုနေမင်းတို့၏ ညီမ မောင်အဂ္ဂ တို့၏ အစ်မ
              <br />
              မနှင်းဆီတို့၏ တီလေး
            </p>
            <br />
            <div>
            <h2 className="text-2xl font-bold sm:text-3xl">မကေကေ</h2>
            </div>
            <br />

            <p className="mx-auto max-w-[450px] text-sm leading-[2.4] sm:text-base">
              တို့၏ "မင်္ဂလာအခမ်းအနားသို့" ကြွရောက်ချီးမြှင့်ပေးပါရန် နှစ်ဖက်သော မိဘများနှင့်
              <br />
              မင်္ဂလာမောင်နှံ ကျွန်တော်၊ ကျွန်မတို့က ခင်မင်ရင်းနှီး လေးစားစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
            </p>

            <div className="mx-auto my-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#888] text-center text-xs leading-loose" aria-hidden="true">
              မင်္ဂလာဧည့်ခံပွဲ
              <br />
              အစီအစဥ်
            </div>

            <div className="relative mx-auto max-w-[460px] pb-20 sm:pb-24">
              <div className="pointer-events-none absolute right-[-35px] bottom-[-20px] w-[53%] max-w-[230px] opacity-70 sm:right-[-5px]" aria-hidden="true">
                <CoupleSilhouette />
              </div>
              <dl className="relative z-10 w-[65%] space-y-6 text-left text-sm leading-[2.1] sm:text-base">
                <div>
                  <dt className="font-bold">✧ မင်္ဂလာနေ့ရက်</dt>
                  <dd className="text-[#555]">
                    ၁၃၈၈ ခုနှစ်၊ တန်ဆောင်မုန်းလဆန်း (၆) ရက်
                    <br />
                    ၁၅-၁-၂၀၂၇ (တနင်္ဂနွေနေ့)
                  </dd>
                </div>
                <div>
                  <dt className="font-bold">◷ မင်္ဂလာအချိန်</dt>
                  <dd className="text-[#555]">နံနက် (၉:၀၀) နာရီမှ (၁၂:၀၀) နာရီအထိ</dd>
                </div>
                <div>
                  <dt className="font-bold">⌂ မင်္ဂလာနေရာ</dt>
                  <dd className="text-[#555]">
                    မာန်အောင်ကျောင်းတိုက်၊ (၂၂) ရပ်ကွက်
                    <br />
                    (ရေတွင်းချောင်)၊ တောင်ဒဂုံမြို့နယ်။
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </article>
      </div>
    </section>
  );
}
