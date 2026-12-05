import React, { useState } from 'react';
import { ArrowLeft, ArrowRight, X } from 'lucide-react';
import { Language, MainTab } from '../types';

interface Step {
  tab?: MainTab;
  emoji: string;
  title: Record<Language, string>;
  body: Record<Language, string>;
}

const STEPS: Step[] = [
  {
    emoji: '👋',
    title: {
      en: 'Welcome to TechStart India',
      hi: 'TechStart India mein swagat hai',
      gu: 'TechStart India માં સ્વાગત છે',
    },
    body: {
      en: 'Learn computers, Excel and Python right in your browser. No setup, no login. This 1-minute tour shows you what works where.',
      hi: 'Computer, Excel aur Python seedhe browser mein seekhein. Na setup, na login. Ye 1 minute ka tour batayega ki kya kahan hai.',
      gu: 'કમ્પ્યુટર, એક્સેલ અને Python સીધું બ્રાઉઝરમાં શીખો. કોઈ સેટઅપ નહીં, કોઈ લોગિન નહીં. આ 1 મિનિટનો ટૂર બતાવશે કે શું ક્યાં છે.',
    },
  },
  {
    tab: 'home',
    emoji: '🏠',
    title: { en: 'Home: your daily starting point', hi: 'Home: roz ki shuruaat yahin se', gu: 'હોમ: રોજની શરૂઆત અહીંથી' },
    body: {
      en: 'See your XP, streak and progress. The Quick Actions buttons take you straight to your next lesson or today\'s challenge.',
      hi: 'Yahan aapka XP, streak aur progress dikhta hai. Quick Actions se seedha agle lesson ya aaj ke challenge par jaayein.',
      gu: 'અહીં તમારું XP, સ્ટ્રીક અને પ્રગતિ દેખાય છે. ક્વિક એક્શન્સથી સીધા આગળના પાઠ અથવા આજની ચેલેન્જ પર જાઓ.',
    },
  },
  {
    tab: 'learn',
    emoji: '📚',
    title: { en: 'Learn: start here if you are new', hi: 'Learn: naye ho to yahan se shuru karein', gu: 'શીખો: નવા હો તો અહીંથી શરૂ કરો' },
    body: {
      en: 'Go in order: Computer Basics, then Windows & Excel, then Python. Open a lesson, read it, take the quiz, and tap Mark Complete to earn XP.',
      hi: 'Order mein chalein: pehle Computer Basics, phir Windows & Excel, phir Python. Lesson kholen, padhein, quiz dein aur Mark Complete dabakar XP kamayein.',
      gu: 'ક્રમમાં ચાલો: પહેલા કમ્પ્યુટર બેઝિક્સ, પછી Windows અને Excel, પછી Python. પાઠ ખોલો, વાંચો, ક્વિઝ આપો અને Mark Complete દબાવીને XP મેળવો.',
    },
  },
  {
    tab: 'practice',
    emoji: '💻',
    title: { en: 'Practice: write real code', hi: 'Practice: asli code likhein', gu: 'પ્રેક્ટિસ: સાચો કોડ લખો' },
    body: {
      en: 'Solve coding challenges and hunt bugs. Use Run Code to test, Hint if you are stuck. Solved challenges give XP.',
      hi: 'Coding challenges solve karein aur bugs dhundhein. Test ke liye Run Code, atak jaayein to Hint. Solve karne par XP milta hai.',
      gu: 'કોડિંગ ચેલેન્જ ઉકેલો અને બગ શોધો. ટેસ્ટ માટે Run Code, અટકી જાઓ તો Hint. ઉકેલવા પર XP મળે છે.',
    },
  },
  {
    tab: 'build',
    emoji: '🚀',
    title: { en: 'Build & Grow: projects and career', hi: 'Build & Grow: projects aur career', gu: 'બિલ્ડ અને ગ્રો: પ્રોજેક્ટ્સ અને કારકિર્દી' },
    body: {
      en: 'Build small projects, read daily tech news, check career roadmaps, cheat sheets and interview questions.',
      hi: 'Chhote projects banayein, daily tech news padhein, career roadmap, cheat sheets aur interview questions dekhein.',
      gu: 'નાના પ્રોજેક્ટ્સ બનાવો, રોજના ટેક ન્યૂઝ વાંચો, કારકિર્દી રોડમેપ, ચીટ શીટ્સ અને ઇન્ટરવ્યૂ પ્રશ્નો જુઓ.',
    },
  },
  {
    tab: 'home',
    emoji: '🔥',
    title: { en: 'Streak: learn a little every day', hi: 'Streak: roz thoda seekhein', gu: 'સ્ટ્રીક: રોજ થોડું શીખો' },
    body: {
      en: 'Finish a lesson, solve a challenge or fix a bug each day to grow your streak. Miss a whole day and it restarts from 1.',
      hi: 'Roz ek lesson poora karein, challenge solve karein ya bug fix karein to streak badhti hai. Poora din miss kiya to streak 1 se dobara shuru hogi.',
      gu: 'રોજ એક પાઠ પૂરો કરો, ચેલેન્જ ઉકેલો અથવા બગ ઠીક કરો તો સ્ટ્રીક વધે છે. આખો દિવસ ચૂકી જાઓ તો સ્ટ્રીક 1 થી ફરી શરૂ થશે.',
    },
  },
  {
    emoji: '🌐',
    title: { en: 'Language, theme and backup', hi: 'Language, theme aur backup', gu: 'ભાષા, થીમ અને બેકઅપ' },
    body: {
      en: 'Use EN / HI / GU at the top to switch language any time. The key icon backs up your progress so you can move to a new phone or laptop. The ? button reopens this guide.',
      hi: 'Upar EN / HI / GU se kabhi bhi language badlein. Key icon se progress ka backup lein taaki naye phone ya laptop par le ja sakein. ? button ye guide dobara kholta hai.',
      gu: 'ઉપર EN / HI / GU થી ગમે ત્યારે ભાષા બદલો. કી આઇકોનથી પ્રગતિનું બેકઅપ લો જેથી નવા ફોન કે લેપટોપ પર લઈ જઈ શકો. ? બટન આ ગાઇડ ફરી ખોલે છે.',
    },
  },
];

