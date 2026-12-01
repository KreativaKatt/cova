import { useEffect, useRef, useState } from 'react';
import { assets } from '../components/assets';
import { BackButton, Checkbox, FixedFooter, InputField, PrimaryButton, Screen, SecondaryButton } from '../components/ui';

/* ---------- Splash ---------- */

export function Splash({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 2600);
    return () => window.clearTimeout(t);
  }, [onDone]);

  return (
    <Screen>
      <button type="button" aria-label="Continue" onClick={onDone} className="relative block h-dvh min-h-[480px] w-full">
        <span className="absolute left-[calc(50%+0.36px)] top-1/2 flex h-[276.008px] w-[340.727px] -translate-x-1/2 -translate-y-1/2 items-center justify-center overflow-clip rounded-[19.035px]">
          <span className="relative block h-[160.698px] w-[142.437px]">
            <span className="absolute left-[17.12px] top-[-0.14px] block h-[107.885px] w-[107.901px]">
              <img alt="" className="anim-petal-a absolute left-[24.5px] top-[56.97px] block h-[50.919px] w-[59.009px] max-w-none" src={assets.logoPetal1} />
              <img alt="" className="anim-petal-b absolute left-0 top-[24.49px] block h-[59.009px] w-[50.919px] max-w-none" src={assets.logoPetal2} />
              <img alt="" className="anim-petal-c absolute left-[24.39px] top-0 block h-[50.919px] w-[59.009px] max-w-none" src={assets.logoPetal3} />
              <img alt="" className="anim-petal-d absolute left-[56.98px] top-[24.39px] block h-[59.009px] w-[50.919px] max-w-none" src={assets.logoPetal4} />
            </span>
            <img alt="Cova" className="anim-wordmark absolute left-[-0.31px] top-[112.49px] block h-[49.015px] w-[142.763px] max-w-none" src={assets.logoWordmark} />
          </span>
        </span>
      </button>
    </Screen>
  );
}

/* ---------- Intro carousel ---------- */

const introPages = [
  {
    lines: ['Find help with food, medicine, and bills ', 'in minutes.'],
    offset: 1,
    activeDot: 'bg-forest',
    art: (
      <div className="absolute left-0 top-0 h-[232px] w-[346px]">
        <div className="absolute left-[-4px] top-[-6px] h-[258px] w-[353px] overflow-hidden">
          <img alt="" className="absolute left-[-111.07%] top-[-157.17%] h-[409.63%] w-[299.74%] max-w-none" src={assets.introArt} />
        </div>
      </div>
    ),
  },
  {
    lines: ['Discover support programs tailored to your needs.'],
    offset: -2,
    activeDot: 'bg-primary',
    art: (
      <div className="absolute left-0 top-0 h-[232.344px] w-[350.43px] rounded-[60px]">
        <div className="absolute left-[calc(50%-0.21px)] top-[calc(50%-0.17px)] h-[232px] w-[376px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
          <img alt="" className="absolute left-[-25.1%] top-[-247.61%] h-[376.1%] w-[232.19%] max-w-none" src={assets.introArt} />
        </div>
      </div>
    ),
  },
  {
    lines: ['100% Secure. No PIN, SSN, or EBT data stored.'],
    offset: -2,
    activeDot: 'bg-primary',
    art: (
      <div className="absolute left-0 top-0 h-[232px] w-[346px]">
        <div className="absolute left-[calc(50%-0.5px)] top-[calc(50%+7px)] h-[209px] w-[357px] -translate-x-1/2 -translate-y-1/2 overflow-hidden">
          <img alt="" className="absolute left-[-33.89%] top-[-28.31%] h-[435.48%] w-[254.96%] max-w-none" src={assets.introArt} />
        </div>
      </div>
    ),
  },
];

