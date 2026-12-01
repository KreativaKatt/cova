import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { assets } from './assets';

/* ---------- Preferences (text size + account) ---------- */

export type TextSize = 'regular' | 'medium' | 'large';

export const PrefsContext = createContext<{ openPrefs: () => void }>({ openPrefs: () => {} });

/* ---------- Screen shells ---------- */

const gradientBg =
  "url(\"data:image/svg+xml;utf8,<svg viewBox='0 0 402 874' xmlns='http://www.w3.org/2000/svg' preserveAspectRatio='none'><rect x='0' y='0' height='100%' width='100%' fill='url(%23grad)' opacity='1'/><defs><radialGradient id='grad' gradientUnits='userSpaceOnUse' cx='0' cy='0' r='10' gradientTransform='matrix(-7.8569e-7 35.8 -40.061 -8.7919e-7 201 746)'><stop stop-color='rgba(255,241,215,1)' offset='0'/><stop stop-color='rgba(255,250,238,1)' offset='1'/></radialGradient></defs></svg>\")";

type ScreenProps = {
  children: ReactNode;
  /** Background treatment used by the source frame. */
  bg?: 'gradient' | 'ellipse';
  className?: string;
};

/** Full-viewport, vertically scrollable page with the frame's fixed background. */
export function Screen({ children, bg = 'ellipse', className = '' }: ScreenProps) {
  return (
    <div className="relative min-h-dvh w-full">
      <div aria-hidden className="pointer-events-none fixed inset-0 overflow-hidden bg-cream">
        {bg === 'gradient' ? (
          <div className="absolute inset-0" style={{ backgroundImage: gradientBg, backgroundSize: '100% 100%' }} />
        ) : (
          <div className="absolute left-[-73px] size-[530px] top-[calc(100%-340px)]">
            <div className="absolute inset-[-69.49%]">
              <img alt="" className="block max-w-none size-full" src={assets.ellipse} />
            </div>
          </div>
        )}
      </div>
      <div className={`anim-screen-in relative ${className}`}>{children}</div>
    </div>
  );
}

/* ---------- Buttons ---------- */

type PrimaryButtonProps = {
  label: string;
  onClick?: () => void;
  disabled?: boolean;
  icon?: boolean;
  /** "small" is the 312px card variant. Disabled "soft" uses the translucent mint fill. */
  size?: 'default' | 'small';
  disabledTone?: 'solid' | 'soft';
  className?: string;
};

export function PrimaryButton({
  label,
  onClick,
  disabled = false,
  icon = true,
  size = 'default',
  disabledTone = 'solid',
  className = '',
}: PrimaryButtonProps) {
  const small = size === 'small';
  const surface = disabled
    ? `${disabledTone === 'soft' ? 'bg-[rgba(209,224,213,0.5)]' : 'bg-mint'} border-field-border py-[13.5px]`
    : `bg-primary border-primary-edge py-[16px] shadow-edge-primary group-active:bg-primary-edge group-active:shadow-none ${small ? 'group-active:top-[calc(50%+3px)]' : ''}`;
  return (
    <button
      type="button"
      onClick={onClick}
      disabled={disabled}
      className={`group relative block shrink-0 ${small ? 'h-[66px] w-[312px]' : 'h-[64px] w-full'} ${disabled ? 'pointer-events-none cursor-default' : ''} ${className}`}
    >
      <span
        className={`absolute left-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center min-h-[56px] w-full px-[22.5px] rounded-[20px] border-2 border-solid ${surface} ${small && !disabled ? 'top-[calc(50%-2.5px)]' : 'top-1/2'}`}
      >
        <span className="flex flex-1 gap-[14px] items-center min-w-px">
          <span className={`flex-1 min-w-px font-dm-bold text-h4 leading-[1.2] text-center ${disabled ? 'text-subtle' : 'text-on-primary'}`}>
            {label}
          </span>
          {icon && (
            <img alt="" className="block shrink-0 size-[24px]" src={disabled ? assets.arrowDisabled : assets.arrowLight} />
          )}
        </span>
      </span>
    </button>
  );
}

