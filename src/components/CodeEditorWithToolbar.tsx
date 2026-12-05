import React, { useRef, useState } from 'react';
import { ChevronLeft, ChevronRight, Cpu, Play, RotateCcw } from 'lucide-react';
import { Language } from '../types';
import { TraceStep } from '../utils/pythonRunner';

interface CodeEditorWithToolbarProps {
  value: string;
  onChange: (nextValue: string) => void;
  rows?: number;
  ariaLabel: string;
  placeholder?: string;
  lang?: Language;
  filename?: string;
  onReset?: () => void;
  resetLabel?: string;
}

const QUICK_SYMBOLS: { label: string; insert: string; title: string }[] = [
  { label: 'Tab (4sp)', insert: '    ', title: 'Insert 4 spaces' },
  { label: ':', insert: ':', title: 'Colon' },
  { label: '(', insert: '(', title: 'Left parenthesis' },
  { label: ')', insert: ')', title: 'Right parenthesis' },
  { label: '[', insert: '[', title: 'Left bracket' },
  { label: ']', insert: ']', title: 'Right bracket' },
  { label: '{', insert: '{', title: 'Left brace' },
  { label: '}', insert: '}', title: 'Right brace' },
  { label: '"', insert: '"', title: 'Double quote' },
  { label: "'", insert: "'", title: 'Single quote' },
  { label: '=', insert: '=', title: 'Equals' },
  { label: '#', insert: '#', title: 'Comment hash' },
];

export const CodeEditorWithToolbar: React.FC<CodeEditorWithToolbarProps> = ({
  value,
  onChange,
  rows = 8,
  ariaLabel,
  placeholder,
  lang = 'en',
  filename = 'main.py',
  onReset,
  resetLabel = 'Reset',
}) => {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  const insertAtCursor = (snippet: string) => {
    const el = textareaRef.current;
    if (!el) {
      onChange(value + snippet);
      return;
    }
    const start = el.selectionStart ?? value.length;
    const end = el.selectionEnd ?? value.length;
    const next = value.slice(0, start) + snippet + value.slice(end);
    onChange(next);
    requestAnimationFrame(() => {
      el.focus();
      const cursor = start + snippet.length;
      el.selectionStart = cursor;
      el.selectionEnd = cursor;
    });
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Tab') {
      e.preventDefault();
      insertAtCursor('    ');
    }
  };

  const toolbarHint =
    lang === 'gu'
      ? 'નીચેના symbols ટૅપ કરો અથવા Tab દબાવો'
      : lang === 'hi'
      ? 'Neeche diye symbols tap karo ya Tab dabao'
      : 'Tap symbols below or use Tab';

  return (
    <div className="rounded-xl border border-[#222925] bg-[#090C0B] overflow-hidden shadow-sm">
      {/* Editor Header */}
      <div className="px-3.5 py-2 bg-[#121614] border-b border-[#222925] flex items-center justify-between gap-2 text-xs text-[#8A968F]">
        <span className="font-mono truncate">
          {filename} · {toolbarHint}
        </span>
        {onReset && (
          <button
            type="button"
            onClick={onReset}
            className="min-h-[32px] px-2.5 py-1 rounded-lg bg-[#171C19] hover:bg-[#1E2521] border border-[#2A332E] text-[#D5DDD8] inline-flex items-center gap-1 whitespace-nowrap shrink-0 cursor-pointer"
          >
            <RotateCcw className="w-3 h-3" />
            {resetLabel}
          </button>
        )}
      </div>

      {/* Mobile-First Quick Symbol Toolbar */}
      <div
        role="toolbar"
        aria-label="Quick Python symbol buttons"
        className="px-2.5 py-2 bg-[#0D100F] border-b border-[#222925] flex items-center gap-1.5 overflow-x-auto"
      >
        {QUICK_SYMBOLS.map((sym) => (
          <button
            key={sym.label}
            type="button"
            title={sym.title}
            onClick={() => insertAtCursor(sym.insert)}
            className="min-h-[38px] min-w-[38px] px-2.5 py-1 rounded-lg bg-[#151A17] hover:bg-[#00F59B] hover:text-[#05130D] active:bg-[#00E08C] text-[#E6ECE8] font-mono text-xs font-semibold border border-[#2A332E] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {sym.label}
          </button>
        ))}
      </div>

      {/* Code Textarea */}
      <textarea
        ref={textareaRef}
        aria-label={ariaLabel}
        rows={rows}
        spellCheck={false}
        autoCapitalize="none"
        autoCorrect="off"
        placeholder={placeholder}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onKeyDown={handleKeyDown}
        className="code-editor w-full p-4 bg-[#090C0B] text-[#E6ECE8] text-sm leading-relaxed focus:outline-none focus:ring-2 focus:ring-[#00F59B] resize-y"
      />
    </div>
  );
};

interface StepVisualizerPanelProps {
  code: string;
  trace: TraceStep[];
  lang: Language;
  onClose?: () => void;
}