const LABELS = {
  next: { en: 'Next', hi: 'Aage', gu: 'આગળ' },
  back: { en: 'Back', hi: 'Peeche', gu: 'પાછળ' },
  skip: { en: 'Skip', hi: 'Skip karein', gu: 'છોડો' },
  done: { en: 'Start Learning', hi: 'Seekhna Shuru Karein', gu: 'શીખવાનું શરૂ કરો' },
  step: { en: 'Step', hi: 'Step', gu: 'સ્ટેપ' },
} as const;

interface Props {
  lang: Language;
  onNavigate: (tab: MainTab) => void;
  onClose: () => void;
}

export function OnboardingGuide({ lang, onNavigate, onClose }: Props) {
  const [index, setIndex] = useState(0);
  const step = STEPS[index];
  const isLast = index === STEPS.length - 1;

  const go = (next: number) => {
    setIndex(next);
    const tab = STEPS[next].tab;
    if (tab) onNavigate(tab);
  };

  return (
    <div
      className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/60 p-3 sm:p-6"
      role="dialog"
      aria-modal="true"
    >
      <div className="relative w-full max-w-md rounded-2xl bg-white dark:bg-[#121614] border border-slate-200 dark:border-[#222925] shadow-2xl p-5 sm:p-6">
        <button
          type="button"
          onClick={onClose}
          aria-label="Close guide"
          className="absolute top-3 right-3 p-1.5 rounded-md text-slate-500 hover:text-slate-900 dark:hover:text-white cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="text-4xl mb-3" aria-hidden>{step.emoji}</div>
        <div className="font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-[#8A968F] mb-1">
          {LABELS.step[lang]} {index + 1}/{STEPS.length}
        </div>
        <h2 className="text-lg font-bold text-slate-900 dark:text-white mb-2">{step.title[lang]}</h2>
        <p className="text-sm text-slate-700 dark:text-[#B5C0BA] leading-relaxed">{step.body[lang]}</p>

        <div className="flex items-center justify-center gap-1.5 mt-5" aria-hidden>
          {STEPS.map((_, i) => (
            <span
              key={i}
              className={`h-1.5 rounded-full transition-all ${
                i === index ? 'w-5 bg-emerald-600 dark:bg-[#00E58F]' : 'w-1.5 bg-slate-300 dark:bg-[#39453E]'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center justify-between mt-5 gap-2">
          {isLast ? (
            <span />
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="text-xs font-medium text-slate-500 hover:text-slate-900 dark:hover:text-white px-2 py-2 cursor-pointer"
            >
              {LABELS.skip[lang]}
            </button>
          )}
          <div className="flex items-center gap-2">
            {index > 0 && (
              <button
                type="button"
                onClick={() => go(index - 1)}
                className="inline-flex items-center gap-1 min-h-[40px] px-3 rounded-lg border border-slate-200 dark:border-[#262E29] text-sm text-slate-700 dark:text-[#B5C0BA] cursor-pointer"
              >
                <ArrowLeft className="w-4 h-4" /> {LABELS.back[lang]}
              </button>
            )}
            <button
              type="button"
              onClick={() => (isLast ? onClose() : go(index + 1))}
              className="inline-flex items-center gap-1 min-h-[40px] px-4 rounded-lg bg-emerald-600 dark:bg-[#00E58F] text-white dark:text-[#07110C] text-sm font-semibold cursor-pointer"
            >
              {isLast ? LABELS.done[lang] : LABELS.next[lang]} {!isLast && <ArrowRight className="w-4 h-4" />}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
