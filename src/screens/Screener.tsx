import { useEffect, useState, type ReactNode } from 'react';
import { assets } from '../components/assets';
import { FixedFooter, Heading, InputField, Lede, PrimaryButton, Progress, Screen, SecondaryButton, TopBar, WhyLink, WhySheet } from '../components/ui';

export type SupportType = 'farm' | 'snap' | 'medical' | 'utility';
export type Household = { children: number; teens: number; adults: number; seniors: number };

export type ScreenerAnswers = {
  support: SupportType[];
  zip: string;
  medical: 'yes' | 'no' | null;
  income: string;
  household: Household;
};

export const emptyAnswers: ScreenerAnswers = {
  support: [],
  zip: '',
  medical: null,
  income: '',
  household: { children: 0, teens: 0, adults: 0, seniors: 0 },
};

type StepProps = {
  answers: ScreenerAnswers;
  setAnswers: (fn: (a: ScreenerAnswers) => ScreenerAnswers) => void;
  onBack: () => void;
  onNext: () => void;
  onAskCova: () => void;
};

function StepLayout({
  step,
  onBack,
  onAskCova,
  children,
  cta,
  bottomGap = 74,
  bg = 'ellipse',
}: {
  step: number;
  onBack: () => void;
  onAskCova: () => void;
  children: ReactNode;
  cta: ReactNode;
  bottomGap?: number;
  bg?: 'gradient' | 'ellipse';
}) {
  return (
    <Screen bg={bg}>
      <div className="flex min-h-dvh flex-col px-[28px] pt-[72px]">
        <div className="flex w-full flex-col items-start gap-[16px]">
          <TopBar onBack={onBack} onAskCova={onAskCova} />
          <Progress step={step} />
          {children}
        </div>
        <FixedFooter bottom={bottomGap}>{cta}</FixedFooter>
      </div>
    </Screen>
  );
}

const whyCopy = {
  zip: {
    title: 'Why we ask for your ZIP code',
    paragraphs: [
      'Programs are run by your county and state. Your ZIP code helps me show the ones near you.',
      'I only use it to find local programs. It is never shared.',
    ],
  },
  medical: {
    title: 'Why we ask about medical costs',
    paragraphs: [
      'Some programs count medical bills when deciding how much help you can get.',
      'If you are not sure, pick your best guess. You can change it later.',
    ],
  },
  income: {
    title: 'Why we ask about money coming in',
    paragraphs: [
      'Many programs are for people under a certain amount each month. A rough idea is enough.',
      "You can skip this. Tap ‘Rather not say' and I'll still show you programs.",
    ],
  },
  household: {
    title: 'Why we ask who lives with you',
    paragraphs: [
      'Many programs give more help to households that share food.',
      'Only count people who buy and share groceries with you.',
    ],
  },
};

function useWhy() {
  const [open, setOpen] = useState(false);
  return { open, show: () => setOpen(true), hide: () => setOpen(false) };
}

/* ---------- 1. Support type ---------- */

const supportOptions: { id: SupportType; label: string; icon: ReactNode; labelBox?: string }[] = [
  { id: 'farm', label: 'Farm Produce', icon: <img alt="" className="block size-[56px]" src={assets.supportFarm} /> },
  { id: 'snap', label: 'Senior SNAP', labelBox: 'h-[26px]', icon: <img alt="" className="block size-[56px]" src={assets.supportSnap} /> },
  {
    id: 'medical',
    label: 'Medical',
    labelBox: 'h-[26px]',
    icon: (
      <span className="relative block size-[56px] overflow-clip">
        <img alt="" className="absolute inset-0 block size-full" src={assets.supportMedicalBase} />
        <span className="absolute left-[22.32%] right-[22.32%] top-[12.5px] aspect-square overflow-clip">
          <span className="absolute inset-[10%_5%]">
            <img alt="" className="absolute inset-0 block size-full" src={assets.supportMedicalHand} />
          </span>
        </span>
      </span>
    ),
  },
  { id: 'utility', label: 'Utility Bill', labelBox: 'h-[26px]', icon: <img alt="" className="block size-[56px]" src={assets.supportUtility} /> },
];

export function SupportStep({ answers, setAnswers, onBack, onNext, onAskCova }: StepProps) {
  const toggle = (id: SupportType) =>
    setAnswers((a) => ({ ...a, support: a.support.includes(id) ? a.support.filter((s) => s !== id) : [...a.support, id] }));

  return (
    <StepLayout step={1} bg="gradient" bottomGap={68} onBack={onBack} onAskCova={onAskCova} cta={<PrimaryButton label="Continue" onClick={onNext} />}>
      <Heading>What support are you looking for today?</Heading>
      <Lede>Select all that apply. We will tailor your check to these programs so you only see what matters to you.</Lede>
      <div className="grid w-full grid-cols-2 gap-x-[20px] gap-y-[16px]">
        {supportOptions.map((o) => {
          const selected = answers.support.includes(o.id);
          return (
            <button
              key={o.id}
              type="button"
              aria-pressed={selected}
              onClick={() => toggle(o.id)}
              className={`flex min-h-[117px] flex-col items-center justify-center gap-[8px] p-[12px] rounded-[20px] border-[1.5px] border-solid transition-colors ${selected ? '' : 'border-border'} ${selected ? 'bg-selected border-selected-border shadow-[inset_0_0_0_0.5px_var(--color-selected-border)]' : 'bg-white active:bg-pressed'}`}
            >
              {o.icon}
              <span className={`flex flex-col items-center ${o.labelBox ?? ''}`}>
                <span className="font-pj-extrabold text-body leading-normal text-left text-ink-strong whitespace-nowrap">{o.label}</span>
              </span>
            </button>
          );
        })}
      </div>
    </StepLayout>
  );
}

