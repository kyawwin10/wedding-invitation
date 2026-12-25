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
              ရန်ကုန်တိုင်းဒေသကြီး၊ ဒဂုံမြို့သစ်အရှေ့ပိုင်းမြို့နယ်၊ အကြော်တဲရပ်ကွက်နေ
              ဦးစိန်စော + ဒေါ်ငြိမ်းကျင်၊ ဦးသောင်းအေး + ဒေါ်ခင်မြတို့၏ မြေး၊ ဦးငြိမ်းမောင် + ဒေါ်အေးမာ၊
              ဦးအောင်မြင့်၊ ဦးဘိုတင့် + ဒေါ်လှိုင်လှိုင်အေး၊ ဒေါ်မိုးမိုးအေး၊
              ဦးကျော်ဇင်လင်း + ဒေါ်ချယ်ရီအောင်၊ ဦးကိုမင်း + ဒေါ်နှင်းနှင်းအေး၊ မြန်မာသံစဉ်အဆိုတော်
              ဦးပီတာသန်းအောင် + ဒေါ်မြင့်မြင့်သန်း၊ ဦးအောင်နိုင်ဦး + ဒေါ်ဝေမာအောင်တို့၏ တူ၊
              ကိုအောင်ပိုင်ထွန်း၏ ညီ၊ ကိုအောင်ကြည်ဦး + မမိုးမိုးခင်၏ မောင်၊ မောင်ထက်မြတ်ထွန်း၊
              မောင်ကျော်မင်းထွန်းတို့၏ ဦးလေး၊ ရွှေဆရာဦးခင်ဆန်း၏ မြေးတပည့်၊
              ဆရာဦးသက်လွင်ဦး၏ သားတပည့်၊ ဦးမင်းသက်ခိုင် + ဒေါ်ခင်အေးမြင့်တို့၏ အငယ်ဆုံးသား
            </p>

            <div className="my-7 space-y-3">
              <h2 className="text-2xl font-bold sm:text-3xl">
                မောင်မြင့်မြတ်သူ{" "}
                <span className="relative inline-flex h-8 w-9 items-center justify-center align-middle">
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 32 29" fill="#b08d2e" aria-hidden="true">
                    <path d="M16 28 3.5 15.8C-3 9.4 1.2 0 8.2 0c3.5 0 6.1 1.9 7.8 4.2C17.7 1.9 20.3 0 23.8 0c7 0 11.2 9.4 4.7 15.8L16 28Z" />
                  </svg>
                  <span className="relative z-10 pt-1 text-[8px] font-bold text-white">နှင့်</span>
                </span>
              </h2>
            </div>

            <p className="mx-auto max-w-[470px] text-sm leading-[2.4] sm:text-base">
              ရန်ကုန်တိုင်းဒေသကြီး၊ ထန်းတပင်မြို့နယ်၊ ရှမ်းစုကျေးရွာနေ ဦးရွှေမောင် + ဒေါ်အုန်းခင်၊
              ကျောင်းကုန်းကျေးရွာနေ ဦးသန်း + ဒေါ်တုတ်၊ ဒေါ်လုံးတုံးတို့၏ မြေး၊ ရှမ်းစုကျေးရွာနေ
              ဦးကျော်ရွှေ + ဒေါ်စိုး၊ ကမာရွတ်မြို့နယ်၊ သံလမ်းနေ ဦးကြည်ဝင်း + ဒေါ်ဘုတ်ဆုံ၊
              ရှမ်းစုကျေးရွာနေ ဦးရဲမြင့် + ဒေါ်ယဉ်စိန်၊ ဒေါ်အေးသိုက်၊ သီတာအေးကျေးရွာနေ
              ဦးနွယ်ဝင်း + ဒေါ်ဝင်းဝင်းမာ၊ တက်သစ်ကျေးရွာနေ ဦးမျိုးအောင် + ဒေါ်ဝင်းဝင်းဌေး၊
              မရွှေဥကျေးရွာနေ ဦးသန့်ဇင် + ဒေါ်ညို၊ ရှမ်းစုကျေးရွာနေ ဦးဖြူစင် + ဒေါ်‌ဌေးမော်၊
              ဦးကျော်ဇင် + ဒေါ်တင်တင်ထွေး၊ ကျိုက္ခနာကျေးရွာနေ ဦးထွန်းငွေ + ဒေါ်မော်မော်သန်း၊
              ဦးမျိုးလတ် + ဒေါ်ယဉ်ယဉ်ထွေး၊ ကျောင်းကုန်းကျေးရွာနေ ဦးဝင်းဌေး + ဒေါ်ကြည်ဌေး၊
              ဦးထွန်းဝေ + ဒေါ်သိန်း၊ အင်းစိန်မြို့နယ်နေ ဦးကြည်စိန် + ဒေါ်ခင်သန်းအေး၊
              ကျောင်းကုန်းရွာနေ ဦးနိုင်လင်း + ဒေါ်ဥမ္မာလွင်တို့၏ တူမ၊ ကိုဟိန်းထက်ဆွေ + မဆုပို့ပို့ဇင်၊
              မောင်ဟိန်းပိုင်ဇေယျာကျော်တို့၏ အစ်မ ဦးဝေဇင် + ဒေါ်သန္တာအေးတို့၏ သမီးကြီး
            </p>
            <br />
            <div>
              <h2 className="text-2xl font-bold sm:text-3xl">
                မကေဇင်ဦး (B.A English){" "}
                <span className="relative inline-flex h-8 w-10 items-center justify-center align-middle">
                  <svg className="absolute inset-0 h-full w-full" viewBox="0 0 32 29" fill="#b08d2e" aria-hidden="true">
                    <path d="M16 28 3.5 15.8C-3 9.4 1.2 0 8.2 0c3.5 0 6.1 1.9 7.8 4.2C17.7 1.9 20.3 0 23.8 0c7 0 11.2 9.4 4.7 15.8L16 28Z" />
                  </svg>
                  <span className="relative z-10 pt-1 text-[8px] font-bold text-white">တို့၏</span>
                </span>
              </h2>
            </div>
            <br />

            <p className="mx-auto max-w-[450px] text-sm leading-[2.4] sm:text-base">
               "မင်္ဂလာဧည့်ခံပွဲ"သို့ အောက်ပါအစီအစဥ်အတိုင်းကြွရောက်ချီးမြှင့်ပေးပါရန်
              <br />
              ခင်မင်ရင်းနှီးစွာဖြင့် ဖိတ်ကြားအပ်ပါသည်။
            </p>

            <div className="mx-auto my-7 flex h-24 w-24 items-center justify-center rounded-full border border-[#888] text-center text-xs font-bold leading-loose" aria-hidden="true">
              မင်္ဂလာဧည့်ခံပွဲ
              <br />
              အစီအစဥ်
            </div>

            <div className="relative mx-auto max-w-[460px] pb-20 sm:pb-24">
              <div className="pointer-events-none absolute right-[-35px] bottom-[-20px] w-[53%] max-w-[230px] opacity-70 sm:right-[-5px]" aria-hidden="true">
                <CoupleSilhouette />
              </div>
              <dl className="relative z-10 w-full space-y-5 text-left text-[13px] leading-[1.9] min-[481px]:w-[72%] min-[481px]:space-y-6 min-[481px]:text-sm min-[481px]:leading-[2.1] sm:text-base">
                <div>
                  <dt className="grid min-h-8 grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-2 font-bold leading-[1.6]">
                    <span className="inline-flex h-7 w-7 shrink-0 -translate-y-1.5 items-center justify-center rounded-full bg-[#b08d2e]/10">
                      <svg className="h-4 w-4 text-[#b08d2e]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M7 2a1 1 0 0 1 1 1v1h8V3a1 1 0 1 1 2 0v1h1a2 2 0 0 1 2 2v13a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h1V3a1 1 0 0 1 1-1Zm12 8H5v9h14v-9Z" />
                        <path d="M7 12h2v2H7zm4 0h2v2h-2zm4 0h2v2h-2zm-8 4h2v2H7zm4 0h2v2h-2z" fill="white" />
                      </svg>
                    </span>
                    <span className="min-w-0">မင်္ဂလာနေ့ရက်</span>
                  </dt>
                  <dd className="text-[#555]">
                    ၁၃၈၈-ခုနှစ်၊ နတ်တော်လပြည့်ကျော်(၃)ရက်၊
                    <br />
                    (27-12-2026) တနင်္ဂနွေနေ့ ...
                  </dd>
                </div>
                <div>
                  <dt className="grid min-h-8 grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-2 font-bold leading-[1.6]">
                    <span className="inline-flex h-7 w-7 shrink-0 -translate-y-1.5 items-center justify-center rounded-full bg-[#b08d2e]/10">
                      <svg className="h-4 w-4 text-[#b08d2e]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20Zm1 5v4.4l3 1.8-1 1.7-4-2.4V7h2Z" />
                      </svg>
                    </span>
                    <span className="min-w-0">မင်္ဂလာအချိန်</span>
                  </dt>
                  <dd className="text-[#555]">နံနက်(၇:၀၀)နာရီမှ နေ့လည်(၁၂:၀၀)နာရီအထိ...</dd>
                </div>
                <div>
                  <dt className="grid min-h-8 grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-2 font-bold leading-[1.6]">
                    <span className="inline-flex h-7 w-7 shrink-0 -translate-y-1.5 items-center justify-center rounded-full bg-[#b08d2e]/10">
                      <svg className="h-4 w-4 text-[#b08d2e]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="m12 3 10 8h-3v10h-6v-6h-2v6H5V11H2l10-8Z" />
                        <path d="M10 10h4v2h-4z" fill="white" />
                      </svg>
                    </span>
                    <span className="min-w-0">မင်္ဂလာနေရာ</span>
                  </dt>
                  <dd className="text-[#555]">
                    ရန်ကုန်တိုင်းဒေသကြီး၊ ထန်းတပင်မြို့နယ်၊
                    ကျောင်းကုန်းကျေးရွာနေ
                    “ဦးဝေဇင်+ဒေါ်သန္တာအေး ” တို့၏
                    နေအိမ်မင်္ဂလာမဏ္ဍာပ်သို့ ...။
                  </dd>
                </div>
                <div>
                  <dt className="grid min-h-8 grid-cols-[1.75rem_minmax(0,1fr)] items-center gap-x-2 font-bold leading-[1.6]">
                    <span className="inline-flex h-7 w-7 shrink-0 -translate-y-1.5 items-center justify-center rounded-full bg-[#b08d2e]/10">
                      <svg className="h-4 w-4 text-[#b08d2e]" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                        <path d="M5 3h14a3 3 0 0 1 3 3v12h-2v2h-3v-2H7v2H4v-2H2V6a3 3 0 0 1 3-3Zm0 4v6h14V7H5Zm2 8a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Zm10 0a1.5 1.5 0 1 0 0 3 1.5 1.5 0 0 0 0-3Z" />
                        <path d="M7 8h4v3H7zm6 0h4v3h-4z" fill="white" />
                      </svg>
                    </span>
                    <span className="min-w-0">မင်္ဂလာလမ်းညွှန်</span>
                  </dt>
                  <dd className="text-[#555]">
                    YBS 52 ကားများစီး၍ ကျောင်းကုန်းကျေးရွာ
                    မှတ်တိုင်ဆင်းပါ။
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
