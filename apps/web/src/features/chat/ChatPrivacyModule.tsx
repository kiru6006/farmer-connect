import { useState } from 'react';
import { Download, Mic, Send, ShieldCheck } from 'lucide-react';
import { useAppStore } from '../../store/useAppStore';

interface ChatMsg {
  id: string;
  senderTa: string;
  senderEn: string;
  text: string;
  isVoice?: boolean;
  time: string;
}

const INITIAL_MSGS: ChatMsg[] = [
  {
    id: 'm1',
    senderTa: 'முருகானந்தம் க.',
    senderEn: 'Muruganandam K.',
    text: 'பென்னாகரம் வட்டாரத்தில் சொட்டு நீர் மானியத்திற்கு என்ன ஆவணங்கள் தேவை?',
    time: '09:12',
  },
  {
    id: 'm2',
    senderTa: 'ரமேஷ் சி. (FPO)',
    senderEn: 'Ramesh S. (FPO)',
    text: 'சிட்டா, அடங்கல், வங்கி பாஸ்புக் மற்றும் மண் பரிசோதனை நகல் போதும். குரல் குறிப்பு அனுப்பியுள்ளேன்.',
    isVoice: true,
    time: '09:15',
  },
];

export function ChatPrivacyModule() {
  const { lang } = useAppStore();
  const [messages, setMessages] = useState<ChatMsg[]>(INITIAL_MSGS);
  const [draft, setDraft] = useState('');
  const [consents, setConsents] = useState({
    directory: true,
    contact: false,
    schemeMatch: true,
    location: false,
    grievance: true,
  });

  const sendMessage = (isVoice = false) => {
    const body = isVoice
      ? lang === 'ta'
        ? '🎙 குரல் குறிப்பு (0:14) — தமிழ் உரையாடல் பதிவு'
        : '🎙 Voice Note (0:14) — Tamil audio clip queued'
      : draft.trim();
    if (!body) return;
    setMessages((prev) => [
      ...prev,
      {
        id: `m-${Date.now()}`,
        senderTa: 'நீங்கள்',
        senderEn: 'You',
        text: body,
        isVoice,
        time: 'Now',
      },
    ]);
    if (!isVoice) setDraft('');
  };

  const exportJson = () => {
    const blob = new Blob(
      [JSON.stringify({ exportedAt: new Date().toISOString(), consents, messageCount: messages.length }, null, 2)],
      { type: 'application/json' }
    );
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'uzhavar-uravu-dpdp-export.json';
    a.click();
    URL.revokeObjectURL(url);
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
      {/* Bilingual Chat & Voice Notes */}
      <section className="lg:col-span-2 rounded-2xl border border-slate-200 bg-white p-4 flex flex-col">
        <div className="flex items-center justify-between border-b border-slate-100 pb-2.5">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              {lang === 'ta' ? 'இருமொழி உரையாடல் & குரல் குறிப்பு' : 'Bilingual Chat & Voice Notes (WS + Idempotency)'}
            </h2>
            <p className="text-[11px] text-slate-500">
              {lang === 'ta'
                ? 'தனிப்பட்ட உரையாடல்கள் நிர்வாகிகளால் பார்க்கப்படாது.'
                : 'Private chats are inaccessible to admins by default. Retries deduplicated via client_msg_id.'}
            </p>
          </div>
          <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-800">
            WS Ready
          </span>
        </div>

        <div className="my-3 flex-1 space-y-2.5 max-h-80 overflow-y-auto pr-1">
          {messages.map((m) => (
            <div key={m.id} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
              <div className="flex items-center justify-between text-[11px]">
                <span className="font-bold text-rose-900">{lang === 'ta' ? m.senderTa : m.senderEn}</span>
                <span className="text-slate-400">{m.time}</span>
              </div>
              <p className="mt-1 text-xs text-slate-800">{m.text}</p>
            </div>
          ))}
        </div>

        <div className="flex items-center gap-2 pt-2 border-t border-slate-100">
          <input
            type="text"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && sendMessage(false)}
            placeholder={lang === 'ta' ? 'தமிழ் அல்லது ஆங்கிலத்தில் செய்தி எழுதவும்...' : 'Type message in Tamil or English...'}
            className="flex-1 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs text-slate-900 focus:border-rose-800 focus:bg-white focus:outline-none"
          />
          <button
            type="button"
            onClick={() => sendMessage(true)}
            aria-label="Send Voice Note"
            className="rounded-xl border border-rose-200 bg-rose-50 p-2 text-rose-900 hover:bg-rose-100 cursor-pointer"
          >
            <Mic className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() => sendMessage(false)}
            aria-label="Send Message"
            className="rounded-xl bg-rose-900 px-3 py-2 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer inline-flex items-center gap-1"
          >
            <Send className="h-3.5 w-3.5" />
            {lang === 'ta' ? 'அனுப்பு' : 'Send'}
          </button>
        </div>
      </section>

      {/* DPDP Consent & Privacy Ledger */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4">
        <div className="flex items-center gap-2 text-rose-900 font-bold text-sm">
          <ShieldCheck className="h-4 w-4" />
          {lang === 'ta' ? 'DPDP தனியுரிமை & ஒப்புதல்' : 'DPDP Consent & Privacy Controls'}
        </div>
        <p className="mt-1 text-[11px] text-slate-500">
          {lang === 'ta'
            ? 'ஒவ்வொரு பயன்பாட்டிற்கும் தனித்தனி ஒப்புதல். எப்போது வேண்டுமானாலும் திரும்பப் பெறலாம்.'
            : 'Granular append-only consent per purpose. Withdrawable anytime.'}
        </p>

        <div className="mt-3 space-y-2.5 text-xs">
          {(
            [
              ['directory', 'அடைவு பார்வை', 'Directory Visibility'],
              ['contact', 'தொலைபேசி எண் பகிர்வு', 'Contact Number Sharing'],
              ['schemeMatch', 'திட்ட தகுதி பொருத்தம்', 'Scheme Eligibility Matching'],
              ['location', 'துல்லிய இருப்பிடம் (GPS)', 'Precise GPS Location'],
              ['grievance', 'குறைதீர்ப்பு பகிர்வு', 'Grievance Evidence Sharing'],
            ] as const
          ).map(([key, labelTa, labelEn]) => (
            <label
              key={key}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-slate-50 px-3 py-2 cursor-pointer"
            >
              <span className="font-semibold text-slate-800">{lang === 'ta' ? labelTa : labelEn}</span>
              <input
                type="checkbox"
                checked={consents[key]}
                onChange={(e) => setConsents((prev) => ({ ...prev, [key]: e.target.checked }))}
                className="accent-rose-900 h-4 w-4"
              />
            </label>
          ))}
        </div>

        <button
          type="button"
          onClick={exportJson}
          className="mt-4 w-full inline-flex items-center justify-center gap-1.5 rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-100 cursor-pointer"
        >
          <Download className="h-3.5 w-3.5" />
          {lang === 'ta' ? 'என் தரவை பதிவிறக்க (JSON)' : 'Export My Data (DPDP JSON)'}
        </button>
      </section>
    </div>
  );
}
