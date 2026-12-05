import React, { useCallback, useEffect, useState } from 'react';
import { ArrowRight, ExternalLink, Globe, Lightbulb, RefreshCw, Sparkles } from 'lucide-react';
import { DAILY_TECH_FACTS, getDayOfYearIndex } from '../data/projectsNewsCareer';
import { Language, NewsItem, pickText } from '../types';

interface GeminiHeadline {
  title: string;
  category: string;
  summary: string;
  sourceName: string;
  url?: string;
}

interface GroundingSource {
  title: string;
  uri: string;
}

interface CachedNewsPayload {
  displayDate: string;
  headlines: GeminiHeadline[];
  groundingSources: GroundingSource[];
  savedAt: number;
}

type FeedSourceMode = 'gemini' | 'live-wire' | 'saved' | 'evergreen';

interface TechNewsFeedProps {
  lang: Language;
  onOpenFullPulse?: () => void;
}

const EVERGREEN_CAREER_INSIGHTS: Record<Language, GeminiHeadline[]> = {
  en: [
    {
      title: 'Why Python + Excel Remains the Fastest Entry Combo for Indian IT & Analyst Jobs',
      category: 'Career & Skills',
      summary:
        'Companies across Bengaluru, Pune, Noida, and Tier-2 hubs hire freshers who can clean CSV sheets in Excel and automate repetitive reports using Python loops and dictionaries.',
      sourceName: 'TechStart India Career Desk',
      url: 'https://docs.python.org/3/',
    },
    {
      title: 'How India’s Digital Public Infrastructure (UPI, Aadhaar, ONDC) Creates Tech Roles',
      category: 'Big Tech & Startups',
      summary:
        'India processes billions of monthly UPI transactions built on secure APIs, databases, and backend validation—creating steady demand for junior QA testers, support engineers, and backend developers.',
      sourceName: 'Digital India Engineering Brief',
      url: 'https://www.npci.org.in/',
    },
    {
      title: 'AI Coding Assistants Change Interviews: Debugging Matters More Than Memorizing Syntax',
      category: 'AI & Automation',
      summary:
        'While AI tools can draft starter code, employers test whether you can read tracebacks, spot off-by-one bugs, and verify edge cases on your own without guessing.',
      sourceName: 'AI & Dev Digest',
    },
    {
      title: 'Satellite Internet & 5G Expansion Opens Remote Tech Work Across Tier-2 and Tier-3 Towns',
      category: 'Telecom & Satellite',
      summary:
        'Affordable high-speed connectivity lets students in smaller cities push code to GitHub, join live technical interviews, and earn freelance gigs without relocating immediately.',
      sourceName: 'India Telecom Watch',
    },
    {
      title: 'Cyber Hygiene Basics Every New Developer Must Know Before Deploying an App',
      category: 'Cybersecurity',
      summary:
        'Never push API keys or passwords into public repositories, always validate user input, and double-check APK or payment links against official domains to prevent phishing attacks.',
      sourceName: 'Cyber Safety India',
      url: 'https://www.cert-in.org.in/',
    },
    {
      title: 'From First Mini-Project to GitHub Portfolio: What Recruiters Check in 60 Seconds',
      category: 'Projects & Portfolio',
      summary:
        'A clean README explaining what your Python CLI tool solves, sample input/output, and automated test cases impresses hiring managers far more than copied tutorial certificates.',
      sourceName: 'TechStart Placement Guide',
    },
  ],
  hi: [
    {
      title: 'Bharat mein IT aur Analyst Jobs ke liye Python + Excel Sabse Fast Entry Combo Kyun Hai',
      category: 'Career & Skills',
      summary:
        'Bengaluru, Pune, Noida aur Tier-2 shahron ki companies aise freshers ko hire karti hain jo Excel mein data clean kar sakein aur Python loops se daily reports automate kar sakein.',
      sourceName: 'TechStart India Career Desk',
      url: 'https://docs.python.org/3/',
    },
    {
      title: 'UPI, Aadhaar aur ONDC Jaise Digital Platforms Se Nayi Tech Jobs Kaise Ban Rahi Hain',
      category: 'Big Tech & Startups',
      summary:
        'Bharat mein har mahine billions UPI transactions APIs aur secure databases par chalte hain—jisse junior QA testers, support engineers aur backend developers ki demand lagatar badh rahi hai.',
      sourceName: 'Digital India Engineering Brief',
      url: 'https://www.npci.org.in/',
    },
    {
      title: 'AI Coding Tools ke Daur Mein Debugging Skill Ratta Maarne Se Zyada Zaroori Hai',
      category: 'AI & Automation',
      summary:
        'AI starter code likh sakta hai, lekin interviews mein companies ye dekhti hain ki kya aap khud error traceback padh kar bug fix kar sakte ho aur edge cases check kar sakte ho.',
      sourceName: 'AI & Dev Digest',
    },
    {
      title: '5G aur Satellite Internet Se Chhote Shahron ke Students ke Liye Remote IT Work Aasaan',
      category: 'Telecom & Satellite',
      summary:
        'Tez aur sasta internet aane se Tier-2/3 shahron ke students ghar baithe GitHub projects bana kar remote internships aur freelance kaam shuru kar sakte hain.',
      sourceName: 'India Telecom Watch',
    },
    {
      title: 'Har Naye Developer ke Liye Zaroori Cyber Security Rules: Keys aur UPI Safety',
      category: 'Cybersecurity',
      summary:
        'Kabhi bhi API key ya password public GitHub par upload na karo, user input ko validate karo, aur unknown WhatsApp APK files ya fake payment links se savdhan raho.',
      sourceName: 'Cyber Safety India',
      url: 'https://www.cert-in.org.in/',
    },
    {
      title: 'Apne Pehle Mini-Project Se Recruiter Ko 60 Seconds Mein Impress Kaise Karein',
      category: 'Projects & Portfolio',
      summary:
        'Copied certificates se zyada asar ek clean README, working Python CLI project aur test cases ka padhta hai jisse recruiter turant samajh jata hai ki aap code likh sakte ho.',
      sourceName: 'TechStart Placement Guide',
    },
  ],
  gu: [
    {
      title: 'ભારતમાં IT અને Analyst નોકરીઓ માટે Python + Excel કેમ સૌથી ઝડપી એન્ટ્રી કોમ્બો છે',
      category: 'Career & Skills',
      summary:
        'Bengaluru, Pune, Ahmedabad અને Tier-2 શહેરોની કંપનીઓ એવા ફ્રેશર્સને પસંદ કરે છે જેઓ Excel માં ડેટા સાફ કરી શકે અને Python લૂપ્સથી રોજિંદા રિપોર્ટ ઓટોમેટ કરી શકે.',
      sourceName: 'TechStart India Career Desk',
      url: 'https://docs.python.org/3/',
    },
    {
      title: 'ભારતનું ડિજિટલ ઇન્ફ્રાસ્ટ્રક્ચર (UPI, Aadhaar, ONDC) કેવી રીતે નવી ટેક નોકરીઓ બનાવે છે',
      category: 'Big Tech & Startups',
      summary:
        'ભારતમાં દર મહિને અબજો UPI ટ્રાન્ઝેક્શન સુરક્ષિત APIs અને ડેટાબેઝ પર ચાલે છે — જેનાથી જુનિયર QA ટેસ્ટર, સપોર્ટ એન્જિનિયર અને બેકએન્ડ ડેવલપર્સની સતત માંગ રહે છે.',
      sourceName: 'Digital India Engineering Brief',
      url: 'https://www.npci.org.in/',
    },
    {
      title: 'AI કોડિંગ ટૂલ્સના યુગમાં સિન્ટેક્સ ગોખવા કરતાં Debugging વધુ મહત્વનું છે',
      category: 'AI & Automation',
      summary:
        'AI શરૂઆતનો કોડ લખી શકે છે, પરંતુ ઇન્ટરવ્યુમાં કંપનીઓ તપાસે છે કે શું તમે જાતે error વાંચીને બગ સુધારી શકો છો અને edge cases ચકાસી શકો છો.',
      sourceName: 'AI & Dev Digest',
    },
    {
      title: 'સેટેલાઇટ ઇન્ટરનેટ અને 5G થી નાના શહેરોના વિદ્યાર્થીઓ માટે રિમોટ ટેક કામ સરળ બન્યું',
      category: 'Telecom & Satellite',
      summary:
        'સસ્તા અને ઝડપી ઇન્ટરનેટથી નાના શહેરોના વિદ્યાર્થીઓ ઘરે બેઠા GitHub પર પ્રોજેક્ટ મૂકી શકે છે અને તરત જ રિમોટ ઇન્ટર્નશિપ કે ફ્રીલાન્સ કામ કરી શકે છે.',
      sourceName: 'India Telecom Watch',
    },
    {
      title: 'એપ ડિપ્લોય કરતાં પહેલાં દરેક નવા ડેવલપર માટે જરૂરી સાયબર સુરક્ષા નિયમો',
      category: 'Cybersecurity',
      summary:
        'ક્યારેય API key કે પાસવર્ડ પબ્લિક GitHub માં ન મૂકો, યુઝર ઇનપુટની ચકાસણી કરો, અને ફિશિંગ ટાળવા અજાણી APK ફાઇલો કે પેમેન્ટ લિંક્સથી સાવધાન રહો.',
      sourceName: 'Cyber Safety India',
      url: 'https://www.cert-in.org.in/',
    },
    {
      title: 'પહેલા મિની-પ્રોજેક્ટથી GitHub પોર્ટફોલિયો સુધી: 60 સેકન્ડમાં Recruiter શું જુએ છે',
      category: 'Projects & Portfolio',
      summary:
        'કોપી કરેલા સર્ટિફિકેટ કરતાં તમારું સ્વચ્છ README, ચાલતું Python CLI ટૂલ અને ટેસ્ટ કેસ હાયરિંગ મેનેજર પર વધુ સારી છાપ પાડે છે.',
      sourceName: 'TechStart Placement Guide',
    },
  ],
};

