import { useEffect, useState } from 'react';
import { assets } from '../components/assets';
import { BackButton, CovaDock, FloatingNav, PrimaryButton, Screen } from '../components/ui';

/* ---------- Home ---------- */

const benefits = [
  { title: 'Senior SNAP', sub: 'Up to $240+ monthly for food', img: assets.benefitSnap, fit: 'object-contain' },
  { title: 'Child Tax Credit', sub: 'Up to $3,600 per child', img: assets.benefitChild, fit: 'object-cover' },
  { title: 'Earned Income Tax Credit', sub: 'Up to $6,728 based on...', img: assets.benefitEitc, fit: 'object-cover' },
];

const events = [
  {
    when: 'Thu, Nov 26 · 9 AM – 12 PM · ',
    where: 'State Farmers Market',
    title: "Senior Farmers' Market Voucher Day",
    desc: 'Pick up $50 in free vouchers for fresh local fruits and vegetables.',
    img: assets.eventMarket,
  },
  {
    when: 'Fri, Nov 27 · 10 AM – 2 PM · ',
    where: 'Richard B. Harrison Library',
    title: '1-on-1 Benefits Help at the Library',
    desc: 'Sit down with a trusted Wake County helper to check your SNAP and utility credits.',
    img: assets.eventLibrary,
  },
  {
    when: 'Wed, Dec 2 · 1 PM – 3 PM · ',
    where: 'Southgate Community Center',
    title: 'Winter Heating & Power Bill Workshop',
    desc: 'Bring a recent electric or gas bill to see if you can get a one-time winter heating credit up to $400.',
    img: assets.eventHeating,
  },
];

function Bell({ count, firstVisit = false }: { count: number; firstVisit?: boolean }) {
  return (
    <button type="button" aria-label={`${count} notifications`} className="relative h-[36.75px] w-[35px] shrink-0">
      <img alt="" className="absolute left-0 top-[8.75px] block size-[28px]" src={firstVisit ? assets.bellFirst : assets.bell} />
      <span
        className={`absolute left-[14px] top-0 flex size-[21px] items-center justify-center overflow-clip rounded-[14px] ${firstVisit ? 'bg-gold-deep' : 'bg-badge'}`}
      >
        <span
          className={`w-[11.717px] text-center text-primary ${firstVisit ? 'font-dm-bold text-label leading-[1.4]' : 'font-roboto-condensed-bold text-[13.848px] leading-normal'}`}
        >
          {count}
        </span>
      </span>
    </button>
  );
}

function SeeAll({ firstVisit }: { firstVisit: boolean }) {
  return firstVisit ? (
    <button type="button" className="flex shrink-0 items-center gap-[14px] pr-[8px] py-[8px] rounded-[20px] active:opacity-70">
      <span className="font-dm-bold text-h4 leading-[1.2] text-center text-ink whitespace-nowrap">See all</span>
    </button>
  ) : (
    <button type="button" className="flex shrink-0 flex-col items-start active:opacity-70">
      <span className="font-dm-bold text-label leading-[1.4] text-slate">See all</span>
    </button>
  );
}