export const StepVisualizerPanel: React.FC<StepVisualizerPanelProps> = ({
  code,
  trace,
  lang,
  onClose,
}) => {
  const [stepIndex, setStepIndex] = useState(0);

  if (trace.length === 0) {
    return (
      <div className="p-4 rounded-xl bg-[#121614] border border-[#222925] text-xs text-[#98A39D]">
        {lang === 'gu'
          ? 'કોઈ સ્ટેપ રેકોર્ડ થયું નથી. મેમરી જોવા માટે ઓછામાં ઓછી એક Python લાઇન ઉમેરો.'
          : lang === 'hi'
          ? 'Koi step record nahi hua. Memory dekhne ke liye kam se kam ek Python line likho.'
          : 'No executable steps recorded. Add at least one statement to visualize memory.'}
      </div>
    );
  }

  const safeIdx = Math.min(stepIndex, trace.length - 1);
  const currentStep = trace[safeIdx];
  const codeLines = code.split('\n');
  const varEntries = Object.entries(currentStep.variables);

  return (
    <div className="rounded-xl border border-[#00F59B]/40 bg-[#090C0B] text-[#E6ECE8] overflow-hidden">
      <div className="px-4 py-2.5 bg-[#121614] border-b border-[#222925] flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2 text-xs font-mono font-semibold text-[#00F59B]">
          <Cpu className="w-4 h-4" />
          <span>
            {lang === 'gu' ? 'Step-by-Step મેમરી વિઝ્યુલાઇઝર' : 'Step-by-Step Memory Visualizer'}
          </span>
          <span className="font-mono text-[#8A968F] tabular-nums">
            ({safeIdx + 1}/{trace.length})
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            type="button"
            disabled={safeIdx === 0}
            onClick={() => setStepIndex((i) => Math.max(0, i - 1))}
            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#171C19] hover:bg-[#1E2521] border border-[#2A332E] disabled:opacity-40 text-xs font-mono font-medium inline-flex items-center gap-1 cursor-pointer"
          >
            <ChevronLeft className="w-3.5 h-3.5" />
            {lang === 'gu' ? 'પાછળ' : lang === 'hi' ? 'Pichhla' : 'Prev'}
          </button>
          <button
            type="button"
            disabled={safeIdx >= trace.length - 1}
            onClick={() => setStepIndex((i) => Math.min(trace.length - 1, i + 1))}
            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#00F59B] hover:bg-[#00E08C] text-[#05130D] disabled:opacity-40 text-xs font-mono font-bold inline-flex items-center gap-1 cursor-pointer"
          >
            {lang === 'gu' ? 'આગળ' : lang === 'hi' ? 'Agla' : 'Next'}
            <ChevronRight className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={() => setStepIndex(0)}
            className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#171C19] hover:bg-[#1E2521] border border-[#2A332E] text-xs font-mono text-[#D5DDD8] inline-flex items-center gap-1 cursor-pointer"
          >
            <Play className="w-3 h-3" />
            {lang === 'gu' ? 'ફરીથી' : lang === 'hi' ? 'Start' : 'Restart'}
          </button>
          {onClose && (
            <button
              type="button"
              onClick={onClose}
              className="min-h-[36px] px-2.5 py-1 rounded-lg bg-[#171C19] hover:bg-[#1E2521] border border-[#2A332E] text-xs font-mono text-[#D5DDD8] cursor-pointer"
            >
              {lang === 'gu' ? 'બંધ' : lang === 'hi' ? 'Band' : 'Hide'}
            </button>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 divide-y md:divide-y-0 md:divide-x divide-[#222925]">
        {/* Highlighted Source Lines */}
        <div className="md:col-span-7 p-3 font-mono text-xs overflow-x-auto space-y-0.5">
          {codeLines.map((ln, idx) => {
            const lineNum = idx + 1;
            const isActive = lineNum === currentStep.line;
            return (
              <div
                key={lineNum}
                className={`px-2 py-1 rounded flex items-start gap-3 ${
                  isActive ? 'bg-[#00F59B]/15 text-[#00F59B] font-semibold' : 'text-[#8A968F]'
                }`}
              >
                <span className="w-5 text-right select-none text-[#6F7A74] tabular-nums shrink-0">
                  {isActive ? '▶' : lineNum}
                </span>
                <span className="whitespace-pre">{ln || ' '}</span>
              </div>
            );
          })}
        </div>

        {/* Variable Memory Boxes + Console */}
        <div className="md:col-span-5 p-3.5 space-y-3 bg-[#0D100F]">
          <div>
            <div className="text-[11px] font-mono font-semibold text-amber-400 mb-2">
              {lang === 'gu'
                ? 'મેમરી (Variables ની લાઇવ સ્થિતિ)'
                : lang === 'hi'
                ? 'Memory (Variables ka Live State)'
                : 'Memory (Variables Snapshot)'}
            </div>
            {varEntries.length === 0 ? (
              <div className="text-xs text-[#6F7A74] font-mono">
                {lang === 'gu'
                  ? '(હજી કોઈ variable સ્ટોર થયો નથી)'
                  : lang === 'hi'
                  ? '(Abhi koi variable store nahi hua)'
                  : '(No variables stored yet)'}
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-2">
                {varEntries.map(([name, val]) => (
                  <div
                    key={name}
                    className="p-2 rounded-lg bg-[#121614] border border-[#222925] font-mono text-xs"
                  >
                    <div className="text-[10px] text-[#8A968F] truncate">{name}</div>
                    <div className="text-[#00F59B] font-semibold truncate" title={val}>
                      {val}
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          <div className="pt-2 border-t border-[#222925]">
            <div className="text-[11px] font-mono font-semibold text-[#8A968F] mb-1">
              {lang === 'gu' ? 'અત્યાર સુધીનું Output' : lang === 'hi' ? 'Ab tak ka Output' : 'Output So Far'}
            </div>
            <pre className="p-2 rounded-lg bg-[#090C0B] border border-[#222925] text-xs font-mono text-[#00F59B] whitespace-pre-wrap min-h-[40px]">
              {currentStep.outputSoFar ||
                (lang === 'gu'
                  ? '(હજી કંઈ print થયું નથી)'
                  : lang === 'hi'
                  ? '(abhi print nahi hua)'
                  : '(nothing printed yet)')}
            </pre>
          </div>
        </div>
      </div>
    </div>
  );
};
