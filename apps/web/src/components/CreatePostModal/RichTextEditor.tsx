import { useRef, useState, type ReactNode } from 'react';
import {
  Bold,
  Highlighter,
  Italic,
  Link2,
  List,
  ListOrdered,
  Mic,
  Redo2,
  Sparkles,
  Undo2,
} from 'lucide-react';

interface RichTextEditorProps {
  value: string;
  onChange: (next: string) => void;
  placeholder: string;
  templateText?: string;
  lang: 'ta' | 'en';
  maxLength?: number;
  error?: string;
}

/**
 * Safe inline/block markdown renderer — produces React elements directly,
 * NEVER uses dangerouslySetInnerHTML, preventing XSS or unsafe script injection.
 */
export function renderSafeFormattedText(text: string): ReactNode {
  const lines = text.split('\n');
  const renderInline = (line: string, lineIdx: number): ReactNode[] => {
    const tokens = line.split(/(\*\*[^*]+\*\*|\*[^*]+\*|==[^=]+==|\[[^\]]+\]\(https?:\/\/[^)]+\))/g);
    return tokens.map((tok, idx) => {
      const key = `${lineIdx}-${idx}`;
      if (tok.startsWith('**') && tok.endsWith('**')) {
        return <strong key={key} className="font-bold text-slate-900">{tok.slice(2, -2)}</strong>;
      }
      if (tok.startsWith('*') && tok.endsWith('*')) {
        return <em key={key} className="italic">{tok.slice(1, -1)}</em>;
      }
      if (tok.startsWith('==') && tok.endsWith('==')) {
        return <mark key={key} className="rounded bg-amber-100 px-1 text-amber-950 font-semibold">{tok.slice(2, -2)}</mark>;
      }
      const linkMatch = tok.match(/^\[([^\]]+)\]\((https?:\/\/[^)]+)\)$/);
      if (linkMatch) {
        return (
          <a
            key={key}
            href={linkMatch[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-rose-900 underline hover:text-rose-700"
          >
            {linkMatch[1]}
          </a>
        );
      }
      return <span key={key}>{tok}</span>;
    });
  };

  return (
    <div className="space-y-1 text-xs text-slate-700 leading-relaxed">
      {lines.map((line, i) => {
        const trimmed = line.trim();
        if (!trimmed) return <div key={i} className="h-1" />;
        if (trimmed.startsWith('- ')) {
          return (
            <div key={i} className="flex items-start gap-1.5 pl-1">
              <span className="text-rose-800 font-bold">•</span>
              <span>{renderInline(trimmed.slice(2), i)}</span>
            </div>
          );
        }
        const numMatch = trimmed.match(/^(\d+\.)\s+(.*)$/);
        if (numMatch) {
          return (
            <div key={i} className="flex items-start gap-1.5 pl-1">
              <span className="text-rose-800 font-bold">{numMatch[1]}</span>
              <span>{renderInline(numMatch[2], i)}</span>
            </div>
          );
        }
        return <p key={i}>{renderInline(line, i)}</p>;
      })}
    </div>
  );
}