export function SecondaryButton({ label, onClick, className = '' }: { label: string; onClick?: () => void; className?: string }) {
  return (
    <button type="button" onClick={onClick} className={`group relative block h-[64px] w-full shrink-0 ${className}`}>
      <span className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center min-h-[56px] min-w-[280px] w-full px-[22.5px] py-[16px] rounded-[20px] border-2 border-solid border-primary-edge bg-white shadow-edge-primary group-active:bg-mint group-active:shadow-none">
        <span className="flex-1 min-w-px font-dm-bold text-h4 leading-[1.2] text-center text-ink">{label}</span>
      </span>
    </button>
  );
}

/** Rounded pill CTA used on cards and the income screen. */
export function PillButton({ label, onClick, height = 56, className = '' }: { label: string; onClick?: () => void; height?: number; className?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{ height }}
      className={`flex w-full items-center justify-center rounded-[999px] border-2 border-solid border-forest-edge bg-forest drop-shadow-[0px_3px_0px_#0e2a22] active:translate-y-[2px] active:drop-shadow-none ${className}`}
    >
      {label}
    </button>
  );
}

export function BackButton({ onClick, light = false }: { onClick?: () => void; light?: boolean }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="group relative flex shrink-0 gap-[14px] items-center pr-[8px] py-[8px] rounded-[20px]"
    >
      <span
        aria-hidden
        className={`absolute left-[-6px] top-[-2px] h-[44px] w-[107px] rounded-[20px] opacity-0 group-active:opacity-100 ${light ? 'bg-white/15' : 'bg-pressed'}`}
      />
      <img alt="" className="relative block size-[24px]" src={light ? assets.arrowBackLight : assets.arrowBack} />
      <span className={`relative font-dm-bold text-h4 leading-[1.2] text-center whitespace-nowrap ${light ? 'text-on-primary' : 'text-ink'}`}>Back</span>
    </button>
  );
}

export function Tools({ onAskCova }: { onAskCova?: () => void }) {
  const { openPrefs } = useContext(PrefsContext);
  return (
    <div className="flex shrink-0 gap-[14px] items-center">
      <button
        type="button"
        aria-label="Ask Cova"
        onClick={onAskCova}
        className="flex flex-col items-start p-[4px] w-[30px] bg-terracotta rounded-tl-[28px] rounded-tr-[28px] rounded-bl-[28px] active:opacity-80"
      >
        <img alt="" className="block h-[21.999px] w-[22.008px]" src={assets.askCovaMark} />
      </button>
      <button type="button" aria-label="Preferences" onClick={openPrefs} className="flex flex-col items-center rounded-[8px] active:bg-pressed">
        <img alt="" className="block size-[30px]" src={assets.sliders} />
      </button>
    </div>
  );
}

export function TopBar({ onBack, onAskCova, tools = true }: { onBack?: () => void; onAskCova?: () => void; tools?: boolean }) {
  return (
    <div className="flex w-full items-start justify-between">
      <BackButton onClick={onBack} />
      {tools && <Tools onAskCova={onAskCova} />}
    </div>
  );
}

export function Progress({ step, total = 5 }: { step: number; total?: number }) {
  return (
    <div className="flex w-full gap-[6.75px] items-start" role="progressbar" aria-valuenow={step} aria-valuemax={total}>
      {Array.from({ length: total }, (_, i) => (
        <div key={i} className={`h-[9px] flex-1 min-w-px rounded-full ${i < step ? 'bg-primary' : 'bg-mint'}`} />
      ))}
    </div>
  );
}

export function Heading({ children, className = '' }: { children: ReactNode; className?: string }) {
  return <h1 className={`w-full font-gelica text-h1 leading-[1.2] text-forest ${className}`}>{children}</h1>;
}

export function Lede({ children }: { children: ReactNode }) {
  return <p className="w-full font-dm-medium text-body leading-[1.4] text-muted">{children}</p>;
}

