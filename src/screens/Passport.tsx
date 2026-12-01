import { useState } from 'react';
import { assets } from '../components/assets';
import { BackButton, FixedFooter, PrimaryButton, Screen, TopBar } from '../components/ui';

const SNAP_URL = 'https://www.fns.usda.gov/snap/state-directory';
const SNAP_PHONE = 'tel:18006627030';

function QualifyBadge() {
  return (
    <div className="relative h-[36px] w-full">
      <div className="absolute left-0 top-0 flex items-center gap-[8px] px-[14px] py-[8px] rounded-[999px] bg-gold">
        <img alt="" className="block size-[20px]" src={assets.sparkle} />
        <p className="font-pj-extrabold text-[length:calc(15px*var(--text-scale,1))] leading-normal text-ink-strong whitespace-nowrap">You may qualify</p>
      </div>
    </div>
  );
}

/* ---------- Passport ---------- */

export function Passport({ onBack, onChangeAnswers, onSeeNeeds }: { onBack: () => void; onChangeAnswers: () => void; onSeeNeeds: () => void }) {
  return (
    <Screen>
      <div className="flex flex-col pb-[48px]">
        <header className="flex h-[320px] w-full flex-col items-start bg-forest pt-[72px] pb-[26px] pl-[27px] pr-[33px] rounded-bl-[30px] rounded-br-[30px]">
          <div className="flex w-full max-w-[334px] flex-col items-start gap-[16px]">
            <BackButton light onClick={onBack} />
            <p className="w-full font-dm-bold text-label leading-[calc(27px*var(--text-scale,1))] text-field-filled">Your Benefits Passport</p>
            <div className="flex w-full flex-col items-start gap-[24px]">
              <h1 className="w-full font-gelica text-h1 leading-[1.2] text-white">Programs you may qualify for</h1>
              <button type="button" onClick={onChangeAnswers} className="flex items-center gap-[10px] active:opacity-70">
                <img alt="" className="block size-[22px]" src={assets.pencil} />
                <span className="font-dm-medium text-body leading-[1.4] text-left text-white whitespace-nowrap">Change my answers</span>
              </button>
            </div>
          </div>
        </header>
        <div className="px-[28px] pt-[28px]">
          <article className="flex w-full flex-col items-center justify-center gap-[16px] p-[16px] rounded-[24px] bg-white">
            <QualifyBadge />
            <h2 className="w-full font-gelica text-h1 leading-[1.2] text-forest">Wake County Senior SNAP</h2>
            <p className="w-full font-dm-medium text-body leading-[1.4] text-[#26332e]">
              Monthly grocery funds loaded on an EBT card for Food Lion, Walmart, and farm stands.
            </p>
            <PrimaryButton size="small" label="See what you need" onClick={onSeeNeeds} />
          </article>
        </div>
      </div>
    </Screen>
  );
}

/* ---------- Document checklist ---------- */

const documents = [
  { id: 'id', title: 'Photo ID', desc: 'A state ID card.' },
  { id: 'address', title: 'Proof of address', desc: 'A recent utility bill or lease.' },
  { id: 'income', title: 'Proof of income', desc: 'A pay stub or benefits letter.' },
  { id: 'medical', title: 'Medical bills', desc: 'Statements from this year.' },
];

