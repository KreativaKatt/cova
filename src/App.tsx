import { useCallback, useEffect, useMemo, useState, type ReactElement } from 'react';
import { PreferencesSheet, PrefsContext, type TextSize } from './components/ui';
import { AskCova, Answer, Home, Listening } from './screens/Home';
import { GetStarted, Intro, Login, SignUp, Splash } from './screens/Onboarding';
import { AllSet, Checklist, Passport, SendFamily, WhatsNext } from './screens/Passport';
import {
  emptyAnswers,
  HouseholdStep,
  IncomeStep,
  Loading,
  MedicalStep,
  SupportStep,
  ZipStep,
  type ScreenerAnswers,
} from './screens/Screener';

type ScreenId =
  | 'splash'
  | 'intro'
  | 'getStarted'
  | 'signUp'
  | 'login'
  | 'home'
  | 'support'
  | 'zip'
  | 'medical'
  | 'income'
  | 'household'
  | 'loading'
  | 'passport'
  | 'checklist'
  | 'whatsNext'
  | 'sendFamily'
  | 'allSet'
  | 'askCova'
  | 'listening'
  | 'answer';

/** Screens that should never be returned to with Back. */
const transient: ScreenId[] = ['splash', 'loading', 'listening'];

export default function App() {
  const [stack, setStack] = useState<ScreenId[]>(['splash']);
  const [answers, setAnswersState] = useState<ScreenerAnswers>(emptyAnswers);
  const [readyDocs, setReadyDocs] = useState<string[]>(['id']);
  const [passportDone, setPassportDone] = useState(false);
  const [prefsOpen, setPrefsOpen] = useState(false);
  const [textSize, setTextSize] = useState<TextSize>('regular');

  useEffect(() => {
    document.documentElement.dataset.textSize = textSize;
  }, [textSize]);

  const prefs = useMemo(() => ({ openPrefs: () => setPrefsOpen(true) }), []);
  const closePrefs = useCallback(() => setPrefsOpen(false), []);

  const screen = stack[stack.length - 1];

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [screen]);

  const go = useCallback((next: ScreenId) => {
    setStack((s) => {
      const base = transient.includes(s[s.length - 1]) ? s.slice(0, -1) : s;
      return [...base, next];
    });
  }, []);

  /** Replace history (for tab-style destinations). */
  const reset = useCallback((...next: ScreenId[]) => setStack(next), []);

  const back = useCallback(() => {
    setStack((s) => (s.length > 1 ? s.slice(0, -1) : s));
  }, []);

  const setAnswers = useCallback((fn: (a: ScreenerAnswers) => ScreenerAnswers) => setAnswersState(fn), []);

  const goHome = useCallback(() => reset('home'), [reset]);
  const goAskCova = useCallback(() => go('askCova'), [go]);
  const toIntro = useCallback(() => reset('intro'), [reset]);
  const toPassport = useCallback(() => go('passport'), [go]);
  const toAnswer = useCallback(() => go('answer'), [go]);

  const step = { answers, setAnswers, onBack: back, onAskCova: goAskCova };

  const view = renderScreen();

  return (
    <PrefsContext.Provider value={prefs}>
      {view}
      {prefsOpen && (
        <PreferencesSheet
          textSize={textSize}
          onTextSize={setTextSize}
          onSignOut={() => {
            setPassportDone(false);
            reset('getStarted');
          }}
          onClose={closePrefs}
        />
      )}
    </PrefsContext.Provider>
  );

  function renderScreen(): ReactElement {
  switch (screen) {
    case 'splash':
      return <Splash onDone={toIntro} />;
    case 'intro':
      return <Intro onGetStarted={() => go('getStarted')} />;
    case 'getStarted':
      return <GetStarted onSignUp={() => go('signUp')} onGuest={goHome} />;
    case 'signUp':
      return <SignUp onBack={back} onLogin={() => go('login')} onCreate={goHome} />;
    case 'login':
      return <Login onBack={back} onCreateAccount={() => go('signUp')} onLogin={goHome} />;
    case 'home':
      return (
        <Home
          firstVisit={!passportDone}
          onSeeBenefits={() => go(passportDone ? 'passport' : 'support')}
          onSnap={() => go(passportDone ? 'checklist' : 'support')}
          onAskCova={goAskCova}
          onHome={goHome}
        />
      );
    case 'support':
      return <SupportStep {...step} onNext={() => go('zip')} />;
    case 'zip':
      return <ZipStep {...step} onNext={() => go('medical')} />;
    case 'medical':
      return <MedicalStep {...step} onNext={() => go('income')} />;
    case 'income':
      return <IncomeStep {...step} onNext={() => go('household')} />;
    case 'household':
      return <HouseholdStep {...step} onNext={() => go('loading')} />;
    case 'loading':
      return <Loading onDone={toPassport} />;
    case 'passport':
      return <Passport onBack={back} onChangeAnswers={() => go('support')} onSeeNeeds={() => go('checklist')} />;
    case 'checklist':
      return (
        <Checklist
          ready={readyDocs}
          onToggle={(id) => setReadyDocs((r) => (r.includes(id) ? r.filter((x) => x !== id) : [...r, id]))}
          onBack={back}
          onAskCova={goAskCova}
          onWhatsNext={() => go('whatsNext')}
        />
      );
    case 'whatsNext':
      return <WhatsNext onBack={back} onAskCova={goAskCova} onSendFamily={() => go('sendFamily')} />;
    case 'sendFamily':
      return <SendFamily onBack={back} onAskCova={goAskCova} onContinue={() => go('allSet')} />;
    case 'allSet':
      return (
        <AllSet
          onBack={back}
          onAskCova={goAskCova}
          onContinue={() => {
            setPassportDone(true);
            reset('home');
          }}
        />
      );
    case 'askCova':
      return <AskCova onListen={() => go('listening')} onHome={goHome} />;
    case 'listening':
      return <Listening onCancel={back} onHeard={toAnswer} onHome={goHome} />;
    case 'answer':
      return <Answer onBack={back} onAddToCheck={() => go('checklist')} onTextFamily={() => go('sendFamily')} onAsk={() => go('listening')} onHome={goHome} />;
  }
  }
}