export function WhyLink({ onClick }: { onClick?: () => void }) {
  return (
    <button type="button" onClick={onClick} className="group relative flex w-full gap-[12px] items-center">
      <span aria-hidden className="absolute -inset-x-[10px] -inset-y-[8px] rounded-[20px] bg-pressed opacity-0 group-active:opacity-100" />
      <img alt="" className="relative block shrink-0 size-[28px]" src={assets.help} />
      <span className="relative font-dm-bold text-label leading-[1.4] text-ink-deep whitespace-nowrap">Why am I asked this?</span>
    </button>
  );
}

/* ---------- Form controls ---------- */

type InputFieldProps = {
  label: string;
  required?: boolean;
  placeholder: string;
  value: string;
  onChange: (v: string) => void;
  type?: 'text' | 'email' | 'password' | 'numeric';
  trailing?: 'mic' | 'visibility' | 'none';
  hint?: string;
  autoComplete?: string;
  maxLength?: number;
};

export function InputField({
  label,
  required = false,
  placeholder,
  value,
  onChange,
  type = 'text',
  trailing = 'none',
  hint,
  autoComplete,
  maxLength,
}: InputFieldProps) {
  const [focused, setFocused] = useState(false);
  const [revealed, setRevealed] = useState(false);
  const filled = value.length > 0;
  // Completed once information is entered; Selected while focused and still empty.
  const surface = filled ? 'bg-field-filled border-field-border' : focused ? 'bg-field-filled border-primary' : 'bg-white border-field-border';
  const inputType = type === 'password' ? (revealed ? 'text' : 'password') : type === 'numeric' ? 'text' : type;

  return (
    <label className={`flex w-full flex-col gap-[8px] ${hint ? 'mb-[-8px]' : ''}`}>
      <span className="flex gap-[4px] items-center font-dm-bold text-label leading-[1.4] whitespace-nowrap">
        <span className="text-ink">{label}</span>
        {required && <span className="text-required">*</span>}
      </span>
      <span className={`relative block w-full ${hint ? 'h-[77px]' : 'h-[72px]'}`}>
        <span className={`absolute left-0 top-0 flex h-[64px] w-full items-center justify-between gap-[8px] overflow-clip px-[18px] rounded-[20px] border-2 border-solid transition-colors ${surface}`}>
          <input
            type={inputType}
            inputMode={type === 'numeric' ? 'numeric' : undefined}
            value={value}
            placeholder={placeholder}
            autoComplete={autoComplete}
            maxLength={maxLength}
            onFocus={() => setFocused(true)}
            onBlur={() => setFocused(false)}
            onChange={(e) => onChange(type === 'numeric' ? e.target.value.replace(/[^0-9]/g, '') : e.target.value)}
            className="min-w-0 flex-1 bg-transparent font-dm-medium text-body leading-[1.4] text-ink caret-ink outline-none placeholder:text-subtle placeholder:opacity-100"
          />
          {trailing === 'mic' && <img alt="" className="block shrink-0 size-[26.398px]" src={assets.mic} />}
          {trailing === 'visibility' && (
            <button
              type="button"
              aria-label={revealed ? 'Hide password' : 'Show password'}
              onMouseDown={(e) => e.preventDefault()}
              onClick={() => setRevealed((r) => !r)}
              className="shrink-0"
            >
              <img alt="" className="block size-[26.398px]" src={revealed ? assets.visibilityOn : assets.visibilityOff} />
            </button>
          )}
        </span>
      </span>
      {hint && (
        <span className="flex w-full items-start mt-[-8px]">
          <span className="h-[22px] w-[20px] shrink-0" />
          <span className="font-dm-medium text-body leading-[1.4] text-subtle whitespace-nowrap">{hint}</span>
        </span>
      )}
    </label>
  );
}

export function Checkbox({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="checkbox"
      aria-checked={checked}
      aria-label={label}
      onClick={() => onChange(!checked)}
      className={`flex shrink-0 size-[24px] items-center justify-center rounded-[6px] border-2 border-solid ${checked ? 'bg-primary border-primary' : 'border-ink'}`}
    >
      {checked && <img alt="" className="block size-[16px]" src={assets.checkSmall} />}
    </button>
  );
}