export function Intro({ onGetStarted }: { onGetStarted: () => void }) {
  const [page, setPage] = useState(0);
  const touchX = useRef<number | null>(null);

  useEffect(() => {
    const t = window.setTimeout(() => setPage((p) => (p + 1) % introPages.length), 3500);
    return () => window.clearTimeout(t);
  }, [page]);

  const step = (dir: number) => setPage((p) => (p + dir + introPages.length) % introPages.length);

  return (
    <Screen>
      <div className="flex min-h-dvh flex-col px-[28px] pt-[155px]">
        <div
          className="relative h-[464px] w-[346px] shrink-0"
          onTouchStart={(e) => (touchX.current = e.touches[0].clientX)}
          onTouchEnd={(e) => {
            if (touchX.current === null) return;
            const dx = e.changedTouches[0].clientX - touchX.current;
            if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1);
            touchX.current = null;
          }}
        >
          {introPages.map((p, i) => (
            <div
              key={i}
              aria-hidden={i !== page}
              className={`absolute inset-y-0 w-[346px] transition-opacity duration-500 ${i === page ? 'opacity-100' : 'opacity-0 pointer-events-none'}`}
              style={{ left: p.offset }}
            >
              {p.art}
              <div className="absolute left-px top-[324px] flex w-[345px] flex-col items-start gap-[16px]">
                <p className="w-full font-gelica text-h1 leading-[1.2] text-ink">
                  {p.lines.map((l, j) => (
                    <span key={j} className={p.lines.length > 1 ? 'block' : ''}>
                      {l}
                    </span>
                  ))}
                </p>
              </div>
            </div>
          ))}
          <div className="absolute top-[454px] flex w-[345px] gap-[6px] items-start transition-[left] duration-300" style={{ left: introPages[page].offset + 1 }}>
            {introPages.map((p, i) => (
              <button
                key={i}
                type="button"
                aria-label={`Slide ${i + 1}`}
                onClick={() => setPage(i)}
                className={`h-[10px] rounded-[5px] transition-all duration-300 ${i === page ? `w-[24px] ${p.activeDot}` : 'w-[10px] bg-mint'}`}
              />
            ))}
          </div>
        </div>
        <FixedFooter bottom={58}>
          <PrimaryButton label="Get started" onClick={onGetStarted} />
        </FixedFooter>
      </div>
    </Screen>
  );
}

/* ---------- Get started ---------- */

export function GetStarted({ onSignUp, onGuest }: { onSignUp: () => void; onGuest: () => void }) {
  return (
    <Screen>
      <div className="flex min-h-dvh items-center justify-center px-[26px] py-[72px]">
        <div className="flex w-[350px] flex-col items-center gap-[24px] translate-y-[0.5px]">
          <div className="flex flex-col items-center gap-[24px]">
            <div className="w-[344px]">
              <PrimaryButton label="Login / Sign up" icon={false} onClick={onSignUp} />
            </div>
            <div className="w-[346px]">
              <SecondaryButton label="Continue as Guest" onClick={onGuest} />
            </div>
          </div>
          <div className="flex items-center gap-[24px]">
            <img alt="" className="block h-px w-[131px]" src={assets.divider} />
            <p className="font-dm-bold text-label leading-[1.4] text-center text-ink whitespace-nowrap">OR</p>
            <img alt="" className="block h-px w-[131px]" src={assets.divider} />
          </div>
          <button
            type="button"
            onClick={onGuest}
            className="flex h-[56px] min-h-[56px] min-w-[280px] w-full items-center justify-center gap-[13.5px] px-[22.5px] py-[13.5px] rounded-[20px] bg-black active:opacity-85"
          >
            <img alt="" className="block shrink-0 size-[24px]" src={assets.apple} />
            <span className="flex-1 min-w-px font-dm-bold text-h4 leading-[1.2] text-center text-white">Continue with Apple</span>
          </button>
          <button
            type="button"
            onClick={onGuest}
            className="flex h-[56px] min-h-[56px] min-w-[280px] w-full items-center justify-center gap-[13.5px] px-[22.5px] py-[13.5px] rounded-[20px] border border-solid border-border bg-white active:bg-field-filled"
          >
            <span className="relative block shrink-0 size-[24px] overflow-hidden">
              <img alt="" className="absolute left-[-50%] top-0 h-full w-[200%] max-w-none" src={assets.google} />
            </span>
            <span className="flex-1 min-w-px font-dm-bold text-h4 leading-[1.2] text-center text-ink">Continue with Google</span>
          </button>
        </div>
      </div>
    </Screen>
  );
}

/* ---------- Sign up ---------- */

function TextLink({ label, onClick }: { label: string; onClick: () => void }) {
  return (
    <button type="button" onClick={onClick} className="flex h-[56px] items-center justify-center gap-[13.5px] px-[22.5px] py-[13.5px] rounded-[20px] active:bg-pressed">
      <span className="flex items-center justify-center gap-[8px]">
        <span className="font-dm-bold text-h4 leading-[1.2] text-center text-ink underline decoration-solid [text-underline-position:from-font] whitespace-nowrap">
          {label}
        </span>
        <img alt="" className="block size-[24px] rotate-180" src={assets.arrowBack} />
      </span>
    </button>
  );
}