/* ---------- 2. ZIP ---------- */

export function ZipStep({ answers, setAnswers, onBack, onNext, onAskCova }: StepProps) {
  const why = useWhy();
  return (
    <>
      <StepLayout step={2} onBack={onBack} onAskCova={onAskCova} cta={<PrimaryButton label="Continue" disabled={answers.zip.length < 5} onClick={onNext} />}>
        <Heading>What's your ZIP code?</Heading>
        <Lede>We use this to find local food and energy programs near you.</Lede>
        <div className="flex w-full flex-col items-start gap-[8px]">
          <InputField
            label="Zip Code"
            required
            placeholder="XXXXX"
            value={answers.zip}
            onChange={(zip) => setAnswers((a) => ({ ...a, zip }))}
            type="numeric"
            trailing="mic"
            maxLength={5}
            autoComplete="postal-code"
          />
          <WhyLink onClick={why.show} />
        </div>
      </StepLayout>
      {why.open && <WhySheet {...whyCopy.zip} onClose={why.hide} />}
    </>
  );
}

/* ---------- 3. Medical ---------- */

function AnswerOption({ label, selected, onSelect }: { label: string; selected: boolean; onSelect: () => void }) {
  return (
    <button
      type="button"
      role="radio"
      aria-checked={selected}
      onClick={onSelect}
      className={`flex h-[72px] min-h-[72px] w-full items-center gap-[8px] overflow-clip px-[18px] rounded-[20px] border-2 border-solid transition-colors ${selected ? 'bg-selected border-selected-border' : 'bg-white border-ink active:bg-pressed'}`}
    >
      {selected ? (
        <span className="flex size-[36px] shrink-0 items-center justify-center rounded-full border-2 border-solid border-selected-border bg-primary">
          <img alt="" className="block size-[22.5px]" src={assets.answerCheck} />
        </span>
      ) : (
        <span className="size-[36px] shrink-0 rounded-full border-2 border-solid border-ink" />
      )}
      <span className="w-[264px] font-dm-bold text-h4 leading-[1.2] text-left text-ink">{label}</span>
    </button>
  );
}

export function MedicalStep({ answers, setAnswers, onBack, onNext, onAskCova }: StepProps) {
  const why = useWhy();
  const pick = (medical: 'yes' | 'no') => setAnswers((a) => ({ ...a, medical }));
  return (
    <>
      <StepLayout step={3} onBack={onBack} onAskCova={onAskCova} cta={<PrimaryButton label="Continue" disabled={!answers.medical} onClick={onNext} />}>
        <Heading>Do you spend more than $35 a month out-of-pocket on medical expenses?</Heading>
        <Lede>We use this to find local medical programs near you.</Lede>
        <div className="flex w-full flex-col items-start gap-[24px]">
          <p className="font-dm-bold text-body leading-[1.4] text-ink-strong whitespace-nowrap">Pick an option</p>
          <div role="radiogroup" className="flex w-full flex-col items-start gap-[16px]">
            <AnswerOption label="YES, over $35/month" selected={answers.medical === 'yes'} onSelect={() => pick('yes')} />
            <AnswerOption label="NO, less than $35/month" selected={answers.medical === 'no'} onSelect={() => pick('no')} />
          </div>
          <WhyLink onClick={why.show} />
        </div>
      </StepLayout>
      {why.open && <WhySheet {...whyCopy.medical} onClose={why.hide} />}
    </>
  );
}

/* ---------- 4. Income ---------- */

export function IncomeStep({ answers, setAnswers, onBack, onNext, onAskCova }: StepProps) {
  const why = useWhy();
  return (
    <>
      <StepLayout step={4} onBack={onBack} onAskCova={onAskCova} cta={<PrimaryButton label="Continue" disabled={!answers.income} onClick={onNext} />}>
        <Heading>About how much money comes into your home each month?</Heading>
        <Lede>A rough estimate of Social Security or pension checks is fine. Never stored.</Lede>
        <div className="flex w-full flex-col items-start gap-[16px]">
          <div className="flex w-full flex-col items-start gap-[16px]">
            <InputField
              label="Monthly Income"
              placeholder="Enter a numeric value"
              value={answers.income}
              onChange={(income) => setAnswers((a) => ({ ...a, income }))}
              type="numeric"
              trailing="mic"
            />
            <div className="w-full">
              <SecondaryButton
                label="Rather not say."
                onClick={() => {
                  setAnswers((a) => ({ ...a, income: '' }));
                  onNext();
                }}
              />
            </div>
          </div>
          <WhyLink onClick={why.show} />
        </div>
      </StepLayout>
      {why.open && <WhySheet {...whyCopy.income} onClose={why.hide} />}
    </>
  );
}