/* ---------- Overlays ---------- */

/** Bottom sheet whose exit animation mirrors its entrance. Children get a `close` callback. */
export function BottomSheet({
  label,
  onClose,
  children,
}: {
  label: string;
  onClose: () => void;
  children: (close: () => void) => ReactNode;
}) {
  const [closing, setClosing] = useState(false);
  const close = () => setClosing(true);

  useEffect(() => {
    if (!closing) return;
    const t = window.setTimeout(onClose, 260);
    return () => window.clearTimeout(t);
  }, [closing, onClose]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === 'Escape' && setClosing(true);
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, []);

  return (
    <div className="fixed inset-0 z-50" role="dialog" aria-modal="true" aria-label={label}>
      <button
        type="button"
        aria-label="Close"
        onClick={close}
        className={`absolute inset-0 bg-[rgba(70,70,70,0.4)] ${closing ? 'anim-fade-out' : 'anim-fade-in'}`}
      />
      <div
        className={`absolute inset-x-0 bottom-0 max-h-[92dvh] min-h-[402px] overflow-y-auto bg-white rounded-tl-[30px] rounded-tr-[30px] ${closing ? 'anim-sheet-down' : 'anim-sheet-up'}`}
      >
        {children(close)}
      </div>
    </div>
  );
}

function SheetHeader({ title, onClose, titleWidth = 'w-[210px]' }: { title: string; onClose: () => void; titleWidth?: string }) {
  return (
    <div className="flex w-full items-start justify-between">
      <h2 className={`${titleWidth} font-gelica text-h2 leading-[calc(30px*var(--text-scale,1))] text-primary-edge`}>{title}</h2>
      <button type="button" aria-label="Close" onClick={onClose} className="shrink-0 rounded-[8px] active:bg-pressed">
        <img alt="" className="block size-[24px]" src={assets.close} />
      </button>
    </div>
  );
}

export function WhySheet({ title, paragraphs, onClose }: { title: string; paragraphs: string[]; onClose: () => void }) {
  return (
    <BottomSheet label={title} onClose={onClose}>
      {(close) => (
        <div className="mx-auto flex w-full max-w-[390px] flex-col items-center justify-center gap-[8px] overflow-clip px-[22.5px] pt-[22.5px] pb-[27px] rounded-tl-[28px] rounded-tr-[28px]">
          <SheetHeader title={title} onClose={close} />
          <div className="flex w-full flex-col items-center gap-[16px]">
            {paragraphs.map((p) => (
              <p key={p} className="w-full font-dm-medium text-body leading-[calc(27px*var(--text-scale,1))] text-ink">
                {p}
              </p>
            ))}
            <PrimaryButton label="Got it" icon={false} onClick={close} />
          </div>
        </div>
      )}
    </BottomSheet>
  );
}

const textSizes: { id: TextSize; label: string; sample: string }[] = [
  { id: 'regular', label: 'Regular', sample: 'text-[16px]' },
  { id: 'medium', label: 'Medium', sample: 'text-[18px]' },
  { id: 'large', label: 'Large', sample: 'text-[20px]' },
];

const accountRows = ['Edit profile', 'Notifications', 'Language', 'Privacy & security'];