export function SignUp({ onBack, onLogin, onCreate }: { onBack: () => void; onLogin: () => void; onCreate: () => void }) {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [confirm, setConfirm] = useState('');
  const [agreed, setAgreed] = useState(false);
  const passwordLongEnough = password.length >= 8;
  const passwordsMatch = password === confirm;
  const complete = Boolean(name.trim() && email.trim() && passwordLongEnough && confirm && passwordsMatch && agreed);

  return (
    <Screen bg="gradient">
      <div className="flex flex-col items-center gap-[24px] px-[28px] pt-[72px] pb-[48px]">
        <div className="flex h-[86px] w-full flex-col items-start justify-between">
          <BackButton onClick={onBack} />
          <h1 className="w-[337px] font-gelica text-h1 leading-[1.2] text-ink">Sign up</h1>
        </div>
        <div className="flex w-full flex-col items-center gap-[45px]">
          <div className="flex w-full flex-col items-start gap-[24px]">
            <div className="flex w-full flex-col items-start gap-[16px]">
              <div className="flex w-full flex-col items-start gap-[8px]">
                <InputField label="First & Last Name" required placeholder="Enter your name" value={name} onChange={setName} trailing="mic" autoComplete="name" />
                <InputField label="Email" required placeholder="Enter your email" value={email} onChange={setEmail} type="email" autoComplete="email" />
                <InputField
                  label="Password"
                  required
                  placeholder="Create a password"
                  value={password}
                  onChange={setPassword}
                  type="password"
                  trailing="visibility"
                  hint={passwordLongEnough ? undefined : 'must be at least 8 characters long'}
                  autoComplete="new-password"
                />
                <InputField
                  label="Confirm Password"
                  required
                  placeholder="Re-enter password"
                  value={confirm}
                  onChange={setConfirm}
                  type="password"
                  trailing="visibility"
                  hint={confirm && !passwordsMatch ? 'passwords must match' : undefined}
                  autoComplete="new-password"
                />
              </div>
              <div className="relative h-[37px] w-full">
                <div className="absolute left-0 top-0 flex items-start gap-[16px]">
                  <Checkbox checked={agreed} onChange={setAgreed} label="I agree to the Terms of Use and Privacy Policy" />
                  <div className="flex h-[37px] w-[296px] items-center">
                    <p className="w-[296px] font-dm-medium text-body leading-[1.4] text-ink">
                      {'Yes, I  have read and agree to Cova’s '}
                      <a href="#" onClick={(e) => e.preventDefault()} className="font-dm-bold text-primary underline decoration-solid [text-underline-position:from-font]">
                        Terms of Use
                      </a>
                      {' and '}
                      <a href="#" onClick={(e) => e.preventDefault()} className="font-dm-bold text-primary underline decoration-solid [text-decoration-skip-ink:none] [text-underline-position:from-font]">
                        Privacy Policy
                      </a>
                    </p>
                  </div>
                </div>
                <span className="absolute left-[287px] top-[17px] h-[24px] w-[8px] font-dm-bold text-label leading-[1.4] text-required">*</span>
              </div>
            </div>
            <PrimaryButton label="Create Account" disabled={!complete} disabledTone="soft" onClick={onCreate} />
          </div>
          <div className="flex w-full flex-col items-center justify-center">
            <div className="flex h-[20px] w-full items-center justify-center p-[8px]">
              <p className="font-gelica text-h2 leading-[1.2] text-center text-ink whitespace-nowrap">Already have an account?</p>
            </div>
            <TextLink label="Log in" onClick={onLogin} />
          </div>
        </div>
      </div>
    </Screen>
  );
}

/* ---------- Log in ---------- */

export function Login({ onBack, onCreateAccount, onLogin }: { onBack: () => void; onCreateAccount: () => void; onLogin: () => void }) {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <Screen bg="gradient">
      <div className="flex min-h-dvh flex-col px-[28px] pt-[72px] pb-[59px]">
        <div className="flex w-full flex-col items-start gap-[24px]">
          <BackButton onClick={onBack} />
          <h1 className="w-[337px] font-gelica text-h1 leading-[1.2] text-ink">Welcome!</h1>
          <div className="flex w-full flex-col items-start gap-[24px]">
            <InputField label="Email" placeholder="Enter your email" value={email} onChange={setEmail} type="email" autoComplete="email" />
            <InputField label="Password" placeholder="Enter your password" value={password} onChange={setPassword} type="password" trailing="visibility" autoComplete="current-password" />
          </div>
        </div>
        <div className="mt-[56px]">
          <PrimaryButton label="Log In" disabled={!email.trim() || !password} onClick={onLogin} />
        </div>
        <div className="min-h-[48px] flex-1" />
        <div className="mx-auto flex w-[233px] flex-col items-center">
          <div className="flex w-full items-center justify-center p-[8px]">
            <p className="font-gelica text-h2 leading-[1.2] text-center text-ink whitespace-nowrap">Don’t have a login?</p>
          </div>
          <TextLink label="Create Account" onClick={onCreateAccount} />
        </div>
      </div>
    </Screen>
  );
}