export function RichTextEditor({
  value,
  onChange,
  placeholder,
  templateText,
  lang,
  maxLength = 1200,
  error,
}: RichTextEditorProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const [undoStack, setUndoStack] = useState<string[]>([]);
  const [redoStack, setRedoStack] = useState<string[]>([]);
  const [voiceNote, setVoiceNote] = useState('');

  const commitChange = (next: string) => {
    if (next.length > maxLength) return;
    setUndoStack((prev) => [...prev.slice(-19), value]);
    setRedoStack([]);
    onChange(next);
  };

  const wrapSelection = (before: string, after: string, fallbackText: string) => {
    const el = textareaRef.current;
    if (!el) {
      commitChange(`${value}${before}${fallbackText}${after}`);
      return;
    }
    const start = el.selectionStart;
    const end = el.selectionEnd;
    const selected = value.slice(start, end) || fallbackText;
    const next = `${value.slice(0, start)}${before}${selected}${after}${value.slice(end)}`;
    commitChange(next);
  };

  const handleUndo = () => {
    if (undoStack.length === 0) return;
    const prev = undoStack[undoStack.length - 1];
    setUndoStack((s) => s.slice(0, -1));
    setRedoStack((r) => [...r, value]);
    onChange(prev);
  };

  const handleRedo = () => {
    if (redoStack.length === 0) return;
    const next = redoStack[redoStack.length - 1];
    setRedoStack((r) => r.slice(0, -1));
    setUndoStack((u) => [...u, value]);
    onChange(next);
  };

  const handleVoiceDictate = () => {
    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        start: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        onresult: (e: { results: ArrayLike<ArrayLike<{ transcript: string }>> }) => void;
        onerror: () => void;
        start: () => void;
      };
    };
    const Rec = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!Rec) {
      const sample =
        lang === 'ta'
          ? 'தரமான விளைபொருள் நேரடியாக பண்ணையில் இருந்து கிடைக்கும். தொடர்பு கொள்ளவும்.'
          : 'Fresh farm produce available for direct pickup. Please message to confirm.';
      commitChange(value ? `${value}\n${sample}` : sample);
      setVoiceNote(
        lang === 'ta'
          ? 'உலாவி குரல் வசதி இல்லை — மாதிரி உரை சேர்க்கப்பட்டது; வெளியிடும் முன் சரிபார்க்கவும்.'
          : 'Browser speech API unavailable — sample dictation inserted; review before publishing.'
      );
      return;
    }
    const recognition = new Rec();
    recognition.lang = lang === 'ta' ? 'ta-IN' : 'en-IN';
    recognition.onresult = (event) => {
      const transcript = event.results[0]?.[0]?.transcript || '';
      if (transcript) {
        commitChange(value ? `${value}\n${transcript}` : transcript);
        setVoiceNote(lang === 'ta' ? 'குரல் உரை சேர்க்கப்பட்டது — சரிபார்க்கவும்.' : 'Dictation added — review before publishing.');
      }
    };
    recognition.onerror = () => {
      setVoiceNote(lang === 'ta' ? 'குரல் பதிவு தோல்வி — கைமுறையாகத் தட்டச்சு செய்யவும்.' : 'Voice capture failed — please type.');
    };
    recognition.start();
  };

  return (
    <div className={`rounded-xl border ${error ? 'border-red-400' : 'border-slate-300'} bg-white overflow-hidden`}>
      {/* Formatting Toolbar */}
      <div className="flex flex-wrap items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-1.5">
        <button
          type="button"
          title="Bold"
          onClick={() => wrapSelection('**', '**', 'important')}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] font-bold text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          <Bold className="h-3.5 w-3.5" /> B
        </button>
        <button
          type="button"
          title="Italic"
          onClick={() => wrapSelection('*', '*', 'note')}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          <Italic className="h-3.5 w-3.5" /> I
        </button>
        <button
          type="button"
          title="Bullet List"
          onClick={() => wrapSelection('\n- ', '', 'Point')}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          <List className="h-3.5 w-3.5" /> {lang === 'ta' ? 'பட்டியல்' : 'Bullets'}
        </button>
        <button
          type="button"
          title="Numbered List"
          onClick={() => wrapSelection('\n1. ', '', 'Step')}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          <ListOrdered className="h-3.5 w-3.5" /> 1.
        </button>
        <button
          type="button"
          title="Highlight"
          onClick={() => wrapSelection('==', '==', 'key highlight')}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-amber-900 hover:bg-amber-100 cursor-pointer"
        >
          <Highlighter className="h-3.5 w-3.5" /> {lang === 'ta' ? 'முக்கியம்' : 'Highlight'}
        </button>
        <button
          type="button"
          title="Add Link"
          onClick={() => wrapSelection('[', '](https://tn.gov.in)', 'Official Link')}
          className="inline-flex items-center gap-1 rounded px-2 py-1 text-[11px] text-slate-700 hover:bg-slate-200 cursor-pointer"
        >
          <Link2 className="h-3.5 w-3.5" /> Link
        </button>
        <span className="mx-1 h-4 w-px bg-slate-300" />
        <button
          type="button"
          title="Undo"
          disabled={undoStack.length === 0}
          onClick={handleUndo}
          className="rounded p-1 text-slate-700 hover:bg-slate-200 disabled:opacity-35 cursor-pointer"
        >
          <Undo2 className="h-3.5 w-3.5" />
        </button>
        <button
          type="button"
          title="Redo"
          disabled={redoStack.length === 0}
          onClick={handleRedo}
          className="rounded p-1 text-slate-700 hover:bg-slate-200 disabled:opacity-35 cursor-pointer"
        >
          <Redo2 className="h-3.5 w-3.5" />
        </button>
        <div className="ml-auto flex items-center gap-1">
          {templateText && (
            <button
              type="button"
              onClick={() => commitChange(value ? `${value}\n${templateText}` : templateText)}
              className="inline-flex items-center gap-1 rounded-lg bg-emerald-50 border border-emerald-200 px-2 py-1 text-[11px] font-semibold text-emerald-800 hover:bg-emerald-100 cursor-pointer"
            >
              <Sparkles className="h-3 w-3" /> {lang === 'ta' ? 'மாதிரி சேர்' : 'Insert Template'}
            </button>
          )}
          <button
            type="button"
            onClick={handleVoiceDictate}
            className="inline-flex items-center gap-1 rounded-lg bg-rose-50 border border-rose-200 px-2 py-1 text-[11px] font-semibold text-rose-900 hover:bg-rose-100 cursor-pointer"
          >
            <Mic className="h-3 w-3" /> {lang === 'ta' ? 'பேசி எழுது' : 'Dictate'}
          </button>
        </div>
      </div>

      <textarea
        ref={textareaRef}
        rows={4}
        value={value}
        onChange={(e) => commitChange(e.target.value)}
        placeholder={placeholder}
        className="w-full resize-y px-3 py-2 text-xs text-slate-800 focus:outline-none"
      />

      <div className="flex items-center justify-between border-t border-slate-100 bg-slate-50 px-3 py-1 text-[10px] text-slate-500">
        <span>{voiceNote || (lang === 'ta' ? 'தமிழ் / ஆங்கிலம் ஆதரிக்கப்படும்' : 'Tamil & English Unicode supported')}</span>
        <span className={value.length > maxLength - 100 ? 'font-bold text-amber-700' : ''}>
          {value.length} / {maxLength}
        </span>
      </div>
    </div>
  );
}