export function PreferencesSheet({
  textSize,
  onTextSize,
  onSignOut,
  onClose,
}: {
  textSize: TextSize;
  onTextSize: (t: TextSize) => void;
  onSignOut: () => void;
  onClose: () => void;
}) {
  return (
    <BottomSheet label="Preferences" onClose={onClose}>
      {(close) => (
        <div className="mx-auto flex w-full max-w-[390px] flex-col gap-[24px] px-[22.5px] pt-[22.5px] pb-[27px]">
          <SheetHeader title="Preferences" onClose={close} />

          <section className="flex w-full flex-col gap-[12px]" aria-label="Text size">
            <div className="flex items-center gap-[12px]">
              <span className="flex size-[56px] shrink-0 items-center justify-center p-[8px] rounded-[37px] border border-solid border-primary-edge bg-field-filled shadow-edge-primary">
                <span className="font-dm-bold text-h4 leading-[1.2] text-center text-ink whitespace-nowrap">Aa</span>
              </span>
              <p className="font-dm-bold text-label leading-[1.4] text-ink">Text Size</p>
            </div>
            <div role="radiogroup" className="grid w-full grid-cols-3 gap-[8px]">
              {textSizes.map((t) => {
                const selected = t.id === textSize;
                return (
                  <button
                    key={t.id}
                    type="button"
                    role="radio"
                    aria-checked={selected}
                    onClick={() => onTextSize(t.id)}
                    className={`flex h-[72px] flex-col items-center justify-center gap-[2px] rounded-[20px] border-2 border-solid ${selected ? 'bg-selected border-selected-border' : 'bg-white border-border active:bg-pressed'}`}
                  >
                    <span className={`font-dm-bold leading-[1.2] text-ink ${t.sample}`}>A</span>
                    <span className="font-dm-medium text-[14px] leading-[1.4] text-ink">{t.label}</span>
                  </button>
                );
              })}
            </div>
          </section>

          <section className="flex w-full flex-col gap-[8px]" aria-label="Account">
            <p className="font-dm-bold text-label leading-[1.4] text-ink">Account</p>
            <div className="flex w-full flex-col overflow-hidden rounded-[20px] border-[1.5px] border-solid border-border-soft">
              {accountRows.map((row, i) => (
                <button
                  key={row}
                  type="button"
                  className={`flex min-h-[56px] w-full items-center justify-between px-[16px] text-left bg-white active:bg-pressed ${i > 0 ? 'border-t border-solid border-border' : ''}`}
                >
                  <span className="font-dm-medium text-body leading-[1.4] text-ink">{row}</span>
                  <img alt="" className="block size-[20px] rotate-180" src={assets.arrowBack} />
                </button>
              ))}
            </div>
          </section>

          <SecondaryButton
            label="Sign out"
            onClick={() => {
              close();
              window.setTimeout(onSignOut, 260);
            }}
          />
        </div>
      )}
    </BottomSheet>
  );
}

/** Bottom CTA pinned to the viewport so it never scrolls with the page. */
export function FixedFooter({ bottom, children }: { bottom: number; children: ReactNode }) {
  return (
    <>
      {/* Reserves space so content can scroll clear of the footer. */}
      <div aria-hidden className="shrink-0" style={{ height: bottom + 64 + 24 }} />
      <div className="fixed inset-x-0 z-30 px-[28px]" style={{ bottom }}>
        {children}
      </div>
    </>
  );
}

/* ---------- Bottom navigation ---------- */

export type NavTab = 'home' | 'plan' | 'cova' | 'savings' | 'profile';

