import { useState, type FormEvent } from 'react';
import {
  BookOpen,
  Calculator,
  CheckCircle2,
  ExternalLink,
  FileUp,
  FolderLock,
  Gavel,
  HandHeart,
  Landmark,
  Scale,
  ShieldCheck,
} from 'lucide-react';
import {
  ACQUISITION_ENACTMENTS,
  COMPENSATION_REGISTRY_ITEMS,
  CONTRIBUTOR_TYPES,
  LEGAL_CATEGORIES,
} from '../../data/legalMaster';
import { calculateCompensationReview } from '../../lib/legalCalculator';
import { useAppStore } from '../../store/useAppStore';
import { useLegalStore } from '../../store/useLegalStore';

type LegalAction = 'need_help' | 'provide_help' | 'compensation' | 'land_acq' | 'rights' | 'my_cases';

export function LegalServicesModule() {
  const { lang } = useAppStore();
  const { createRequest, registerContributor } = useLegalStore();

  const [action, setAction] = useState<LegalAction>('need_help');
  const [notice, setNotice] = useState('');

  // Step 6: Farmer Legal Request State
  const [fName, setFName] = useState('');
  const [fDist, setFDist] = useState('Dharmapuri');
  const [fTaluk, setFTaluk] = useState('Pennagaram');
  const [fBlock, setFBlock] = useState('Pennagaram');
  const [fVillage, setFVillage] = useState('');
  const [fCat, setFCat] = useState('LAND_ACQ');
  const [fDesc, setFDesc] = useState('');
  const [fDept, setFDept] = useState('');
  const [fClaimed, setFClaimed] = useState('');
  const [fReceived, setFReceived] = useState('');
  const [fRef, setFRef] = useState('');
  const [fUrgency, setFUrgency] = useState<'LOW' | 'NORMAL' | 'HIGH' | 'URGENT'>('NORMAL');
  const [fAssist, setFAssist] = useState('Legal consultation & representation');
  const [fLegalAid, setFLegalAid] = useState(false);
  const [fConsent, setFConsent] = useState(true);
  const [fDocName, setFDocName] = useState('');

  // Step 4: Private Legal Contributor State
  const [cName, setCName] = useState('');
  const [cType, setCType] = useState('agri_family_advocate');
  const [cDist, setCDist] = useState('Dharmapuri');
  const [cAvail, setCAvail] = useState('Weekends');
  const [cPermitted, setCPermitted] = useState('');
  const [cAgriBg, setCAgriBg] = useState(true);
  const [cBarRef, setCBarRef] = useState('');
  const [cEthics, setCEthics] = useState(true);

  // Step 9: Compensation Review Calculator State
  const [enactment, setEnactment] = useState<'RFCTLARR_2013' | 'NH_ACT_1956' | 'TN_HIGHWAYS_2001' | 'TN_STATE_ENACTMENT'>('RFCTLARR_2013');
  const [landVal, setLandVal] = useState(500000);
  const [mult, setMult] = useState(1.25);
  const [treesVal, setTreesVal] = useState(50000);
  const [bldgVal, setBldgVal] = useState(25000);
  const [solPct, setSolPct] = useState(100);
  const [addStat, setAddStat] = useState(0);
  const [interest, setInterest] = useState(0);
  const [rehab, setRehab] = useState(0);
  const [award, setAward] = useState(900000);

  const calc = calculateCompensationReview({
    enactment,
    landMarketValueInr: landVal,
    multiplicationFactor: mult,
    treesAndAssetsInr: treesVal,
    buildingsInfraInr: bldgVal,
    solatiumPercent: solPct,
    additionalStatutoryInr: addStat,
    interestInr: interest,
    rehabilitationInr: rehab,
    existingAwardInr: award,
  });

  const isAdvocateType = cType === 'agri_family_advocate' || cType === 'practising_advocate';

  const submitLegalRequest = (e: FormEvent) => {
    e.preventDefault();
    if (!fName.trim() || !fVillage.trim() || !fDesc.trim()) return;
    const rec = createRequest({
      farmerId: 'CURRENT_FARMER',
      farmerName: fName.trim(),
      district: fDist,
      taluk: fTaluk,
      block: fBlock,
      village: fVillage.trim(),
      categoryCode: fCat,
      description: fDesc.trim(),
      responsibleDept: fDept.trim() || 'Concerned Department',
      compensationClaimed: fClaimed ? Number(fClaimed) : undefined,
      compensationReceived: fReceived ? Number(fReceived) : undefined,
      officialReference: fRef.trim() || undefined,
      urgency: fUrgency,
      assistanceRequired: fAssist,
      legalAidPreferred: fLegalAid,
      docSharingConsent: fConsent,
      documents: fDocName ? [{ id: `DOC-${Date.now()}`, fileName: fDocName, docType: 'SUPPORTING' }] : [],
    });
    setNotice(
      lang === 'ta'
        ? `உங்கள் சட்ட உதவி கோரிக்கை (${rec.caseCode}) ரகசியமாகப் பதிவு செய்யப்பட்டது.`
        : `Confidential legal help request created (${rec.caseCode}). Access restricted to you and conflict-cleared advocate.`
    );
    setFName('');
    setFVillage('');
    setFDesc('');
    setFDocName('');
  };

  const submitContributor = (e: FormEvent) => {
    e.preventDefault();
    if (!cName.trim() || !cPermitted.trim() || !cEthics) return;
    const rec = registerContributor({
      fullName: cName.trim(),
      contributorType: cType,
      district: cDist,
      languages: 'ta,en',
      availability: cAvail,
      permittedContribution: cPermitted.trim(),
      agriFamilyBackground: cAgriBg,
      barEnrolmentRef: isAdvocateType ? cBarRef.trim() : undefined,
    });
    setNotice(
      lang === 'ta'
        ? `தன்னார்வ / வழக்கறிஞர் பதிவு (${rec.id}) பெறப்பட்டது. பார் கவுன்சில் சரிபார்ப்பிற்குப் பின் வழக்கறிஞர் அனுமதி வழங்கப்படும்.`
        : `Private contributor registration (${rec.id}) submitted. Advocate permissions activate only after Bar Council verification.`
    );
    setCName('');
    setCPermitted('');
    setCBarRef('');
  };

  const ACTIONS: Array<{ id: LegalAction; labelTa: string; labelEn: string; icon: typeof Gavel }> = [
    { id: 'need_help', labelTa: 'சட்ட உதவி தேவை', labelEn: 'I Need Legal Help', icon: Gavel },
    { id: 'provide_help', labelTa: 'சட்ட உதவி வழங்குவேன்', labelEn: 'I Provide Legal Help', icon: HandHeart },
    { id: 'compensation', labelTa: 'இழப்பீடு உதவி', labelEn: 'Compensation Assistance', icon: Calculator },
    { id: 'land_acq', labelTa: 'நிலம் கையகப்படுத்தல்', labelEn: 'Land Acquisition', icon: Landmark },
    { id: 'rights', labelTa: 'உரிமைகளை அறிக', labelEn: 'Know Your Rights', icon: BookOpen },
    { id: 'my_cases', labelTa: 'என் சட்ட வழக்குகள்', labelEn: 'My Legal Cases', icon: FolderLock },
  ];

  return (
    <div className="space-y-4">
      {/* Header & 6 Prominent Actions */}
      <section className="rounded-2xl border border-rose-200 bg-white p-4 sm:p-5">
        <div className="flex flex-wrap items-start justify-between gap-2">
          <div>
            <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 border border-emerald-200 px-2.5 py-0.5 text-[11px] font-bold text-emerald-800">
              <Scale className="h-3.5 w-3.5" /> DOC-25 · {lang === 'ta' ? 'உழவர் சட்ட உதவி மையம்' : 'Uzhavar Legal Services & Compensation Connect'}
            </span>
            <h1 className="mt-1.5 text-lg sm:text-xl font-bold text-slate-900">
              {lang === 'ta' ? 'உழவர் சட்ட உதவி மையம் | Legal Services' : 'Legal Services | உழவர் சட்ட உதவி மையம்'}
            </h1>
            <p className="mt-0.5 text-xs text-slate-600">
              {lang === 'ta'
                ? 'விவசாயிகள் தொடங்கும் ரகசிய சட்ட உதவி & NALSA (15100) இணைப்பு. வழக்கறிஞர் விளம்பரம், ஏலம் அல்லது தரகு இல்லை.'
                : 'Farmer-initiated confidential legal assistance & statutory legal aid referrals (NALSA 15100). Zero lawyer ads, bidding, star ratings, or commissions.'}
            </p>
          </div>
          <span className="rounded-xl bg-rose-950 px-3 py-1.5 text-xs font-bold text-amber-200">
            NALSA Free Legal Aid: 15100
          </span>
        </div>

        <div className="mt-4 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {ACTIONS.map((a) => {
            const Icon = a.icon;
            const active = action === a.id;
            return (
              <button
                key={a.id}
                type="button"
                onClick={() => setAction(a.id)}
                className={`rounded-xl border p-3 text-left transition-all cursor-pointer ${
                  active
                    ? 'border-rose-900 bg-rose-900 text-white shadow-xs'
                    : 'border-slate-200 bg-slate-50 text-slate-900 hover:border-rose-300 hover:bg-rose-50/40'
                }`}
              >
                <Icon className={`h-4 w-4 mb-1.5 ${active ? 'text-amber-200' : 'text-rose-900'}`} />
                <p className="text-xs font-bold leading-snug">{lang === 'ta' ? a.labelTa : a.labelEn}</p>
              </button>
            );
          })}
        </div>

        {notice && (
          <div className="mt-3 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-900 flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" /> {notice}
          </div>
        )}
      </section>

      {/* ACTION 1: I NEED LEGAL HELP */}
      {action === 'need_help' && (
        <form onSubmit={submitLegalRequest} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              {lang === 'ta' ? 'சட்ட உதவி கோரிக்கை (தமிழ் / English)' : 'Initiate Confidential Legal Help Request'}
            </h2>
            <span className="inline-flex items-center gap-1 text-[11px] font-semibold text-emerald-800">
              <ShieldCheck className="h-3.5 w-3.5" /> Private Case Workspace
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            <input required value={fName} onChange={(e) => setFName(e.target.value)} placeholder={lang === 'ta' ? 'விவசாயி பெயர் *' : 'Farmer Name *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <select value={fDist} onChange={(e) => setFDist(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
              {['Dharmapuri', 'Krishnagiri', 'Thanjavur', 'Namakkal', 'Coimbatore'].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <input required value={fTaluk} onChange={(e) => setFTaluk(e.target.value)} placeholder={lang === 'ta' ? 'வட்டம் (Taluk) *' : 'Taluk *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <input required value={fBlock} onChange={(e) => setFBlock(e.target.value)} placeholder={lang === 'ta' ? 'ஒன்றியம் (Block) *' : 'Block *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <input required value={fVillage} onChange={(e) => setFVillage(e.target.value)} placeholder={lang === 'ta' ? 'கிராமம் *' : 'Village *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <select value={fCat} onChange={(e) => setFCat(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
              {LEGAL_CATEGORIES.map((c) => (
                <option key={c.code} value={c.code}>{lang === 'ta' ? c.nameTa : c.nameEn}</option>
              ))}
            </select>
            <input value={fDept} onChange={(e) => setFDept(e.target.value)} placeholder={lang === 'ta' ? 'தொடர்புடைய அரசுத் துறை' : 'Responsible Govt Department'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <input type="number" value={fClaimed} onChange={(e) => setFClaimed(e.target.value)} placeholder={lang === 'ta' ? 'கோரிய இழப்பீடு ₹ (விருப்பம்)' : 'Compensation Claimed ₹ (Optional)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <input type="number" value={fReceived} onChange={(e) => setFReceived(e.target.value)} placeholder={lang === 'ta' ? 'பெற்ற இழப்பீடு ₹ (விருப்பம்)' : 'Compensation Received ₹ (Optional)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <input value={fRef} onChange={(e) => setFRef(e.target.value)} placeholder={lang === 'ta' ? 'அரசு ஆணை / அறிவிப்பு எண்' : 'Official Notice / Reference No.'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <select value={fUrgency} onChange={(e) => setFUrgency(e.target.value as 'LOW' | 'NORMAL' | 'HIGH' | 'URGENT')} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
              <option value="NORMAL">Normal Urgency</option>
              <option value="HIGH">High Urgency</option>
              <option value="URGENT">Urgent (Statutory Deadline Near)</option>
              <option value="LOW">Low Urgency</option>
            </select>
            <input value={fAssist} onChange={(e) => setFAssist(e.target.value)} placeholder={lang === 'ta' ? 'தேவையான உதவி' : 'Assistance Required'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          </div>

          <textarea required rows={3} value={fDesc} onChange={(e) => setFDesc(e.target.value)} placeholder={lang === 'ta' ? 'உங்கள் பிரச்சினையை எளிய தமிழில் அல்லது ஆங்கிலத்தில் எழுதவும் (சட்ட வார்த்தைகள் தேவையில்லை) *' : 'Describe your problem in plain Tamil or English (no legal jargon required) *'} className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3 py-2 text-xs" />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-3 items-center text-xs">
            <label className="flex items-center gap-2 rounded-xl border border-dashed border-slate-300 bg-slate-50 px-3 py-2 cursor-pointer">
              <FileUp className="h-4 w-4 text-rose-900 shrink-0" />
              <span className="truncate">{fDocName || (lang === 'ta' ? 'ஆவணம் இணைக்க (பட்டா/அறிவிப்பு)' : 'Attach Supporting Doc (Private)')}</span>
              <input type="file" onChange={(e) => setFDocName(e.target.files?.[0]?.name || '')} className="hidden" />
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={fLegalAid} onChange={(e) => setFLegalAid(e.target.checked)} className="accent-rose-900 h-4 w-4" />
              <span className="font-semibold text-slate-800">{lang === 'ta' ? 'இலவச சட்ட உதவி (NALSA/DLSA) விரும்புகிறேன்' : 'Prefer Free Statutory Legal Aid'}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={fConsent} onChange={(e) => setFConsent(e.target.checked)} className="accent-rose-900 h-4 w-4" />
              <span className="font-semibold text-slate-800">{lang === 'ta' ? 'வழக்கறிஞருடன் ஆவணப் பகிர்வு ஒப்புதல்' : 'Consent to Share Docs with Assigned Advocate'}</span>
            </label>
          </div>

          <button type="submit" className="rounded-xl bg-rose-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer">
            {lang === 'ta' ? 'சட்ட உதவி கோரிக்கையைச் சமர்ப்பி' : 'Submit Confidential Legal Request'}
          </button>
        </form>
      )}

      {/* ACTION 2: I PROVIDE LEGAL HELP (Private, Non-Commercial, Ethics Compliant) */}
      {action === 'provide_help' && (
        <form onSubmit={submitContributor} className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
          <div>
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              {lang === 'ta' ? 'சட்ட உதவி தன்னார்வலர் / வழக்கறிஞர் பதிவு (தனிப்பட்ட பதிவு)' : 'Private Legal Contributor Registration (Non-Commercial)'}
            </h2>
            <p className="text-xs text-slate-600 mt-0.5">
              {lang === 'ta'
                ? 'விவசாயக் குடும்ப வழக்கறிஞர்கள், சட்டப் பட்டதாரிகள் & மாணவர்களுக்கு முன்னுரிமை. மாணவர்கள் & தன்னார்வலர்கள் வழக்கறிஞராக செயல்பட முடியாது.'
                : 'Priority for advocates, law graduates & students from agricultural families. Law students & volunteers cannot independently practise law.'}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2.5 text-xs">
            <input required value={cName} onChange={(e) => setCName(e.target.value)} placeholder={lang === 'ta' ? 'முழுப் பெயர் *' : 'Full Name *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            <select value={cType} onChange={(e) => setCType(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
              {CONTRIBUTOR_TYPES.map((t) => (
                <option key={t.code} value={t.code}>{lang === 'ta' ? t.labelTa : t.labelEn}</option>
              ))}
            </select>
            <select value={cDist} onChange={(e) => setCDist(e.target.value)} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2">
              {['Dharmapuri', 'Krishnagiri', 'Thanjavur', 'Namakkal', 'Coimbatore'].map((d) => (
                <option key={d} value={d}>{d}</option>
              ))}
            </select>
            <input value={cAvail} onChange={(e) => setCAvail(e.target.value)} placeholder={lang === 'ta' ? 'கிடைக்கும் நேரம்' : 'Availability (e.g. Weekends)'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
            {isAdvocateType && (
              <input required value={cBarRef} onChange={(e) => setCBarRef(e.target.value)} placeholder="Bar Council Enrolment Ref (Verified Privately) *" className="rounded-xl border border-rose-300 bg-rose-50 px-3 py-2" />
            )}
            <input required value={cPermitted} onChange={(e) => setCPermitted(e.target.value)} placeholder={lang === 'ta' ? 'அனுமதிக்கப்பட்ட பங்களிப்பு விவரம் *' : 'Permitted Contribution Scope *'} className="rounded-xl border border-slate-300 bg-slate-50 px-3 py-2" />
          </div>

          <div className="space-y-2 text-xs">
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" checked={cAgriBg} onChange={(e) => setCAgriBg(e.target.checked)} className="accent-rose-900 h-4 w-4" />
              <span className="font-semibold text-slate-800">{lang === 'ta' ? 'விவசாயக் குடும்பப் பின்னணி உள்ளது (விருப்பம்)' : 'Agricultural family background (Optional)'}</span>
            </label>
            <label className="flex items-center gap-2 cursor-pointer">
              <input type="checkbox" required checked={cEthics} onChange={(e) => setCEthics(e.target.checked)} className="accent-rose-900 h-4 w-4" />
              <span className="font-semibold text-slate-800">
                {lang === 'ta'
                  ? 'தொழில்முறை நெறிமுறை: விளம்பரம், ஏலம், தரகு அல்லது உத்தரவாதம் இல்லை என்பதை ஏற்கிறேன்.'
                  : 'Professional Ethics Consent: No solicitation, no case bidding, no commission/percentage recovery fees, mandatory conflict checks.'}
              </span>
            </label>
          </div>

          <button type="submit" className="rounded-xl bg-rose-900 px-5 py-2.5 text-xs font-bold text-white hover:bg-rose-800 cursor-pointer">
            {lang === 'ta' ? 'தனிப்பட்ட பதிவைச் சமர்ப்பி' : 'Submit Private Contributor Registration'}
          </button>
        </form>
      )}

      {/* ACTION 3: COMPENSATION ASSISTANCE (Versioned Registry + Decimal Review Calculator) */}
      {action === 'compensation' && (
        <div className="space-y-4">
          <section className="rounded-2xl border border-slate-200 bg-white p-4">
            <h2 className="text-sm sm:text-base font-bold text-slate-900">
              {lang === 'ta' ? 'அரசு இழப்பீட்டுப் பதிவேடு (பதிப்புக் கட்டுப்பாடு)' : 'Version-Controlled Government Compensation Registry'}
            </h2>
            <p className="text-xs text-slate-500 mt-0.5">
              {lang === 'ta'
                ? 'அறிவிப்புகள், அரசாணைக் கொள்கைகள், அனுமதிக்கப்பட்ட கோரிக்கைகள் மற்றும் வழங்கப்பட்ட தொகை ஆகியவை தனித்தனியாகக் காட்டப்படும்.'
                : 'Distinguishes Announcements, Notified Policies, Sanctioned Claims, and Payments. Unverified rates are never published as entitlements.'}
            </p>
            <div className="mt-3 space-y-2.5">
              {COMPENSATION_REGISTRY_ITEMS.map((item) => (
                <article key={item.code} className="rounded-xl border border-slate-200 bg-slate-50 p-3 text-xs">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-rose-900">{item.code} · {item.version}</span>
                    <span className="rounded-full bg-teal-50 border border-teal-200 px-2 py-0.5 text-[10px] font-bold text-teal-800">{item.stage}</span>
                  </div>
                  <h3 className="mt-1 text-sm font-bold text-slate-900">{lang === 'ta' ? item.titleTa : item.titleEn}</h3>
                  <p className="text-slate-600 mt-0.5">{item.dept} · {item.goRef}</p>
                  <p className="text-slate-700 mt-1"><strong>Required Docs:</strong> {item.docsEn}</p>
                  <div className="mt-2 flex items-center justify-between text-[11px]">
                    <span className="text-slate-500">Effective: {item.effectiveFrom}</span>
                    <a href={item.sourceUrl} target="_blank" rel="noreferrer" className="inline-flex items-center gap-1 font-bold text-rose-900 hover:underline">
                      Official Source <ExternalLink className="h-3 w-3" />
                    </a>
                  </div>
                </article>
              ))}
            </div>
          </section>

          {/* Decimal Compensation Review Calculator */}
          <section className="rounded-2xl border border-slate-200 bg-white p-4 space-y-3">
            <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
              <Calculator className="h-4 w-4 text-rose-900" />
              {lang === 'ta' ? 'இழப்பீட்டு ஆய்வுக் கணக்கீட்டாளர் (Decimal Rules)' : 'Statutory Compensation Review Calculator (Decimal Exact)'}
            </h3>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2.5 text-xs">
              <select value={enactment} onChange={(e) => setEnactment(e.target.value as typeof enactment)} className="rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-2 sm:col-span-2">
                {ACQUISITION_ENACTMENTS.map((en) => (
                  <option key={en.code} value={en.code}>{en.label}</option>
                ))}
              </select>
              <label className="block"><span className="text-[10px] font-bold text-slate-600">Land Market Value ₹</span><input type="number" value={landVal} onChange={(e) => setLandVal(Number(e.target.value))} className="mt-0.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5" /></label>
              <label className="block"><span className="text-[10px] font-bold text-slate-600">Multiplier (1.0–2.0)</span><input type="number" step="0.25" min="1" max="2" value={mult} onChange={(e) => setMult(Number(e.target.value))} className="mt-0.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5" /></label>
              <label className="block"><span className="text-[10px] font-bold text-slate-600">Trees & Assets ₹</span><input type="number" value={treesVal} onChange={(e) => setTreesVal(Number(e.target.value))} className="mt-0.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5" /></label>
              <label className="block"><span className="text-[10px] font-bold text-slate-600">Buildings / Wells ₹</span><input type="number" value={bldgVal} onChange={(e) => setBldgVal(Number(e.target.value))} className="mt-0.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5" /></label>
              <label className="block"><span className="text-[10px] font-bold text-slate-600">Solatium (%)</span><input type="number" min="0" max="100" value={solPct} onChange={(e) => setSolPct(Number(e.target.value))} className="mt-0.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5" /></label>
              <label className="block"><span className="text-[10px] font-bold text-slate-600">Additional Statutory ₹</span><input type="number" value={addStat} onChange={(e) => setAddStat(Number(e.target.value))} className="mt-0.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5" /></label>
              <label className="block"><span className="text-[10px] font-bold text-slate-600">Interest / R&R ₹</span><input type="number" value={interest + rehab} onChange={(e) => { setInterest(Number(e.target.value)); setRehab(0); }} className="mt-0.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5" /></label>
              <label className="block"><span className="text-[10px] font-bold text-slate-600">Existing Govt Award ₹</span><input type="number" value={award} onChange={(e) => setAward(Number(e.target.value))} className="mt-0.5 w-full rounded-xl border border-slate-300 bg-slate-50 px-2.5 py-1.5" /></label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-slate-500">Multiplied Land + Assets + Solatium</p>
                <p className="mt-1 text-lg font-bold text-slate-900">₹{calc.grossReviewEstimateInr.toLocaleString('en-IN')}</p>
              </div>
              <div className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                <p className="text-slate-500">Existing Govt Award</p>
                <p className="mt-1 text-lg font-bold text-slate-900">₹{award.toLocaleString('en-IN')}</p>
              </div>
              <div className="rounded-xl border border-rose-200 bg-rose-50 p-3">
                <p className="text-rose-800">Potential Difference for Advocate Review</p>
                <p className="mt-1 text-lg font-bold text-rose-950">₹{calc.potentialDifferenceInr.toLocaleString('en-IN')}</p>
              </div>
            </div>

            <p className="rounded-xl border border-amber-300 bg-amber-50 p-2.5 text-[11px] font-semibold text-amber-900">
              ⚠ {lang === 'ta' ? calc.disclaimerTa : calc.disclaimerEn}
            </p>
          </section>
        </div>
      )}

      {/* Placeholder hooks for Phase L3 panels */}
      {(action === 'land_acq' || action === 'rights' || action === 'my_cases') && (
        <div className="rounded-2xl border border-slate-200 bg-white p-4 text-xs text-slate-600">
          Loading {action} workspace...
        </div>
      )}
    </div>
  );
}