export function Checklist({
  ready,
  onToggle,
  onBack,
  onAskCova,
  onWhatsNext,
}: {
  ready: string[];
  onToggle: (id: string) => void;
  onBack: () => void;
  onAskCova: () => void;
  onWhatsNext: () => void;
}) {
  return (
    <Screen bg="gradient">
      <div className="flex flex-col items-start gap-[16px] px-[28px] pt-[72px] pb-[48px]">
        <TopBar onBack={onBack} onAskCova={onAskCova} />
        <div className="flex w-full flex-col items-start gap-[16px] rounded-[24px]">
          <QualifyBadge />
          <h2 className="w-full font-gelica text-h1 leading-[1.2] text-forest">Wake County Senior SNAP</h2>
          <p className="w-full font-dm-medium text-body leading-[1.4] text-[#425049]">
            Monthly grocery funds loaded on an EBT card for Food Lion, Walmart, and farm stands.
          </p>
        </div>
        <div className="flex w-full max-w-[334px] flex-col items-start gap-[24px]">
          <div className="flex w-full flex-col items-start gap-[16px]">
            <div className="flex w-full items-center justify-between gap-[16px] text-ink whitespace-nowrap">
              <h3 className="font-gelica text-h2 leading-[1.2]">What you'll need</h3>
              <p className="font-dm-extrabold text-body leading-[1.4]" aria-live="polite">
                {ready.length} of {documents.length} ready
              </p>
            </div>
            <div className="flex w-full flex-col items-start gap-[16px]">
              <p className="w-full font-dm-medium text-body leading-[1.4] text-subtle">Tap each one when you have it. You don't need them all today.</p>
              {documents.map((d) => {
                const done = ready.includes(d.id);
                return (
                  <button
                    key={d.id}
                    type="button"
                    role="checkbox"
                    aria-checked={done}
                    onClick={() => onToggle(d.id)}
                    className={`flex w-full items-center justify-between px-[24px] py-[16px] rounded-[20px] border-2 border-solid text-left transition-colors ${done ? 'bg-mint-soft border-forest' : 'bg-white border-border-card'}`}
                  >
                    <span className="flex flex-col items-start">
                      <span className="font-dm-extrabold text-label leading-normal text-ink-strong whitespace-nowrap">{d.title}</span>
                      <span className="flex h-[25px] flex-col items-start pt-[4px]">
                        <span className="font-dm-medium text-body leading-[1.4] text-muted whitespace-nowrap">{d.desc}</span>
                      </span>
                    </span>
                    {done ? (
                      <span className="flex size-[36px] shrink-0 items-center justify-center rounded-[999px] border-2 border-solid border-primary bg-primary">
                        <img alt="" className="block size-[18px]" src={assets.check} />
                      </span>
                    ) : (
                      <span className="size-[36px] shrink-0 rounded-[18px] border-[2.5px] border-solid border-[#26413a] bg-white" />
                    )}
                  </button>
                );
              })}
            </div>
            <div className="flex w-full flex-col items-start gap-[16px]">
              <h3 className="flex h-[38px] w-full flex-col items-start font-gelica text-h2 leading-[1.2] text-forest">Apply for Senior SNAP</h3>
              <button
                type="button"
                onClick={onWhatsNext}
                className="flex w-full flex-col items-start p-[16px] rounded-[24px] border-[1.5px] border-solid border-border-soft bg-white text-left active:bg-paper"
              >
                <span className="flex w-full items-center justify-between">
                  <span className="font-dm-bold text-h3 leading-[1.3] text-ink-strong whitespace-nowrap">You're leaving Cova</span>
                  <img alt="" className="block size-[24px]" src={assets.external} />
                </span>
                <span className="flex h-[26px] flex-col items-start pt-[6px]">
                  <span className="font-dm-regular text-body leading-normal text-muted whitespace-nowrap">Official NC website</span>
                </span>
                <span className="flex w-full flex-col items-start pt-[16px]">
                  <span className="flex w-full flex-col items-start p-[16px] rounded-[18px] bg-mint-soft">
                    <span className="w-[275px] font-dm-bold text-label leading-[1.4] text-ink-deep">NC Food and Nutrition Services</span>
                    <span className="flex w-[275px] flex-col items-start pt-[10px]">
                      <span className="w-[275px] font-mono-menlo text-[length:calc(14.5px*var(--text-scale,1))] leading-[calc(21.75px*var(--text-scale,1))] text-[#26413a] break-all">{SNAP_URL}</span>
                    </span>
                  </span>
                </span>
              </button>
            </div>
          </div>
          <div className="flex w-full flex-col items-start gap-[8px]">
            <p className="w-full font-dm-bold text-body leading-[1.4] text-ink-strong">Ask for help</p>
            <a
              href={SNAP_PHONE}
              className="flex w-full items-center justify-center gap-[16px] px-[24px] py-[16px] rounded-[20px] border-2 border-solid border-border-card bg-white active:bg-paper"
            >
              <img alt="" className="block size-[24px]" src={assets.phone} />
              <span className="font-dm-extrabold text-label leading-normal text-ink-strong whitespace-nowrap">Call SNAP</span>
            </a>
          </div>
        </div>
      </div>
    </Screen>
  );
}

/* ---------- What's next ---------- */

