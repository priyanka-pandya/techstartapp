import React, { useState } from 'react';
import { Check, Copy, Download, FileText } from 'lucide-react';
import { PRODUCT_SPEC_SECTIONS } from '../data/productSpec';
import { Language } from '../types';

interface ProductSpecViewProps {
  lang?: Language;
}

export const ProductSpecView: React.FC<ProductSpecViewProps> = ({ lang = 'en' }) => {
  const [selectedId, setSelectedId] = useState(1);
  const [copied, setCopied] = useState(false);

  const tr = (en: string, hi: string, gu: string) => (lang === 'gu' ? gu : lang === 'hi' ? hi : en);
  const activeSection = PRODUCT_SPEC_SECTIONS.find((s) => s.id === selectedId) || PRODUCT_SPEC_SECTIONS[0];

  const buildFullMarkdown = () => {
    return `# TechStart India — Complete Product Specification & Development Plan\n\n` +
      PRODUCT_SPEC_SECTIONS.map((s) => `## ${s.title}\n\n${s.summary}\n\n${s.content}`).join('\n\n---\n\n');
  };

  const handleCopyAll = async () => {
    try {
      await navigator.clipboard.writeText(buildFullMarkdown());
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback ignored if clipboard blocked
    }
  };

  const handleDownloadMd = () => {
    const blob = new Blob([buildFullMarkdown()], { type: 'text/markdown;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'techstart-india-product-spec.md';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="space-y-6">
      <div className="bg-white dark:bg-[#121614] border border-slate-200 dark:border-[#222925] border-l-[3px] border-l-emerald-600 dark:border-l-[#00F59B] rounded-xl p-5 sm:p-6 flex flex-wrap items-center justify-between gap-4">
        <div className="space-y-1">
          <div className="text-[11px] font-mono uppercase tracking-wider text-emerald-700 dark:text-[#00F59B]">
            {tr(
              'SPEC_ARCHIVE // MIT OPEN-SOURCE BLUEPRINT',
              'SPEC_ARCHIVE // MIT OPEN-SOURCE BLUEPRINT',
              'સંપૂર્ણ 14-ભાગનું વિવરણ · MIT ઓપન-સોર્સ બ્લુપ્રિન્ટ'
            )}
          </div>
          <h1 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white">
            {tr(
              'TechStart India — Product Specification & Development Plan',
              'TechStart India — Product Specification & Development Plan',
              'TechStart India — પ્રોડક્ટ સ્પેસિફિકેશન અને ડેવલપમેન્ટ પ્લાન'
            )}
          </h1>
        </div>
        <div className="flex flex-wrap items-center gap-2.5">
          <button
            type="button"
            onClick={handleCopyAll}
            className="min-h-[42px] px-4 py-2 rounded-lg border border-slate-200 dark:border-[#2A332E] bg-slate-50 dark:bg-[#171C19] hover:bg-slate-100 dark:hover:bg-[#1E2521] text-xs sm:text-sm font-mono font-medium text-slate-800 dark:text-[#E6ECE8] inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            {copied ? <Check className="w-4 h-4 text-emerald-600 dark:text-[#00F59B]" /> : <Copy className="w-4 h-4" />}
            {copied
              ? tr('Copied Markdown', 'Markdown Copy Ho Gaya', 'Markdown કોપી થયું')
              : tr('Copy Full Spec', 'Full Spec Copy Karein', 'સંપૂર્ણ સ્પેક કોપી કરો')}
          </button>
          <button
            type="button"
            onClick={handleDownloadMd}
            className="min-h-[42px] px-4 py-2 rounded-lg bg-emerald-600 hover:bg-emerald-700 dark:bg-[#00F59B] dark:hover:bg-[#00E08C] text-white dark:text-[#05130D] text-xs sm:text-sm font-mono font-bold inline-flex items-center gap-2 whitespace-nowrap cursor-pointer"
          >
            <Download className="w-4 h-4" />
            {tr('Download .md', '.md Download Karein', '.md ડાઉનલોડ કરો')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <aside className="lg:col-span-4 bg-white dark:bg-[#121614] border border-slate-200 dark:border-[#222925] rounded-xl p-4 space-y-1 max-h-[640px] overflow-y-auto">
          {PRODUCT_SPEC_SECTIONS.map((sec) => (
            <button
              key={sec.id}
              type="button"
              onClick={() => setSelectedId(sec.id)}
              className={`w-full min-h-[44px] px-3 py-2.5 rounded-lg border text-left text-xs sm:text-sm flex items-center gap-2 transition-colors cursor-pointer ${
                sec.id === activeSection.id
                  ? 'bg-emerald-50 dark:bg-[#151D19] border-emerald-500/40 dark:border-[#00E58F]/50 text-emerald-900 dark:text-white font-semibold'
                  : 'border-transparent hover:bg-slate-50 dark:hover:bg-[#171C19] text-slate-700 dark:text-[#98A39D]'
              }`}
            >
              <FileText className="w-4 h-4 shrink-0 text-emerald-700 dark:text-[#00F59B]" />
              <span className="truncate">{sec.title}</span>
            </button>
          ))}
        </aside>

        <article className="lg:col-span-8 bg-white dark:bg-[#121614] border border-slate-200 dark:border-[#222925] rounded-xl p-5 sm:p-7 space-y-4">
          <div className="border-b border-slate-100 dark:border-[#1E2420] pb-3">
            <h2 className="text-lg sm:text-xl font-bold text-slate-900 dark:text-white">
              {activeSection.title}
            </h2>
            <p className="text-sm text-slate-500 dark:text-[#8A968F] mt-1">{activeSection.summary}</p>
          </div>
          <pre className="whitespace-pre-wrap font-sans text-sm text-slate-700 dark:text-[#D5DDD8] leading-relaxed">
            {activeSection.content}
          </pre>
        </article>
      </div>
    </div>
  );
};