function getCacheKey(lang: Language): string {
  return `techstart_news_cache_${lang}`;
}

function getTodayDateKey(): string {
  return new Intl.DateTimeFormat('en-CA', {
    timeZone: 'Asia/Kolkata',
    year: 'numeric',
    month: '2-digit',
    day: '2-digit',
  }).format(new Date());
}

function getTodayDisplayDate(): string {
  return new Intl.DateTimeFormat('en-IN', {
    timeZone: 'Asia/Kolkata',
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  }).format(new Date());
}

function readSavedCache(lang: Language): CachedNewsPayload | null {
  try {
    const raw = localStorage.getItem(getCacheKey(lang));
    if (!raw) return null;
    const parsed = JSON.parse(raw) as Partial<CachedNewsPayload>;
    if (!Array.isArray(parsed.headlines) || parsed.headlines.length === 0) return null;
    return {
      displayDate: typeof parsed.displayDate === 'string' && parsed.displayDate ? parsed.displayDate : getTodayDisplayDate(),
      headlines: parsed.headlines,
      groundingSources: Array.isArray(parsed.groundingSources) ? parsed.groundingSources : [],
      savedAt: typeof parsed.savedAt === 'number' ? parsed.savedAt : Date.now(),
    };
  } catch {
    return null;
  }
}