export function Home({
  firstVisit,
  onSeeBenefits,
  onSnap,
  onAskCova,
  onHome,
}: {
  firstVisit: boolean;
  onSeeBenefits: () => void;
  onSnap: () => void;
  onAskCova: () => void;
  onHome: () => void;
}) {
  return (
    <Screen bg={firstVisit ? 'gradient' : 'ellipse'}>
      <div className="flex flex-col items-start gap-[16px] px-[28px] pt-[72px] pb-[150px]">
        <div className={`flex w-full flex-col items-start gap-[16px] ${firstVisit ? '' : 'max-w-[334px]'}`}>
          {/* Header */}
          <div className="flex h-[46px] w-full items-center justify-between">
            {firstVisit ? (
              <p className="font-gelica text-h1 leading-[1.2] text-ink-strong whitespace-nowrap">Welcome, Nonnie</p>
            ) : (
              <div className="flex items-center gap-[12px]">
                <div className="flex size-[46px] items-center justify-center overflow-hidden rounded-[23px] bg-[#e7e5df]">
                  <img alt="" className="block size-[46px]" src={assets.avatarHome} width={46} height={46} />
                </div>
                <p className="font-pj-extrabold text-[length:calc(22px*var(--text-scale,1))] leading-normal text-ink-strong whitespace-nowrap">Welcome, Nonnie</p>
              </div>
            )}
            <Bell count={firstVisit ? 1 : 3} firstVisit={firstVisit} />
          </div>

          {/* Estimated benefits */}
          {firstVisit ? (
            <div className="flex w-full flex-col items-center justify-center gap-[8px] p-[16px] rounded-[24px] border-[1.5px] border-solid border-border bg-white">
              <p className="w-full font-gelica text-h1 leading-[1.2] text-ink-strong whitespace-nowrap">$--</p>
              <p className="w-[311px] font-dm-bold text-label leading-[1.4] text-ink-strong whitespace-nowrap">Estimated benefits</p>
              <div className="flex w-[312px] flex-col items-start gap-[16px]">
                <p className="w-[311px] font-dm-medium text-body leading-[1.4] text-ink-strong">
                  Find out how much food, energy, and community relief you’ve earned.
                </p>
                <PrimaryButton size="small" label="See my benefits" onClick={onSeeBenefits} />
              </div>
            </div>
          ) : (
            <div className="flex w-[calc(100%+12px)] flex-col items-start gap-[8px] p-[16px] rounded-[24px] border-[1.5px] border-solid border-border bg-white">
              <p className="font-gelica text-h1 leading-[1.2] text-forest whitespace-nowrap">$240+/mo</p>
              <p className="w-[311px] font-pj-bold text-[length:calc(17px*var(--text-scale,1))] leading-normal text-ink-strong whitespace-nowrap">Estimated benefits</p>
              <p className="w-[300px] font-pj-regular text-[length:calc(15px*var(--text-scale,1))] leading-[calc(21.75px*var(--text-scale,1))] text-ink-strong">
                Review how much food, energy, and community relief you’ve earned
              </p>
              <PrimaryButton size="small" label="View my Benefits Passport" onClick={onSeeBenefits} className="self-center" />
            </div>
          )}

          {/* Benefits near you */}
          <section className="flex w-full flex-col items-start gap-[16px]">
            <div className="flex w-full items-center justify-between">
              <h2 className="font-gelica text-h2 leading-[1.2] text-slate">Benefits near you</h2>
              <SeeAll firstVisit={firstVisit} />
            </div>
            <div className="no-scrollbar -mr-[28px] flex w-[calc(100%+28px)] snap-x snap-mandatory gap-[16px] overflow-x-auto pr-[28px]">
              {benefits.map((b, i) => (
                <button
                  key={b.title}
                  type="button"
                  onClick={i === 0 ? onSnap : undefined}
                  className="flex w-[255px] shrink-0 snap-start flex-col items-center gap-[8px] px-[14px] py-[16px] rounded-[20px] border border-solid border-[#ababab] bg-white text-left"
                >
                  <img alt="" className={`block h-[103px] w-[227px] rounded-[16px] ${b.fit}`} src={b.img} />
                  <span className="flex w-full flex-col items-start gap-[2px] text-body leading-[1.4] text-black">
                    <span className="w-full font-dm-bold">{b.title}</span>
                    <span className="w-full font-dm-medium">{b.sub}</span>
                  </span>
                </button>
              ))}
            </div>
          </section>

          {/* Events near you */}
          <section className="flex w-full flex-col items-start gap-[16px]">
            <div className="flex w-full items-center justify-between">
              <h2 className="font-gelica text-h2 leading-[1.2] text-slate">Events near you</h2>
              <SeeAll firstVisit={firstVisit} />
            </div>
            {events.map((e, i) => (
              <article
                key={e.title}
                className={`flex w-full flex-col gap-[16px] rounded-[20px] border border-solid border-[#ababab] bg-white ${i === 0 ? 'items-center px-[12px] py-[16px]' : 'items-start justify-center p-[16px]'}`}
              >
                <img alt="" className={`block h-[144px] rounded-[12px] object-cover ${i === 0 ? 'w-[300px] max-w-full' : 'w-full'}`} src={e.img} />
                <div className={`flex w-full flex-col items-start ${firstVisit ? 'gap-[8px]' : 'gap-[6px]'}`}>
                  <div className="flex items-center justify-center px-[8px] py-[2px] rounded-[8px] bg-event-tag">
                    <div className="font-dm-bold text-body text-black whitespace-nowrap">
                      <p className="leading-[1.4] whitespace-pre">{e.when}</p>
                      <p className="leading-[1.4] whitespace-pre">{e.where}</p>
                    </div>
                  </div>
                  <p className="w-full font-dm-bold text-body leading-[1.4] text-black">{e.title}</p>
                  <p className="w-full font-dm-medium text-body leading-[1.4] text-black">{e.desc}</p>
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
      <FloatingNav bottom={firstVisit ? 14 : 45} firstVisit={firstVisit} onHome={onHome} onAskCova={onAskCova} />
    </Screen>
  );
}

/* ---------- Ask Cova ---------- */

function AskHeader() {
  return (
    <div className="flex items-center gap-[53px]">
      <p className="font-dm-bold text-h3 leading-[1.3] text-ink-strong whitespace-nowrap">Welcome, Nonnie</p>
      <div className="flex items-center gap-[8px]">
        <Bell count={3} />
        <div className="flex items-start overflow-clip border-l border-solid border-[#e1d6bf] pl-[12px]">
          <img alt="Profile" className="block size-[46px]" src={assets.avatarAsk} width={46} height={46} />
        </div>
      </div>
    </div>
  );
}

const chips = [
  [
    { label: 'Food support', icon: assets.chipFood },
    { label: 'Medicine costs', icon: assets.chipPill },
  ],
  [
    { label: 'Utility bills', icon: assets.chipUtility },
    { label: 'Housing help', icon: assets.chipHouse },
  ],
  [{ label: 'Not sure yet', icon: assets.chipNotSure }],
];

export function AskCova({ onListen, onHome }: { onListen: () => void; onHome: () => void }) {
  return (
    <Screen>
      <div className="flex flex-col items-start px-[28px] pt-[72px] pb-[230px]">
        <AskHeader />
        <div className="mt-[58px] flex w-full max-w-[334px] flex-col items-start gap-[24px]">
          <div className="flex w-full flex-col items-start gap-[16px] text-center">
            <h1 className="w-full font-gelica text-h1 leading-[1.2] text-forest">Hi Nonnie. What can I help with?</h1>
            <div className="w-full font-dm-bold text-label text-subtle">
              <p className="leading-[1.4]">Let’s find help with food, medicine,</p>
              <p className="leading-[1.4]">and everyday bills.</p>
            </div>
          </div>
          <div className="flex w-full flex-col items-center gap-[8px]" aria-label="Suggested benefit categories">
            {chips.map((row, i) => (
              <div key={i} className="flex items-center gap-[8px]">
                {row.map((c) => (
                  <button
                    key={c.label}
                    type="button"
                    onClick={onListen}
                    className="flex h-[44px] shrink-0 items-center gap-[7px] overflow-clip pl-[12px] pr-[14px] rounded-[24px] bg-white shadow-[0px_2px_5px_0px_rgba(26,64,89,0.04)] active:bg-field-filled"
                  >
                    <img alt="" className="block size-[18px]" src={c.icon} />
                    <span className="flex items-baseline rounded-[999px] drop-shadow-[0px_4px_6px_rgba(51,64,51,0.08)]">
                      <span className="font-dm-medium text-body leading-[1.4] text-[#14181d] whitespace-nowrap">{c.label}</span>
                    </span>
                  </button>
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>
      <CovaDock bottom={40} onAsk={onListen} onHome={onHome} />
    </Screen>
  );
}

/* ---------- Listening ---------- */

const spokenQuestion = 'Do I qualify for help with my heating bill';

export function Listening({ onCancel, onHeard, onHome }: { onCancel: () => void; onHeard: () => void; onHome: () => void }) {
  const [typed, setTyped] = useState(0);
  const done = typed >= spokenQuestion.length;

  useEffect(() => {
    if (done) {
      const t = window.setTimeout(onHeard, 1400);
      return () => window.clearTimeout(t);
    }
    const t = window.setTimeout(() => setTyped((n) => n + 1), typed === 0 ? 700 : 55);
    return () => window.clearTimeout(t);
  }, [typed, done, onHeard]);

  return (
    <Screen>
      <div className="relative min-h-[max(100dvh,874px)] w-full">
        <div className="absolute left-[28px] top-[72px]">
          <AskHeader />
        </div>
        <button type="button" aria-label="Done speaking" onClick={onHeard} className="absolute left-1/2 top-[211px] block h-[206px] w-[180px] -translate-x-[calc(50%+7px)]">
          <span className="absolute left-[-51.45px] top-[-51.45px] block size-[282.906px] rounded-full bg-terracotta opacity-[0.03]" />
          <span className="anim-orb-pulse absolute left-[-26px] top-[-26px] block size-[232.009px] rounded-full bg-terracotta opacity-[0.28]" />
          <span className="absolute left-[9px] top-[9px] flex size-[162px] items-center justify-center rounded-full bg-terracotta" />
        </button>
        <p className="absolute left-1/2 top-[443px] -translate-x-1/2 font-gelica text-h2 leading-[1.2] text-center text-ink whitespace-nowrap">Listening...</p>
        <p className="absolute left-[calc(50%-5px)] top-[512px] w-[338px] -translate-x-1/2 text-center font-gelica text-h2 leading-[1.2] text-ink-strong">
          <span>“</span>
          <span className="font-gelica-italic">{spokenQuestion.slice(0, typed)}</span>
          <span className="anim-caret ml-[6px] inline-block h-[28px] w-[3px] translate-y-[5px] rounded-[2px] bg-[#c66346] align-baseline" />
        </p>
        <div className="absolute left-1/2 top-[592px] flex w-[104px] -translate-x-1/2 flex-col items-center gap-[8px]">
          <button
            type="button"
            aria-label="Cancel"
            onClick={onCancel}
            className="flex size-[62px] items-center justify-center rounded-[31px] border-[1.5px] border-solid border-border-soft bg-white active:bg-field-filled"
          >
            <img alt="" className="block size-[30px]" src={assets.cancel} />
          </button>
          <p className="font-dm-medium text-body leading-[1.4] text-center text-ink-strong whitespace-nowrap">Cancel</p>
        </div>
      </div>
      <FloatingNav bottom={49} onHome={onHome} onAskCova={onCancel} />
    </Screen>
  );
}

/* ---------- Answer ---------- */

const answerText =
  'Good question, Nonnie. North Carolina has a heating help program for older adults. I can check if you may qualify, using the answers you already gave me.';

export function Answer({
  onBack,
  onAddToCheck,
  onTextFamily,
  onAsk,
  onHome,
}: {
  onBack: () => void;
  onAddToCheck: () => void;
  onTextFamily: () => void;
  onAsk: () => void;
  onHome: () => void;
}) {
  const readAloud = () => {
    if (!('speechSynthesis' in window)) return;
    window.speechSynthesis.cancel();
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(answerText));
  };
  useEffect(() => () => window.speechSynthesis?.cancel(), []);

  const pill = 'flex h-[48px] items-center gap-[8px] px-[16px] rounded-[999px] border-[1.5px] border-solid border-border-soft bg-white active:bg-field-filled';

  return (
    <Screen>
      <div className="flex flex-col items-start gap-[16px] px-[28px] pt-[72px] pb-[240px]">
        <BackButton onClick={onBack} />
        <div className="flex w-full flex-col items-end gap-[8px]">
          <div className="flex flex-col items-start px-[18px] py-[14px] rounded-tl-[24px] rounded-tr-[24px] rounded-bl-[24px] rounded-br-[6px] bg-forest">
            <p className="w-[265px] font-pj-semibold text-label leading-[calc(26.1px*var(--text-scale,1))] text-paper">Do I qualify for help with my heating bill?</p>
          </div>
          <div className="flex w-full flex-col items-start gap-[16px] p-[18px] rounded-tl-[24px] rounded-tr-[24px] rounded-br-[24px] rounded-bl-[6px] border-[1.5px] border-solid border-border bg-white">
            <p className="w-full font-dm-medium text-body leading-[1.4] text-ink-strong">{answerText}</p>
            <div className="flex w-full items-center gap-[16px] px-[14px] py-[10px] rounded-[18px] border-[1.5px] border-solid border-[#b9c0b8] bg-paper">
              <img alt="" className="block h-[48px] w-[52px] shrink-0 rounded-[14px] object-cover" src={assets.energyRelief} />
              <div className="flex flex-col items-start">
                <p className="font-dm-bold text-label leading-[1.4] text-ink-strong whitespace-nowrap">Energy Relief</p>
                <div className="flex h-[24px] flex-col items-start pt-[2px]">
                  <p className="font-dm-medium text-body leading-[1.4] text-muted whitespace-nowrap">Help with heating bills</p>
                </div>
              </div>
            </div>
            <PrimaryButton size="small" label="Add to my check" onClick={onAddToCheck} className="max-w-full" />
          </div>
          <div className="flex w-full flex-col items-start gap-[10px]">
            <button type="button" onClick={readAloud} className={pill}>
              <img alt="" className="block size-[24px]" src={assets.speaker} />
              <span className="font-pj-extrabold text-body leading-normal text-ink-deep whitespace-nowrap">Read it to me</span>
            </button>
            <button type="button" onClick={onTextFamily} className={pill}>
              <img alt="" className="block size-[24px]" src={assets.chat} />
              <span className="font-pj-extrabold text-body leading-normal text-ink-deep whitespace-nowrap">Text this to family</span>
            </button>
          </div>
        </div>
      </div>
      <CovaDock bottom={40} onAsk={onAsk} onHome={onHome} />
    </Screen>
  );
}