/* ---------- 5. Household ---------- */

function Counter({ value, onChange, label }: { value: number; onChange: (n: number) => void; label: string }) {
  const canDecrease = value > 0;
  return (
    <div className="flex shrink-0 items-center justify-center gap-[16px] px-[4px]">
      <button
        type="button"
        aria-label={`Fewer ${label}`}
        disabled={!canDecrease}
        onClick={() => onChange(value - 1)}
        className={`relative size-[24px] shrink-0 rounded-[15px] border border-solid ${canDecrease ? 'border-ink' : 'bg-mint border-field-border cursor-default'}`}
      >
        <span className={`absolute left-[calc(50%-5px)] top-[calc(50%-11px)] font-dm-bold text-body leading-[1.4] whitespace-nowrap ${canDecrease ? 'text-primary-edge' : 'text-field-border'}`}>
          -
        </span>
      </button>
      <div className="flex w-[48px] shrink-0 flex-col items-center justify-center py-[8px] rounded-[8px] border border-solid border-field-border">
        <p className={`min-h-[20px] w-full font-dm-bold text-body leading-[1.4] text-center tabular-nums transition-opacity ${value > 0 ? 'text-ink opacity-100' : 'text-subtle opacity-50'}`} aria-live="polite">
          {value}
        </p>
      </div>
      <button
        type="button"
        aria-label={`More ${label}`}
        onClick={() => onChange(value + 1)}
        className="relative size-[24px] shrink-0 rounded-[15px] border border-solid border-ink active:bg-mint"
      >
        <span className="absolute left-[calc(50%-5px)] top-[calc(50%-11px)] font-dm-bold text-body leading-[1.4] text-primary-edge whitespace-nowrap">+</span>
      </button>
    </div>
  );
}

const householdRows: { key: keyof Household; label: string }[] = [
  { key: 'children', label: 'Children (<14)' },
  { key: 'teens', label: 'Teens (14-17)' },
  { key: 'adults', label: 'Adults (18-64)' },
  { key: 'seniors', label: 'Seniors (65+)' },
];

export function HouseholdStep({ answers, setAnswers, onBack, onNext, onAskCova }: StepProps) {
  const why = useWhy();
  return (
    <>
      <StepLayout step={5} onBack={onBack} onAskCova={onAskCova} cta={<PrimaryButton label="Continue" onClick={onNext} />}>
        <Heading>Who lives with you?</Heading>
        <Lede>Count anyone living with you who buys and shares groceries together.</Lede>
        <div className="flex w-full max-w-[334px] flex-col items-start gap-[16px]">
          <div className="flex w-full flex-col items-start gap-[16px]">
            {householdRows.map((r) => (
              <div key={r.key} className="flex w-full items-center justify-between">
                <p className="font-dm-bold text-body leading-[1.4] text-ink whitespace-nowrap">{r.label}</p>
                <Counter
                  label={r.label}
                  value={answers.household[r.key]}
                  onChange={(n) => setAnswers((a) => ({ ...a, household: { ...a.household, [r.key]: n } }))}
                />
              </div>
            ))}
          </div>
          <WhyLink onClick={why.show} />
        </div>
      </StepLayout>
      {why.open && <WhySheet {...whyCopy.household} onClose={why.hide} />}
    </>
  );
}

/* ---------- Loading ---------- */

export function Loading({ onDone }: { onDone: () => void }) {
  const [alt, setAlt] = useState(false);
  useEffect(() => {
    const blink = window.setInterval(() => setAlt((v) => !v), 450);
    const done = window.setTimeout(onDone, 2800);
    return () => {
      window.clearInterval(blink);
      window.clearTimeout(done);
    };
  }, [onDone]);

  return (
    <Screen>
      <div className="relative h-dvh min-h-[560px] w-full">
        <div className="absolute left-1/2 top-[240px] size-[124px] -translate-x-[calc(50%+3px)] rounded-full bg-field-filled shadow-[0px_1px_0px_0px_rgba(38,54,50,0.16),0px_10px_24px_0px_rgba(38,54,50,0.18)]" />
        <img alt="" className="absolute left-1/2 top-[280px] block h-[34px] w-[79px] -translate-x-[calc(50%+3.5px)] transition-opacity duration-150" src={alt ? assets.dotsB : assets.dotsA} />
        <button type="button" onClick={onDone} className="absolute left-1/2 top-[413px] flex w-[334px] -translate-x-1/2 flex-col items-start">
          <p className="w-full font-gelica text-h1 leading-[calc(36.8px*var(--text-scale,1))] text-center text-primary">Checking Local programs near Raleigh, NC...</p>
        </button>
      </div>
    </Screen>
  );
}