function writeSavedCache(lang: Language, payload: CachedNewsPayload): void {
  try {
    localStorage.setItem(getCacheKey(lang), JSON.stringify(payload));
  } catch {
    // Ignore storage quota or private-mode restrictions
  }
}

export const TechNewsFeed: React.FC<TechNewsFeedProps> = ({ lang, onOpenFullPulse }) => {
  const [headlines, setHeadlines] = useState<GeminiHeadline[]>([]);
  const [groundingSources, setGroundingSources] = useState<GroundingSource[]>([]);
  const [displayDate, setDisplayDate] = useState<string>(getTodayDisplayDate);
  const [sourceMode, setSourceMode] = useState<FeedSourceMode>('gemini');
  const [loading, setLoading] = useState<boolean>(true);
  const [factOffset, setFactOffset] = useState<number>(0);

  const dayIndex = getDayOfYearIndex();
  const activeFact = DAILY_TECH_FACTS[(dayIndex + factOffset) % DAILY_TECH_FACTS.length];

  const applyOfflineFallback = useCallback((currentLang: Language) => {
    const saved = readSavedCache(currentLang);
    if (saved) {
      setDisplayDate(saved.displayDate);
      setHeadlines(saved.headlines);
      setGroundingSources(saved.groundingSources);
      setSourceMode('saved');
      return;
    }

    setDisplayDate(getTodayDisplayDate());
    setHeadlines(EVERGREEN_CAREER_INSIGHTS[currentLang]);
    setGroundingSources([]);
    setSourceMode('evergreen');
  }, []);

  const fetchHeadlines = useCallback(
    async (manualRefresh = false) => {
      setLoading(true);
      try {
        const geminiRes = await fetch(`/api/gemini/tech-news?lang=${lang}`);
        if (geminiRes.ok) {
          const data = (await geminiRes.json()) as {
            displayDate?: string;
            headlines?: GeminiHeadline[];
            groundingSources?: GroundingSource[];
          };
          const validHeadlines = Array.isArray(data.headlines) ? data.headlines : [];
          if (validHeadlines.length > 0) {
            const nextDisplayDate = data.displayDate || getTodayDisplayDate();
            const nextSources = Array.isArray(data.groundingSources) ? data.groundingSources : [];
            setDisplayDate(nextDisplayDate);
            setHeadlines(validHeadlines);
            setGroundingSources(nextSources);
            setSourceMode('gemini');
            writeSavedCache(lang, {
              displayDate: nextDisplayDate,
              headlines: validHeadlines,
              groundingSources: nextSources,
              savedAt: Date.now(),
            });
            return;
          }
        }

        const todayKey = getTodayDateKey();
        const rssRes = await fetch(
          `/api/tech-news?date=${todayKey}${manualRefresh ? '&refresh=1' : ''}`
        );
        if (rssRes.ok) {
          const rssData = (await rssRes.json()) as {
            displayDate?: string;
            isLive?: boolean;
            items?: NewsItem[];
          };
          const items = Array.isArray(rssData.items) ? rssData.items : [];
          if (items.length > 0) {
            const mapped: GeminiHeadline[] = items.slice(0, 8).map((item) => ({
              title: pickText(item.title, lang),
              category: item.category,
              summary: pickText(item.summary, lang) || pickText(item.whyItMatters, lang),
              sourceName: item.sourceName,
              url: item.externalUrl,
            }));
            const nextDisplayDate = rssData.displayDate || getTodayDisplayDate();
            setDisplayDate(nextDisplayDate);
            setHeadlines(mapped);
            setGroundingSources([]);
            setSourceMode(rssData.isLive ? 'live-wire' : 'evergreen');
            writeSavedCache(lang, {
              displayDate: nextDisplayDate,
              headlines: mapped,
              groundingSources: [],
              savedAt: Date.now(),
            });
            return;
          }
        }

        applyOfflineFallback(lang);
      } catch {
        applyOfflineFallback(lang);
      } finally {
        setLoading(false);
      }
    },
    [applyOfflineFallback, lang]
  );

  useEffect(() => {
    fetchHeadlines(false);
  }, [fetchHeadlines]);

  const sourceSubtitle =
    sourceMode === 'gemini'
      ? lang === 'gu'
        ? 'Google Search પરથી આજની હેડલાઇન્સ અને સરળ AI સારાંશ'
        : lang === 'hi'
        ? 'Google Search se aaj ki headlines aur aasaan AI summary'
        : 'Google Search headlines with short AI-generated summaries for students'
      : sourceMode === 'live-wire'
      ? lang === 'gu'
        ? 'લાઇવ દૈનિક ફીડ · Google News Tech India, Dev.to અને Hacker News'
        : lang === 'hi'
        ? 'Live Daily Feed · Google News Tech India, Dev.to aur Hacker News se updated'
        : 'Live Daily Feed · Auto-updated from Google News Tech India, Dev.to & Hacker News'
      : sourceMode === 'saved'
      ? lang === 'gu'
        ? 'ઓફલાઇન મોડ · તમારી છેલ્લી સેવ કરેલી હેડલાઇન્સ'
        : lang === 'hi'
        ? 'Offline Mode · Aapki pichhli save ki gayi headlines'
        : 'Offline Mode · Showing your last saved headlines'
      : lang === 'gu'
      ? 'ક્યુરેટેડ ભારતીય ટેક, Python અને AI કરિયર માર્ગદર્શન (ઓફલાઇન પણ ઉપલબ્ધ)'
      : lang === 'hi'
      ? 'Curated Indian Tech, Python aur AI Career Insights — offline bhi hamesha available'
      : 'Curated Indian Tech, Python & AI Career Insights available anytime offline';

  return (
    <section className="bg-white dark:bg-[#121614] border border-slate-200 dark:border-[#222925] rounded-xl p-5 sm:p-6 space-y-4">
      {/* Header (Zero-Pill Unboxed Metadata) */}
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b border-slate-100 dark:border-[#1E2420]">
        <div className="space-y-1">
          <h2 className="text-base sm:text-lg font-semibold text-slate-900 dark:text-white flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-emerald-700 dark:text-[#00F59B] shrink-0" />
            <span>
              {lang === 'gu'
                ? `આજના ટોચના ટેક સમાચાર · ${displayDate}`
                : lang === 'hi'
                ? `Aaj ki Top Tech News · ${displayDate}`
                : `Today's Top Tech News · ${displayDate}`}
            </span>
          </h2>
          <p className="text-xs font-mono text-slate-500 dark:text-[#8A968F]">{sourceSubtitle}</p>
        </div>

        <div className="flex items-center gap-2">
          <button
            type="button"
            disabled={loading}
            onClick={() => fetchHeadlines(true)}
            className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-slate-100 dark:bg-[#171C19] hover:bg-slate-200 dark:hover:bg-[#1E2521] border border-slate-200 dark:border-[#2A332E] text-xs font-mono font-semibold text-slate-700 dark:text-[#D5DDD8] inline-flex items-center gap-1.5 cursor-pointer disabled:opacity-60 whitespace-nowrap shrink-0"
          >
            <RefreshCw className={`w-3.5 h-3.5 ${loading ? 'animate-spin' : ''}`} />
            {loading
              ? lang === 'gu'
                ? 'અપડેટ થઈ રહ્યું છે...'
                : lang === 'hi'
                ? 'Update ho raha hai...'
                : 'Updating...'
              : lang === 'gu'
              ? 'રિફ્રેશ'
              : 'Refresh'}
          </button>

          {onOpenFullPulse && (
            <button
              type="button"
              onClick={onOpenFullPulse}
              className="min-h-[38px] px-3.5 py-1.5 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#00F59B] dark:hover:bg-[#00E08C] text-white dark:text-[#05130D] text-xs font-mono font-bold inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
            >
              <span>
                {lang === 'gu' ? 'સંપૂર્ણ ટેક પલ્સ' : lang === 'hi' ? 'Poora Tech Pulse' : 'Full Tech Pulse'}
              </span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      {/* Today's Rotating Tech Fact Strip */}
      <div className="p-3.5 rounded-lg bg-amber-50/70 dark:bg-[#0D100F] border border-amber-200/80 dark:border-amber-500/30 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="space-y-0.5">
          <div className="text-[11px] font-mono uppercase tracking-wider font-semibold text-amber-800 dark:text-amber-400 flex items-center gap-1.5">
            <Lightbulb className="w-3.5 h-3.5 shrink-0" />
            <span className="tabular-nums">
              {lang === 'gu'
                ? `આજની ટેક હકીકત (#${((dayIndex + factOffset) % DAILY_TECH_FACTS.length) + 1}/${DAILY_TECH_FACTS.length})`
                : lang === 'hi'
                ? `Aaj ka Tech Fact (#${((dayIndex + factOffset) % DAILY_TECH_FACTS.length) + 1}/${DAILY_TECH_FACTS.length})`
                : `Today's Tech Fact (#${((dayIndex + factOffset) % DAILY_TECH_FACTS.length) + 1}/${DAILY_TECH_FACTS.length})`}
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-800 dark:text-[#D5DDD8] leading-relaxed">
            {pickText(activeFact, lang)}
          </p>
        </div>

        <button
          type="button"
          onClick={() => setFactOffset((n) => n + 1)}
          className="min-h-[34px] px-3 py-1 rounded-lg bg-white dark:bg-[#171C19] border border-amber-300 dark:border-[#2A332E] hover:bg-amber-100 dark:hover:bg-[#1E2521] text-xs font-mono font-semibold text-amber-900 dark:text-amber-300 inline-flex items-center gap-1 shrink-0 self-start sm:self-center cursor-pointer whitespace-nowrap"
        >
          <span>{lang === 'gu' ? 'આગળની હકીકત' : lang === 'hi' ? 'Agla Fact' : 'Next Fact'}</span>
          <ArrowRight className="w-3 h-3" />
        </button>
      </div>

      {/* Loading Skeleton */}
      {loading && headlines.length === 0 && (
        <div className="space-y-3" aria-busy="true">
          {[1, 2, 3].map((n) => (
            <div
              key={n}
              className="p-4 rounded-lg bg-slate-50 dark:bg-[#0D100F] border border-slate-200/70 dark:border-[#222925] space-y-2 animate-pulse"
            >
              <div className="h-3 w-36 bg-slate-200 dark:bg-[#1E2521] rounded" />
              <div className="h-4 w-3/4 bg-slate-200 dark:bg-[#1E2521] rounded" />
              <div className="h-3 w-full bg-slate-200 dark:bg-[#1E2521] rounded" />
            </div>
          ))}
        </div>
      )}

      {/* Clean Scrollable Card List */}
      {headlines.length > 0 && (
        <div className="max-h-[420px] overflow-y-auto pr-1 space-y-3">
          {headlines.map((item, idx) => (
            <article
              key={`${item.title}-${idx}`}
              className="p-4 rounded-lg bg-slate-50 dark:bg-[#0D100F] border border-slate-200/80 dark:border-[#222925] space-y-2 transition-colors hover:border-emerald-500/60 dark:hover:border-[#00E58F]/60"
            >
              <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono text-slate-500 dark:text-[#8A968F]">
                <span>
                  {item.category} · {item.sourceName} · {displayDate}
                </span>
                {item.url && (
                  <a
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-700 dark:text-[#00F59B] font-semibold inline-flex items-center gap-1 hover:underline shrink-0"
                  >
                    <span>{lang === 'gu' ? 'સોર્સ' : 'Source'}</span>
                    <ExternalLink className="w-3 h-3" />
                  </a>
                )}
              </div>

              <h3 className="text-sm sm:text-base font-bold text-slate-900 dark:text-white leading-snug">
                {item.title}
              </h3>

              <p className="text-xs sm:text-sm text-slate-700 dark:text-[#B5C0B9] leading-relaxed">
                <strong className="text-emerald-700 dark:text-[#00F59B]">
                  {sourceMode === 'evergreen'
                    ? lang === 'gu'
                      ? 'કરિયર સમજ: '
                      : 'Career Insight: '
                    : sourceMode === 'gemini'
                    ? lang === 'gu'
                      ? 'AI સારાંશ: '
                      : 'AI Summary: '
                    : lang === 'gu'
                    ? 'સારાંશ: '
                    : 'Summary: '}
                </strong>
                {item.summary}
              </p>
            </article>
          ))}
        </div>
      )}

      {/* Grounded Google Search Source Links */}
      {groundingSources.length > 0 && (
        <div className="pt-3 border-t border-slate-100 dark:border-[#1E2420] flex flex-wrap items-center gap-x-4 gap-y-1.5 text-xs text-slate-500 dark:text-[#8A968F]">
          <span className="inline-flex items-center gap-1 font-mono font-medium text-slate-600 dark:text-[#D5DDD8]">
            <Globe className="w-3.5 h-3.5 text-emerald-700 dark:text-[#00F59B]" />
            {lang === 'gu' ? 'Google Search સ્ત્રોતો:' : 'Google Search Sources:'}
          </span>
          {groundingSources.slice(0, 4).map((src, i) => (
            <a
              key={`${src.uri}-${i}`}
              href={src.uri}
              target="_blank"
              rel="noopener noreferrer"
              className="text-emerald-700 dark:text-[#00F59B] hover:underline truncate max-w-[200px]"
              title={src.title}
            >
              {src.title}
            </a>
          ))}
        </div>
      )}
    </section>
  );
};