export function WhatsNext({ onBack, onAskCova, onSendFamily }: { onBack: () => void; onAskCova: () => void; onSendFamily: () => void }) {
  const card = 'flex min-h-[92px] w-full items-center gap-[16px] py-[16px] pr-[16px] rounded-[20px] border-[1.5px] border-solid border-border-soft bg-white text-left active:bg-paper';
  const circle = (icon: string) => (
    <span className="flex size-[64px] shrink-0 items-center justify-center rounded-[999px] bg-forest">
      <img alt="" className="block size-[30px]" src={icon} />
    </span>
  );
  return (
    <Screen>
      <div className="flex flex-col items-start gap-[16px] px-[28px] pt-[72px] pb-[48px]">
        <div className="flex w-full max-w-[334px] flex-col items-start gap-[16px]">
          <TopBar onBack={onBack} onAskCova={onAskCova} />
          <div className="flex w-full flex-col items-start gap-[16px] rounded-[24px]">
            <h2 className="w-full font-gelica text-h1 leading-[1.2] text-forest">What’s Next?</h2>
            <p className="font-dm-bold text-body leading-[1.4] text-ink-strong whitespace-nowrap">Pick one.</p>
          </div>
          <div className="flex w-full flex-col items-start gap-[16px]">
            <button type="button" onClick={onSendFamily} className={`${card} pl-[16px]`}>
              {circle(assets.message)}
              <span className="font-dm-bold text-label leading-[1.4] text-ink-deep whitespace-nowrap">Send to my family</span>
            </button>
            <a href={SNAP_URL} target="_blank" rel="noreferrer" className={`${card} pl-[14px]`}>
              {circle(assets.globe)}
              <span className="flex-[195_0_0] min-w-px">
                <span className="block w-[195px] font-dm-bold text-label leading-[1.4] text-ink-deep">Apply online or by mail</span>
              </span>
            </a>
            <a href={SNAP_PHONE} className={`${card} pl-[16px]`}>
              {circle(assets.phoneCall)}
              <span className="flex-[195_0_0] min-w-px font-dm-bold text-label leading-[1.4] text-ink-deep whitespace-nowrap">Call SNAP</span>
            </a>
          </div>
        </div>
      </div>
    </Screen>
  );
}

/* ---------- Send to family ---------- */

export function SendFamily({ onBack, onAskCova, onContinue }: { onBack: () => void; onAskCova: () => void; onContinue: () => void }) {
  const [selected, setSelected] = useState(false);
  return (
    <Screen>
      <div className="flex min-h-dvh flex-col px-[28px] pt-[72px]">
        <div className="flex w-full max-w-[334px] flex-col items-start gap-[16px]">
          <TopBar onBack={onBack} onAskCova={onAskCova} />
          <div className="flex w-full flex-col items-start p-[18px] rounded-tl-[24px] rounded-tr-[24px] rounded-br-[24px] rounded-bl-[8px] bg-forest">
            <p className="w-full font-dm-medium text-body leading-[1.4] text-paper">
              {"Hi, it's [Your name]. I used Cova to find help. I may qualify for [Program name]. I need a photo ID and proof of address. Can you help me? [Link]"}
            </p>
          </div>
          <div className="flex w-full flex-col items-start gap-[8px]">
            <p className="w-full font-pj-extrabold text-body leading-normal text-ink-strong">Who should get it?</p>
            <button
              type="button"
              aria-pressed={selected}
              onClick={() => setSelected((s) => !s)}
              className={`flex min-h-[80px] w-full items-center gap-[14px] px-[16px] py-[12px] border-[1.5px] border-solid transition-colors ${selected ? '' : 'border-border-soft'} ${selected ? 'bg-selected border-selected-border rounded-[20px]' : 'bg-white rounded-[20px] active:bg-pressed'}`}
            >
              <img alt="" className="block size-[64px] shrink-0 rounded-[999px] object-cover" src={assets.jodi} />
              <span className="font-pj-extrabold text-label leading-[calc(22.5px*var(--text-scale,1))] text-left text-ink-deep whitespace-nowrap">Jodi</span>
            </button>
          </div>
        </div>
        <FixedFooter bottom={58}>
          <PrimaryButton label="Continue" onClick={onContinue} />
        </FixedFooter>
      </div>
    </Screen>
  );
}

/* ---------- All set ---------- */

export function AllSet({ onBack, onAskCova, onContinue }: { onBack: () => void; onAskCova: () => void; onContinue: () => void }) {
  return (
    <Screen>
      <div className="flex min-h-dvh flex-col px-[28px] pt-[72px]">
        <div className="w-full max-w-[334px]">
          <TopBar onBack={onBack} onAskCova={onAskCova} />
        </div>
        <div className="mt-[144px] flex flex-col items-center gap-[24px] -translate-x-[6px]">
          <div className="flex size-[170px] items-center justify-center rounded-full bg-gold-deep" role="img" aria-label="Sent">
            <img alt="" className="block size-[96px]" src={assets.allSet} />
          </div>
          <p className="font-gelica text-h1 leading-[1.2] text-ink whitespace-nowrap">You're all set</p>
        </div>
        <FixedFooter bottom={58}>
          <PrimaryButton label="Continue" onClick={onContinue} />
        </FixedFooter>
      </div>
    </Screen>
  );
}