export function NavBar({ onHome, onAskCova, firstVisit = false }: { onHome?: () => void; onAskCova?: () => void; firstVisit?: boolean }) {
  const icons = firstVisit
    ? { home: assets.navHomeFirst, chat: assets.navChatFirst, cova: assets.navCovaFirst, bell: assets.navBellFirst, user: assets.navUserFirst }
    : { home: assets.navHome, chat: assets.navChat, cova: assets.navCova, bell: assets.navBell, user: assets.navUser };
  const muted = 'font-dm-bold text-[12px] leading-[1.4] opacity-55 text-nav-muted whitespace-nowrap';
  return (
    <nav className="relative flex h-[73px] w-[363px] items-end justify-center gap-[8px] px-[16px] pb-[8px] bg-white rounded-[30px]">
      <button type="button" onClick={onHome} className="relative flex h-[58px] w-[50px] flex-col items-center gap-[12px] overflow-clip pt-[4px]">
        <span className="relative flex h-[26px] w-[28px] items-center justify-center overflow-clip">
          <img alt="" className="block size-[26px]" src={icons.home} />
          <span className="absolute left-[13.1px] top-[14.8px] h-[6px] w-[1.8px] rounded-[1px] bg-white" />
        </span>
        <span className={`font-dm-bold text-[12px] leading-[1.4] whitespace-nowrap ${firstVisit ? 'text-primary-edge' : 'text-[#151514]'}`}>Home</span>
      </button>
      <button type="button" className="relative flex h-[58px] w-[50px] flex-col items-center gap-[12px] overflow-clip pt-[4px]">
        <span className="relative flex h-[26px] w-[28px] items-center justify-center overflow-clip">
          <img alt="" className="block size-[26px]" src={icons.chat} />
          <span className="absolute left-[10px] top-[9px] h-[1.4px] w-[8px] rounded-[1px] bg-nav-muted opacity-45" />
          <span className="absolute left-[10px] top-[12.5px] h-[1.4px] w-[6px] rounded-[1px] bg-nav-muted opacity-45" />
        </span>
        <span className={muted}>Plan</span>
      </button>
      <button type="button" onClick={onAskCova} className="relative flex h-[78px] flex-col items-center gap-[6px]">
        <span className="flex w-[98px] items-start justify-center overflow-clip">
          <span className="flex h-[56px] w-[89px] items-center justify-center bg-terracotta border-2 border-solid border-white rounded-tl-[30px] rounded-tr-[30px] rounded-br-[30px] active:opacity-85">
            <img alt="" className="block h-[21.999px] w-[22.008px]" src={icons.cova} />
          </span>
        </span>
        <span className="font-dm-bold text-[12px] leading-[1.4] text-center text-nav-label whitespace-nowrap">Ask Cova</span>
      </button>
      <button type="button" className="relative flex h-[58px] w-[50px] flex-col items-center gap-[12px] overflow-clip pt-[4px]">
        <span className="relative flex h-[26px] w-[28px] items-center justify-center overflow-clip">
          <img alt="" className="block size-[26px]" src={icons.bell} />
        </span>
        <span className={muted}>Savings</span>
      </button>
      <button type="button" className="relative flex h-[58px] w-[51px] flex-col items-center gap-[12px] overflow-clip pt-[4px]">
        <span className="relative flex h-[26px] w-[28px] items-center justify-center overflow-clip">
          <img alt="" className="block size-[26px]" src={icons.user} />
          <img alt="" className="absolute left-px top-0 block size-[26px]" src={assets.navShoulders} />
        </span>
        <span className={muted}>Profile</span>
      </button>
    </nav>
  );
}

/** Floating nav with the white fade that sits above it in the design. */
export function FloatingNav({ bottom, ...props }: { bottom: number } & Parameters<typeof NavBar>[0]) {
  return (
    <div className="fixed inset-x-0 z-40 flex justify-center pointer-events-none" style={{ bottom }}>
      <div className="relative pointer-events-auto">
        <div className="absolute left-0 top-[-44px] h-[117px] w-[363px] rounded-bl-[20px] rounded-br-[20px] bg-gradient-to-t from-white from-[33.824%] to-[rgba(255,255,255,0)] to-[82.895%] blur-[2px]" />
        <NavBar {...props} />
      </div>
    </div>
  );
}

/** "Ask cova anything" field + nav, as one white card. */
export function CovaDock({ bottom, onAsk, onHome }: { bottom: number; onAsk?: () => void; onHome?: () => void }) {
  return (
    <div className="fixed inset-x-0 z-40 flex justify-center pointer-events-none" style={{ bottom }}>
      <div className="pointer-events-auto flex w-[363px] flex-col items-center gap-[24px] py-[16px] bg-white rounded-[30px]">
        <button
          type="button"
          onClick={onAsk}
          className="flex h-[44px] w-[334px] items-center gap-[8px] overflow-clip px-[16px] rounded-[24px] border-[0.7px] border-solid border-[#d3d8de] bg-white text-left"
        >
          <span className="w-[277px] font-dm-medium text-body leading-[1.4] text-placeholder">Ask cova anything</span>
          <span className="relative h-[20px] w-[21px] shrink-0">
            <img alt="" className="absolute left-[4.3px] top-[2px] block size-[14px]" src={assets.aiMic} />
          </span>
        </button>
        <NavBar onHome={onHome} onAskCova={onAsk} />
      </div>
    </div>
  );
}
